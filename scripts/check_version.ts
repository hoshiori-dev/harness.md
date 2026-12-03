#!/usr/bin/env node
// Checks that plugin.json#version is valid SemVer, has not decreased relative
// to a base ref (default: main), and when bumped does not collide with or fall
// below any existing `v*` release tag. Unchanged versions pass, so ordinary
// pull requests do not bump the version.
//
//   check_version.ts [--base <ref>]
import { join } from "node:path";
import { exists, Findings, fail, readJson } from "./lib/findings.ts";
import {
  compareSemver,
  highestSemverTag,
  parseSemver,
  readVersionAtRef,
  resolveCommit,
  tagCommit,
  ZERO_SHA,
} from "./lib/semver.ts";

const root = process.cwd();
const args = process.argv.slice(2);
let base = "main";
for (let i = 0; i < args.length; i += 2) {
  const flag = args[i];
  const value = args[i + 1];
  if (flag === "--base" && value !== undefined && value.length > 0) {
    base = value;
  } else {
    fail(`unknown or incomplete argument ${flag ?? ""}; use --base <ref>`);
  }
}

const manifestPath = join(root, "plugin.json");
if (!exists(manifestPath)) {
  fail("plugin.json not found: run from the repository root");
}
const rawManifest = readJson(manifestPath);
const version =
  typeof rawManifest === "object" && rawManifest !== null && !Array.isArray(rawManifest)
    ? (rawManifest as { version?: unknown }).version
    : undefined;

const findings = new Findings();
if (typeof version !== "string" || parseSemver(version) === null) {
  findings.add({
    file: "plugin.json",
    rule: "version-semver",
    problem:
      typeof version === "string"
        ? `version "${version}" is not valid SemVer (X.Y.Z or X.Y.Z-prerelease).`
        : "version is missing or not a string.",
    fix: 'set version to X.Y.Z (or X.Y.Z-prerelease) without a leading "v" or build metadata.',
  });
  process.exit(findings.report("check_version"));
}

if (base === ZERO_SHA) {
  process.exit(findings.report("check_version"));
}

const baseVersion = readVersionAtRef(root, base);
if (baseVersion !== null && parseSemver(baseVersion) !== null) {
  const cmp = compareSemver(version, baseVersion);
  if (cmp < 0) {
    findings.add({
      file: "plugin.json",
      rule: "version-downgrade",
      problem: `version ${version} is lower than ${base} (${baseVersion}).`,
      fix: `keep ${baseVersion} or bump to a higher SemVer version.`,
    });
  } else if (cmp > 0) {
    checkTagOrder(version);
  }
}

process.exit(findings.report("check_version"));

function checkTagOrder(currentVersion: string) {
  const headCommit = resolveCommit(root, "HEAD");
  const targetTag = `v${currentVersion}`;
  const existingCommit = tagCommit(root, targetTag);
  // On `main`, re-running checks after the release job already tagged HEAD is idempotent
  // only when HEAD itself actually holds that released version.
  if (existingCommit === headCommit && readVersionAtRef(root, "HEAD") === currentVersion) return;
  if (existingCommit !== null) {
    findings.add({
      file: "plugin.json",
      rule: "version-tag-exists",
      problem: `tag ${targetTag} already exists.`,
      fix: "bump to a newer version that has not been released.",
    });
    return;
  }
  const highest = highestSemverTag(root);
  if (highest !== null && compareSemver(currentVersion, highest.version) <= 0) {
    findings.add({
      file: "plugin.json",
      rule: "version-below-tag",
      problem: `version ${currentVersion} is not higher than existing release tag ${highest.tag}.`,
      fix: `bump to a version higher than ${highest.version}.`,
    });
  }
}
