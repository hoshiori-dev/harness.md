import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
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

function setVersion(root: string, version: string | undefined) {
  const next = structuredClone(MANIFEST) as Record<string, unknown>;
  if (version === undefined) delete next.version;
  else next.version = version;
  writeFileSync(join(root, "plugin.json"), `${JSON.stringify(next, null, 2)}\n`);
}

function initVersionRepo(version: string): { root: string; baseSha: string } {
  const files = fixturePlugin();
  files["plugin.json"] = `${JSON.stringify({ ...MANIFEST, version }, null, 2)}\n`;
  const root = makeTree(files);
  git(root, "init", "-b", "main", "-q");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", `base ${version}`);
  return { root, baseSha: git(root, "rev-parse", "HEAD") };
}

test("check_version passes when version is unchanged or bumped monotonically", () => {
  const { root, baseSha } = initVersionRepo("0.1.0");
  assert.equal(runScript("check_version.ts", ["--base", baseSha], root).code, 0);

  for (const next of ["0.1.1", "0.2.0-rc.1", "0.2.0"]) {
    setVersion(root, next);
    const res = runScript("check_version.ts", ["--base", baseSha], root);
    assert.equal(res.code, 0, res.output);
  }
});

test("check_version blocks downgrades including prerelease regressions", () => {
  const { root, baseSha } = initVersionRepo("0.2.0");
  for (const lower of ["0.1.0", "0.2.0-rc.1", "0.1.9"]) {
    setVersion(root, lower);
    const res = runScript("check_version.ts", ["--base", baseSha], root);
    assert.equal(res.code, 1, `expected ${lower} to fail`);
    assert.match(res.output, /version-downgrade/);
  }

  const pre = initVersionRepo("0.2.0-rc.2");
  setVersion(pre.root, "0.2.0-rc.1");
  const preRes = runScript("check_version.ts", ["--base", pre.baseSha], pre.root);
  assert.equal(preRes.code, 1);
  assert.match(preRes.output, /version-downgrade/);
});

test("check_version rejects missing or invalid SemVer versions", () => {
  const { root, baseSha } = initVersionRepo("0.1.0");
  setVersion(root, undefined);
  const missing = runScript("check_version.ts", ["--base", baseSha], root);
  assert.equal(missing.code, 1);
  assert.match(missing.output, /version-semver/);

  setVersion(root, "v0.2.0");
  const invalid = runScript("check_version.ts", ["--base", baseSha], root);
  assert.equal(invalid.code, 1);
  assert.match(invalid.output, /version-semver/);
});

test("check_version blocks bumps colliding with or below existing tags and stays idempotent on HEAD", () => {
  const { root, baseSha } = initVersionRepo("0.1.0");
  git(root, "tag", "v0.1.0");
  git(root, "tag", "v0.2.0", baseSha);

  // Working-tree bump to 0.2.0 collides even if baseSha carries v0.2.0 while HEAD's plugin.json is 0.1.0.
  setVersion(root, "0.2.0");
  const wtCollide = runScript("check_version.ts", ["--base", baseSha], root);
  assert.equal(wtCollide.code, 1);
  assert.match(wtCollide.output, /version-tag-exists/);

  // Committed bump on a branch also collides with an older v0.2.0 tag.
  git(root, "add", "plugin.json");
  git(root, "commit", "-q", "-m", "bump 0.2.0");
  const commitCollide = runScript("check_version.ts", ["--base", baseSha], root);
  assert.equal(commitCollide.code, 1);
  assert.match(commitCollide.output, /version-tag-exists/);

  setVersion(root, "0.1.5");
  const below = runScript("check_version.ts", ["--base", baseSha], root);
  assert.equal(below.code, 1);
  assert.match(below.output, /version-below-tag/);

  // Simulating a merged commit on main after release already tagged HEAD:
  setVersion(root, "0.3.0");
  git(root, "add", "plugin.json");
  git(root, "commit", "-q", "-m", "bump 0.3.0");
  git(root, "tag", "v0.3.0");
  const rerun = runScript("check_version.ts", ["--base", baseSha], root);
  assert.equal(rerun.code, 0, rerun.output);
});

test("check_version handles ZERO_SHA and fails closed on missing base ref", () => {
  const { root } = initVersionRepo("0.1.0");
  const zero = runScript("check_version.ts", ["--base", ZERO_SHA], root);
  assert.equal(zero.code, 0, zero.output);

  const missingBase = runScript("check_version.ts", ["--base", "deadbeefdeadbeef"], root);
  assert.equal(missingBase.code, 2);
  assert.match(missingBase.output, /cannot resolve git commit/);
});
