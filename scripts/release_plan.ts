#!/usr/bin/env node
// Decides whether HEAD should publish a GitHub Release:
//
//   release_plan.ts --before <sha> [--github-output <path>]
//   release_plan.ts --dispatch     [--github-output <path>]
//
// Exits 0 with should_release=true/false when the decision succeeds,
// 1 if a version downgrade or tag-order violation is detected, and
// 2 on invalid arguments, missing commits, or invalid plugin.json version.
// Imports Node built-ins and local helpers only, so CI needs no pnpm install.
import { appendFileSync } from "node:fs";
import { fail } from "./lib/findings.ts";
import {
  compareSemver,
  highestSemverTag,
  isPrerelease,
  parseSemver,
  readVersionAtRef,
  resolveCommit,
  tagCommit,
  ZERO_SHA,
} from "./lib/semver.ts";

interface ReleasePlan {
  shouldRelease: boolean;
  version: string;
  tag: string;
  prerelease: boolean;
  sha: string;
  reason: string;
}

const root = process.cwd();
const args = process.argv.slice(2);

let mode: "push" | "dispatch" | null = null;
let beforeSha: string | null = null;
let githubOutputPath: string | null = null;

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === "--dispatch") {
    if (mode !== null) fail("pass exactly one of --before <sha> or --dispatch");
    mode = "dispatch";
  } else if (arg === "--before") {
    if (mode !== null) fail("pass exactly one of --before <sha> or --dispatch");
    const val = args[i + 1];
    if (!val) fail("--before requires a commit SHA");
    mode = "push";
    beforeSha = val;
    i++;
  } else if (arg === "--github-output") {
    const val = args[i + 1];
    if (!val) fail("--github-output requires a file path");
    githubOutputPath = val;
    i++;
  } else {
    fail(
      `unknown argument ${arg ?? ""}; use (--before <sha> | --dispatch) [--github-output <path>]`,
    );
  }
}

if (mode === null) {
  fail("missing mode: pass --before <sha> or --dispatch");
}

const sha = resolveCommit(root, "HEAD");
const version = readVersionAtRef(root, "HEAD");
if (version === null || parseSemver(version) === null) {
  fail(
    `HEAD plugin.json version ${JSON.stringify(version)} is missing or not valid SemVer (X.Y.Z or X.Y.Z-prerelease).`,
  );
}
const tag = `v${version}`;
const prerelease = isPrerelease(version);

if (mode === "push" && beforeSha !== null && beforeSha !== ZERO_SHA) {
  const beforeVersion = readVersionAtRef(root, beforeSha);
  if (beforeVersion === version) {
    emit({
      shouldRelease: false,
      version,
      tag,
      prerelease,
      sha,
      reason: `version unchanged (${version})`,
    });
    process.exit(0);
  }
  if (beforeVersion !== null && parseSemver(beforeVersion) !== null) {
    if (compareSemver(version, beforeVersion) < 0) {
      console.error(
        `plugin.json: version ${version} decreased from ${beforeVersion}; refusing to release.`,
      );
      process.exit(1);
    }
  }
}

if (tagCommit(root, tag) !== null) {
  emit({
    shouldRelease: false,
    version,
    tag,
    prerelease,
    sha,
    reason: `tag ${tag} already exists`,
  });
  process.exit(0);
}

const highest = highestSemverTag(root);
if (highest !== null && compareSemver(version, highest.version) <= 0) {
  console.error(
    `plugin.json: version ${version} is not higher than existing tag ${highest.tag}; refusing to release.`,
  );
  process.exit(1);
}

emit({
  shouldRelease: true,
  version,
  tag,
  prerelease,
  sha,
  reason: `release ${tag} at ${sha}`,
});

function emit(plan: ReleasePlan) {
  if (plan.shouldRelease) {
    console.log(`release_plan: release ${plan.tag} (${plan.sha}, prerelease=${plan.prerelease})`);
  } else {
    console.log(`release_plan: skip (${plan.reason})`);
  }
  if (githubOutputPath === null) return;
  const lines = [
    `should_release=${plan.shouldRelease}`,
    `version=${plan.version}`,
    `tag=${plan.tag}`,
    `prerelease=${plan.prerelease}`,
    `sha=${plan.sha}`,
  ];
  for (const line of lines) {
    if (line.includes("\n") || line.includes("\r")) {
      fail(`unsafe newline in output line: ${JSON.stringify(line)}`);
    }
  }
  appendFileSync(githubOutputPath, `${lines.join("\n")}\n`, "utf8");
}
