import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { ZERO_SHA } from "./lib/semver.ts";
import { fixturePlugin, MANIFEST, makeTree, runScript } from "./lib/testing.ts";

function git(root: string, ...args: string[]): string {
  const r = spawnSync(
    "git",
    ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args],
    {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1" },
    },
  );
  if (r.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${r.stderr}`);
  return r.stdout.trim();
}

function commitManifest(root: string, patch: Record<string, unknown>, message: string): string {
  const next = { ...MANIFEST, ...patch };
  writeFileSync(join(root, "plugin.json"), `${JSON.stringify(next, null, 2)}\n`);
  git(root, "add", "plugin.json");
  git(root, "commit", "-q", "-m", message);
  return git(root, "rev-parse", "HEAD");
}

function initRepo(version: string): { root: string; sha: string } {
  const files = fixturePlugin();
  files["plugin.json"] = `${JSON.stringify({ ...MANIFEST, version }, null, 2)}\n`;
  const root = makeTree(files);
  git(root, "init", "-b", "main", "-q");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", `init ${version}`);
  return { root, sha: git(root, "rev-parse", "HEAD") };
}

test("release_plan skips when push edits plugin.json without changing version", () => {
  const { root, sha: before } = initRepo("0.1.0");
  commitManifest(root, { version: "0.1.0", description: "Updated description." }, "docs");
  const outFile = join(root, "gh-output.txt");
  const res = runScript("release_plan.ts", ["--before", before, "--github-output", outFile], root);
  assert.equal(res.code, 0, res.output);
  assert.match(res.output, /release_plan: skip \(version unchanged \(0\.1\.0\)\)/);
  const output = readFileSync(outFile, "utf8");
  assert.match(output, /^should_release=false$/m);
  assert.match(output, /^tag=v0\.1\.0$/m);
});

test("release_plan plans release on stable and prerelease version bumps", () => {
  const { root, sha: c1 } = initRepo("0.1.0");
  const c2 = commitManifest(root, { version: "0.2.0-rc.1" }, "rc.1");
  const outPre = join(root, "out-pre.txt");
  const resPre = runScript("release_plan.ts", ["--before", c1, "--github-output", outPre], root);
  assert.equal(resPre.code, 0, resPre.output);
  assert.match(resPre.output, /release_plan: release v0\.2\.0-rc\.1/);
  const preText = readFileSync(outPre, "utf8");
  assert.match(preText, /^should_release=true$/m);
  assert.match(preText, /^version=0\.2\.0-rc\.1$/m);
  assert.match(preText, /^tag=v0\.2\.0-rc\.1$/m);
  assert.match(preText, /^prerelease=true$/m);
  assert.match(preText, new RegExp(`^sha=${c2}$`, "m"));

  git(root, "tag", "v0.2.0-rc.1", c2);
  const c3 = commitManifest(root, { version: "0.2.0" }, "0.2.0");
  const outStable = join(root, "out-stable.txt");
  const resStable = runScript(
    "release_plan.ts",
    ["--before", c2, "--github-output", outStable],
    root,
  );
  assert.equal(resStable.code, 0, resStable.output);
  const stableText = readFileSync(outStable, "utf8");
  assert.match(stableText, /^should_release=true$/m);
  assert.match(stableText, /^prerelease=false$/m);
  assert.match(stableText, new RegExp(`^sha=${c3}$`, "m"));
});

test("release_plan is idempotent when tag exists and refuses downgrades or stale versions", () => {
  const { root, sha: c1 } = initRepo("0.2.0");
  git(root, "tag", "v0.2.0", c1);

  const c2 = commitManifest(root, { version: "0.1.0" }, "downgrade");
  const downgrade = runScript("release_plan.ts", ["--before", c1], root);
  assert.equal(downgrade.code, 1);
  assert.match(downgrade.output, /decreased from 0\.2\.0; refusing to release/);

  // Tag already exists (e.g. re-run on main after release)
  commitManifest(root, { version: "0.2.0" }, "restore");
  const existsRes = runScript("release_plan.ts", ["--before", c2], root);
  assert.equal(existsRes.code, 0, existsRes.output);
  assert.match(existsRes.output, /skip \(tag v0\.2\.0 already exists\)/);

  // Version higher than before (0.1.0 -> 0.1.5) but below existing tag v0.2.0
  const baseLow = commitManifest(root, { version: "0.1.0" }, "low");
  commitManifest(root, { version: "0.1.5" }, "bump below tag");
  const belowTag = runScript("release_plan.ts", ["--before", baseLow], root);
  assert.equal(belowTag.code, 1);
  assert.match(belowTag.output, /not higher than existing tag v0\.2\.0/);
});

test("release_plan supports dispatch mode, ZERO_SHA, and rejects missing before refs", () => {
  const { root, sha } = initRepo("0.1.0");
  const dispatch = runScript("release_plan.ts", ["--dispatch"], root);
  assert.equal(dispatch.code, 0, dispatch.output);
  assert.match(dispatch.output, /release_plan: release v0\.1\.0/);

  const zeroPush = runScript("release_plan.ts", ["--before", ZERO_SHA], root);
  assert.equal(zeroPush.code, 0, zeroPush.output);
  assert.match(zeroPush.output, /release_plan: release v0\.1\.0/);

  git(root, "tag", "v0.1.0", sha);
  const dispatchExisting = runScript("release_plan.ts", ["--dispatch"], root);
  assert.equal(dispatchExisting.code, 0, dispatchExisting.output);
  assert.match(dispatchExisting.output, /skip \(tag v0\.1\.0 already exists\)/);

  const badBefore = runScript("release_plan.ts", ["--before", "deadbeefdeadbeef"], root);
  assert.equal(badBefore.code, 2);
  assert.match(badBefore.output, /cannot resolve git commit/);
});
