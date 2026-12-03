import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  compareSemver,
  highestSemverTag,
  isPrerelease,
  listSemverTags,
  parseSemver,
  readVersionAtRef,
  resolveCommit,
  tagCommit,
} from "./semver.ts";
import { makeTree } from "./testing.ts";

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

test("parseSemver accepts strict SemVer and rejects malformed versions", () => {
  assert.deepEqual(parseSemver("0.1.0"), { major: 0, minor: 1, patch: 0, prerelease: [] });
  assert.deepEqual(parseSemver("1.2.3-rc.1"), {
    major: 1,
    minor: 2,
    patch: 3,
    prerelease: ["rc", 1],
  });
  assert.deepEqual(parseSemver("1.0.0-alpha.beta.1"), {
    major: 1,
    minor: 0,
    patch: 0,
    prerelease: ["alpha", "beta", 1],
  });
  assert.deepEqual(parseSemver("1.0.0-0a"), {
    major: 1,
    minor: 0,
    patch: 0,
    prerelease: ["0a"],
  });
  assert.equal(isPrerelease("0.1.0"), false);
  assert.equal(isPrerelease("0.2.0-rc.1"), true);
  assert.equal(isPrerelease("invalid"), false);

  for (const bad of [
    "",
    "v1.0.0",
    "1.2",
    "1.2.3.4",
    "01.2.3",
    "1.02.3",
    "1.2.03",
    "1.2.3-01",
    "1.2.3-",
    "1.2.3-rc..1",
    "1.2.3+build.1",
    "1.2.3-rc.1+build",
  ]) {
    assert.equal(parseSemver(bad), null, `expected "${bad}" to be rejected`);
  }
});

test("compareSemver follows SemVer 2.0.0 precedence", () => {
  const ordered = [
    "0.1.0",
    "0.1.1",
    "0.2.0-alpha",
    "0.2.0-alpha.1",
    "0.2.0-alpha.2",
    "0.2.0-alpha.10",
    "0.2.0-alpha.beta",
    "0.2.0-beta",
    "0.2.0-rc.1",
    "0.2.0",
    "1.0.0",
  ];
  for (let i = 0; i < ordered.length; i++) {
    const a = ordered[i] ?? "";
    assert.equal(compareSemver(a, a), 0, `${a} == ${a}`);
    for (let j = i + 1; j < ordered.length; j++) {
      const b = ordered[j] ?? "";
      assert.equal(compareSemver(a, b), -1, `${a} < ${b}`);
      assert.equal(compareSemver(b, a), 1, `${b} > ${a}`);
    }
  }
  assert.throws(() => compareSemver("1.0.0", "bad"), /invalid SemVer/);
});

test("git helpers read plugin.json versions and SemVer tags accurately", () => {
  const root = makeTree({ "README.md": "# test\n" });
  git(root, "init", "-q");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "initial without plugin.json");
  const c1 = resolveCommit(root, "HEAD");
  assert.equal(readVersionAtRef(root, c1), null);

  writeFileSync(join(root, "plugin.json"), JSON.stringify({ name: "p", version: "0.1.0" }));
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "v0.1.0");
  const c2 = resolveCommit(root, "HEAD");
  assert.equal(readVersionAtRef(root, c2), "0.1.0");
  git(root, "tag", "v0.1.0");
  git(root, "tag", "vnext");
  git(root, "tag", "v1.2");

  writeFileSync(join(root, "plugin.json"), JSON.stringify({ name: "p", version: "0.2.0-rc.1" }));
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "v0.2.0-rc.1");
  const c3 = resolveCommit(root, "HEAD");
  git(root, "tag", "-a", "v0.2.0-rc.1", "-m", "release rc.1");

  writeFileSync(join(root, "plugin.json"), JSON.stringify({ name: "p", version: "0.2.0" }));
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "v0.2.0");
  const c4 = resolveCommit(root, "HEAD");
  git(root, "tag", "-a", "v0.2.0", "-m", "release 0.2.0");

  assert.equal(tagCommit(root, "v0.1.0"), c2);
  assert.equal(tagCommit(root, "v0.2.0-rc.1"), c3);
  assert.equal(tagCommit(root, "v0.2.0"), c4);
  assert.equal(tagCommit(root, "v9.9.9"), null);

  const tags = listSemverTags(root);
  assert.deepEqual(tags, [
    { tag: "v0.1.0", version: "0.1.0", commit: c2 },
    { tag: "v0.2.0-rc.1", version: "0.2.0-rc.1", commit: c3 },
    { tag: "v0.2.0", version: "0.2.0", commit: c4 },
  ]);
  assert.deepEqual(highestSemverTag(root), { tag: "v0.2.0", version: "0.2.0", commit: c4 });
});
