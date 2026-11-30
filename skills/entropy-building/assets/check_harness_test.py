"""Tests for check_harness.py: run with
`uv run --no-project --python 3.12 --with pytest==9.0.2 pytest -q <this directory>`."""

from __future__ import annotations

import importlib.util
import json
import subprocess
import sys
from pathlib import Path

import pytest

SCRIPT = Path(__file__).with_name("check_harness.py")
SPEC = importlib.util.spec_from_file_location("check_harness", SCRIPT)
check_harness = importlib.util.module_from_spec(SPEC)
sys.modules["check_harness"] = check_harness
SPEC.loader.exec_module(check_harness)

ENTRY = """# Agents

Run `just test` before handing back.
Read [the style guide](.agents/knowledge/style.md) when writing code.
Build output lands in `build/out.txt`.
"""


def write(root: Path, files: dict[str, str]) -> None:
    for rel, text in files.items():
        path = root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")


def fake_tool(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch, name: str, output: str
) -> None:
    bin_dir = tmp_path / "bin"
    bin_dir.mkdir(exist_ok=True)
    tool = bin_dir / name
    tool.write_text(f"#!{sys.executable}\nprint({output!r})\n", encoding="utf-8")
    tool.chmod(0o755)
    monkeypatch.setenv("PATH", f"{bin_dir}:/usr/bin:/bin")


@pytest.fixture
def repo(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Path:
    root = tmp_path / "repo"
    write(
        root,
        {
            "AGENTS.md": ENTRY,
            "justfile": "test:\n    echo ok\n",
            ".agents/knowledge/style.md": "# Style\n\nUse `just lint`.\n",
            "build/out.txt": "x\n",
            "README.md": "# 项目\n\n## 安装\n\n`just setup`\n\n| a | b |\n",
            "README.en.md": "# Project\n\n## Install\n\n`just setup`\n\n| a | b |\n",
        },
    )
    fake_tool(tmp_path, monkeypatch, "just", "lint setup test")
    for name, value in {
        "ENTRYPOINT": "AGENTS.md",
        "KNOWLEDGE_DIRS": [".agents/knowledge"],
        "EXTRA_DOCS": [],
        "TASK_RUNNER": "just",
        "RUNNER_FILE": "justfile",
        "MIRROR_PAIRS": [("README.md", "README.en.md", [("## 安装", "## Install")])],
        "IGNORE_PATHS": [],
        "TIER2": False,
        "ENTRYPOINT_BUDGET": 120,
        "SKILL_DIRS": [],
        "REQUIRED_PATHS": [],
        "DESIGN_DOC": None,
        "DESIGN_VALIDATOR": None,
    }.items():
        monkeypatch.setattr(check_harness, name, value)
    return root


def run(
    root: Path, capsys: pytest.CaptureFixture[str], *extra: str
) -> tuple[int, dict, str]:
    code = check_harness.main(["--root", str(root), *extra])
    out, err = capsys.readouterr()
    return code, json.loads(out), err


def rules(report: dict) -> list[str]:
    return sorted(f["rule"] for f in report["findings"])


def snapshot(root: Path) -> dict[str, bytes]:
    return {
        p.relative_to(root).as_posix(): p.read_bytes()
        for p in root.rglob("*")
        if p.is_file()
    }


def test_clean_repository_exits_0_twice_and_changes_nothing(repo, capsys):
    before = snapshot(repo)
    for _ in range(2):
        code, report, _ = run(repo, capsys)
        assert code == 0
        assert report == {"count": 0, "findings": []}
    assert snapshot(repo) == before


def test_missing_recipe_and_unreachable_knowledge_file(repo, capsys):
    write(
        repo,
        {
            "AGENTS.md": ENTRY + "Then `just deploy`.\n",
            ".agents/knowledge/orphan.md": "# Orphan\n",
        },
    )
    code, report, err = run(repo, capsys)
    assert code == 1
    assert rules(report) == ["doc-recipe", "knowledge-reachable"]
    by_rule = {f["rule"]: f for f in report["findings"]}
    assert by_rule["doc-recipe"]["file"] == "AGENTS.md"
    assert "deploy" in by_rule["doc-recipe"]["problem"]
    assert by_rule["knowledge-reachable"]["file"] == ".agents/knowledge/orphan.md"
    assert all(f["fix"] for f in report["findings"])
    assert "AGENTS.md:6: doc-recipe:" in err and "Fix:" in err


def test_broken_link_and_backticked_path(repo, capsys):
    text = (
        ENTRY
        + "See [gone](docs/gone.md), `build/missing.txt`, `owner/repo`, `SKILL.md`.\n"
    )
    write(repo, {"AGENTS.md": text})
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert rules(report) == ["doc-link", "doc-path"]
    assert "build/missing.txt" in next(
        f["problem"] for f in report["findings"] if f["rule"] == "doc-path"
    )


def test_ignored_path_and_fenced_block_are_not_checked(repo, capsys, monkeypatch):
    monkeypatch.setattr(check_harness, "IGNORE_PATHS", [".agents/handoff/"])
    text = (
        ENTRY
        + "Handoffs go in `.agents/handoff/`.\n\n```\n`just nothing` [x](nowhere.md)\n```\n"
    )
    write(repo, {"AGENTS.md": text})
    code, report, _ = run(repo, capsys)
    assert (code, report["count"]) == (0, 0)


def test_mirror_pair_out_of_step(repo, capsys):
    write(
        repo,
        {"README.en.md": "# Project\n\n## Install\n\n`just bootstrap`\n\n| a | b |\n"},
    )
    code, report, _ = run(repo, capsys)
    assert code == 1
    (finding,) = [f for f in report["findings"] if f["rule"] == "mirror-pair"]
    for text in ("README.md", "README.en.md", "## 安装", "## Install"):
        assert text in finding["problem"] + finding["fix"] + finding["file"]
    assert finding["file"] == "README.en.md"
    assert finding["fix"].startswith("edit README.en.md to match README.md")


def test_mirror_heading_missing(repo, capsys):
    write(repo, {"README.en.md": "# Project\n\n## Setup\n"})
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert report["findings"][0]["file"] == "README.en.md"


def test_configured_path_missing_exits_2(repo, capsys, monkeypatch):
    monkeypatch.setattr(check_harness, "KNOWLEDGE_DIRS", ["docs/knowledge"])
    code = check_harness.main(["--root", str(repo)])
    out, err = capsys.readouterr()
    assert code == 2
    assert out == ""
    assert "KNOWLEDGE_DIRS" in err and "docs/knowledge" in err


def test_runner_missing_exits_2(repo, capsys, monkeypatch, tmp_path):
    monkeypatch.setenv("PATH", str(tmp_path / "empty"))
    assert check_harness.main(["--root", str(repo)]) == 2
    assert "just is not installed" in capsys.readouterr().err


def test_tier2_off_skips_budget_and_says_so(repo, capsys, monkeypatch):
    monkeypatch.setattr(check_harness, "ENTRYPOINT_BUDGET", 2)
    write(repo, {"AGENTS.md": ENTRY + "`just deploy`\n"})
    code, report, err = run(repo, capsys)
    assert code == 1
    assert rules(report) == ["doc-recipe"]
    assert "tier 2" in err and "off" in err


def test_tier2_budget_and_skill_frontmatter(repo, capsys, monkeypatch):
    monkeypatch.setattr(check_harness, "TIER2", True)
    monkeypatch.setattr(check_harness, "ENTRYPOINT_BUDGET", 3)
    monkeypatch.setattr(check_harness, "SKILL_DIRS", [".agents/skills"])
    write(
        repo,
        {
            ".agents/skills/release/SKILL.md": "---\nname: releases\ndescription: >-\n  Cuts a release.\n---\n# R\n",
            ".agents/skills/ok-skill/SKILL.md": "---\nname: ok-skill\ndescription: Does one thing. Use when asked.\n---\n",
        },
    )
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert rules(report) == ["entrypoint-budget", "skill-name"]
    budget = next(f for f in report["findings"] if f["rule"] == "entrypoint-budget")
    assert budget["file"] == "AGENTS.md"
    assert "5 lines" in budget["problem"] and "3" in budget["problem"]


def test_npm_scripts_are_read_from_package_json(repo, capsys, monkeypatch):
    monkeypatch.setattr(check_harness, "TASK_RUNNER", "npm")
    monkeypatch.setattr(check_harness, "RUNNER_FILE", "package.json")
    monkeypatch.setattr(check_harness, "MIRROR_PAIRS", [])
    write(
        repo,
        {
            "package.json": '{"scripts": {"test": "x"}}',
            "AGENTS.md": "Run `npm run test`, `npm run lint`.\n",
        },
    )
    monkeypatch.setattr(check_harness, "KNOWLEDGE_DIRS", [])
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert [f["rule"] for f in report["findings"]] == ["doc-recipe"]
    assert "lint" in report["findings"][0]["problem"]


def test_make_targets_are_listed(repo, capsys, monkeypatch, tmp_path):
    monkeypatch.setattr(check_harness, "TASK_RUNNER", "make")
    monkeypatch.setattr(check_harness, "RUNNER_FILE", "Makefile")
    monkeypatch.setattr(check_harness, "MIRROR_PAIRS", [])
    monkeypatch.setattr(check_harness, "KNOWLEDGE_DIRS", [])
    fake_tool(
        tmp_path, monkeypatch, "make", "# Not a target:\nMakefile:\ntest: deps\nlint:\n"
    )
    write(
        repo,
        {
            "Makefile": "test:\n\ttrue\n",
            "AGENTS.md": "`make test` `make lint` `make Makefile`\n",
        },
    )
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert [f["problem"] for f in report["findings"]] == [
        "mentions `make Makefile`, but Makefile has no recipe Makefile."
    ]


def test_long_output_is_summarised(repo, capsys, monkeypatch):
    write(
        repo, {"AGENTS.md": ENTRY + "".join(f"`just missing{i}`\n" for i in range(200))}
    )
    code, report, err = run(repo, capsys)
    assert code == 1
    assert report["count"] == 200 and report["truncated"] is True
    assert len(report["findings"]) == check_harness.SHOWN_WHEN_SUMMARISED
    assert "--full" in err
    code, report, _ = run(repo, capsys, "--full")
    assert len(report["findings"]) == 200


def test_required_paths(repo, capsys, monkeypatch):
    monkeypatch.setattr(
        check_harness,
        "REQUIRED_PATHS",
        [".agents/knowledge/", "justfile", "docs/", "scripts/check.py", "AGENTS.md/"],
    )
    code, report, err = run(repo, capsys)
    assert code == 1
    assert rules(report) == ["required-path"] * 3
    assert [f["file"] for f in report["findings"]] == [
        "docs/",
        "scripts/check.py",
        "AGENTS.md/",
    ]
    assert "remove it from REQUIRED_PATHS" in err


def validator(root: Path, body: str) -> list[str]:
    write(root, {"scripts/lint_design.py": body})
    return [sys.executable, "scripts/lint_design.py"]


# A harness design document: a directory whose SKILL.md carries both halves
# of the type marker.
MARKED = """---
name: design
description: >-
  [HARNESS.md] The harness design of this project.
license: MIT
metadata:
  version: "1.0"
  type: harness-design
---

# Design

Scripts will live in `build/not-built-yet.py`; see [the plan](missing.md).
"""
DOC = "design"
KNOWLEDGE_DOC = ".agents/knowledge/design"
NAMES_DOC = ENTRY + f"The harness design is `{KNOWLEDGE_DOC}/SKILL.md`.\n"


def test_design_doc_missing_is_a_finding(repo, capsys, monkeypatch):
    monkeypatch.setattr(check_harness, "DESIGN_DOC", DOC)
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert rules(report) == ["design-doc"]
    assert report["findings"][0]["file"] == DOC
    assert "DESIGN_DOC = None" in report["findings"][0]["fix"]


def test_design_doc_directory_without_main_file_is_a_finding(repo, capsys, monkeypatch):
    monkeypatch.setattr(check_harness, "DESIGN_DOC", DOC)
    write(repo, {f"{DOC}/notes.md": "# Notes\n"})
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert rules(report) == ["design-doc"]
    assert report["findings"][0]["file"] == DOC
    assert "SKILL.md" in report["findings"][0]["problem"]


def test_design_doc_set_to_a_file_is_a_finding(repo, capsys, monkeypatch):
    write(repo, {f"{DOC}/SKILL.md": MARKED, "HARNESS.md": "# Old shape\n"})
    for setting in (f"{DOC}/SKILL.md", "HARNESS.md"):
        monkeypatch.setattr(check_harness, "DESIGN_DOC", setting)
        code, report, _ = run(repo, capsys)
        assert code == 1
        assert rules(report) == ["design-doc"]
        assert report["findings"][0]["file"] == setting
        assert "never a file" in report["findings"][0]["fix"]


def test_design_doc_present_without_validator_is_clean(repo, capsys, monkeypatch):
    monkeypatch.setattr(check_harness, "DESIGN_DOC", DOC)
    write(repo, {f"{DOC}/SKILL.md": MARKED})
    code, report, _ = run(repo, capsys)
    assert code == 0 and report["count"] == 0


def test_design_validator_passes_and_fails(repo, capsys, monkeypatch, tmp_path):
    write(repo, {f"{DOC}/SKILL.md": MARKED})
    monkeypatch.setattr(check_harness, "DESIGN_DOC", DOC)
    calls = tmp_path / "validator-calls.txt"
    passing = validator(
        repo,
        "import sys\n"
        f"with open({str(calls)!r}, 'a') as log:\n"
        "    log.write(' '.join(sys.argv[1:]) + '\\n')\n",
    )
    monkeypatch.setattr(check_harness, "DESIGN_VALIDATOR", passing)
    code, report, _ = run(repo, capsys)
    assert code == 0 and report["count"] == 0
    assert calls.read_text(encoding="utf-8").splitlines() == [DOC]
    failing = validator(
        repo,
        "import sys\nprint('missing section Gates', file=sys.stderr)\nsys.exit(1)\n",
    )
    monkeypatch.setattr(check_harness, "DESIGN_VALIDATOR", failing)
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert rules(report) == ["design-format"]
    assert "missing section Gates" in report["findings"][0]["problem"]


def test_design_validator_inside_a_skill_directory_exits_2(repo, capsys, monkeypatch):
    write(
        repo,
        {
            f"{DOC}/SKILL.md": MARKED,
            ".agents/skills/fmt/SKILL.md": "---\nname: fmt\n---\n",
            ".agents/skills/fmt/scripts/lint.py": "",
        },
    )
    monkeypatch.setattr(check_harness, "DESIGN_DOC", DOC)
    monkeypatch.setattr(
        check_harness,
        "DESIGN_VALIDATOR",
        [sys.executable, ".agents/skills/fmt/scripts/lint.py"],
    )
    code = check_harness.main(["--root", str(repo)])
    out, err = capsys.readouterr()
    assert code == 2 and out == ""
    assert "inside the skill directory" in err
    assert "replaced from outside" in err and "reference copy" in err
    assert "own scripts" in err


@pytest.mark.parametrize("doc", [DOC, KNOWLEDGE_DOC, "missing-main-file"])
def test_design_validator_inside_the_design_document_exits_2(
    repo, capsys, monkeypatch, tmp_path, doc
):
    ran = tmp_path / "ran.txt"
    files = {
        f"{doc}/scripts/lint.py": f"open({str(ran)!r}, 'w').close()\n",
        "AGENTS.md": NAMES_DOC,
    }
    if doc != "missing-main-file":
        files[f"{doc}/SKILL.md"] = MARKED
    write(repo, files)
    monkeypatch.setattr(check_harness, "DESIGN_DOC", doc)
    monkeypatch.setattr(
        check_harness, "DESIGN_VALIDATOR", [sys.executable, f"{doc}/scripts/lint.py"]
    )
    code = check_harness.main(["--root", str(repo)])
    out, err = capsys.readouterr()
    assert code == 2 and out == ""
    assert "inside the design document's directory" in err
    assert "reference copy" in err and "own scripts" in err
    assert not ran.exists()


def test_design_validator_inside_another_design_document_exits_2(
    repo, capsys, monkeypatch
):
    write(
        repo,
        {
            f"{DOC}/SKILL.md": MARKED,
            "references/other/SKILL.md": MARKED,
            "references/other/scripts/lint.py": "",
        },
    )
    monkeypatch.setattr(check_harness, "DESIGN_DOC", DOC)
    monkeypatch.setattr(
        check_harness,
        "DESIGN_VALIDATOR",
        [sys.executable, "references/other/scripts/lint.py"],
    )
    code = check_harness.main(["--root", str(repo)])
    out, err = capsys.readouterr()
    assert code == 2 and out == ""
    assert "reference copy" in err and "own scripts" in err


def unit_files(directory: str, main: str = MARKED) -> dict[str, str]:
    """A design document with a second Markdown file and a script, each of
    which would draw findings if it were read as a knowledge file."""
    return {
        f"{directory}/SKILL.md": main,
        f"{directory}/references/layers.md": "---\ntitle: Layers\n---\n"
        "Run `just not-a-recipe`; see [gone](gone.md) and `build/gone.txt`.\n",
        f"{directory}/scripts/check.py": "raise SystemExit('never run')\n",
    }


def test_design_doc_in_the_knowledge_directory_is_one_unit(
    repo, capsys, monkeypatch, tmp_path
):
    write(repo, {**unit_files(KNOWLEDGE_DOC), "AGENTS.md": NAMES_DOC})
    monkeypatch.setattr(check_harness, "DESIGN_DOC", KNOWLEDGE_DOC)
    calls = tmp_path / "validator-calls.txt"
    passing = validator(
        repo,
        "import sys\n"
        f"with open({str(calls)!r}, 'a') as log:\n"
        "    log.write(' '.join(sys.argv[1:]) + '\\n')\n",
    )
    monkeypatch.setattr(check_harness, "DESIGN_VALIDATOR", passing)
    before = snapshot(repo)
    code, report, _ = run(repo, capsys)
    assert (code, report) == (0, {"count": 0, "findings": []})
    assert calls.read_text(encoding="utf-8").splitlines() == [KNOWLEDGE_DOC]
    assert snapshot(repo) == before


def test_marked_directory_is_one_unit_without_design_doc_setting(repo, capsys):
    write(repo, {**unit_files(KNOWLEDGE_DOC), "AGENTS.md": NAMES_DOC})
    code, report, _ = run(repo, capsys)
    assert (code, report["count"]) == (0, 0)


def test_marked_directory_the_entrypoint_does_not_name_is_one_finding(repo, capsys):
    write(repo, unit_files(".agents/knowledge/borrowed"))
    code, report, err = run(repo, capsys)
    assert code == 1
    assert rules(report) == ["knowledge-reachable"]
    (finding,) = report["findings"]
    assert finding["file"] == ".agents/knowledge/borrowed/SKILL.md"
    assert "design document" in finding["problem"]
    assert "AGENTS.md" in finding["fix"]
    assert "layers.md" not in err and "check.py" not in err


def test_second_marked_directory_is_reported_once_beside_the_named_one(
    repo, capsys, monkeypatch
):
    write(
        repo,
        {
            **unit_files(KNOWLEDGE_DOC),
            **unit_files(".agents/knowledge/nested/borrowed"),
            "AGENTS.md": NAMES_DOC,
        },
    )
    monkeypatch.setattr(check_harness, "DESIGN_DOC", KNOWLEDGE_DOC)
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert [(f["rule"], f["file"]) for f in report["findings"]] == [
        ("knowledge-reachable", ".agents/knowledge/nested/borrowed/SKILL.md")
    ]


def test_naming_another_file_of_the_unit_does_not_reach_it(repo, capsys):
    write(
        repo,
        {
            **unit_files(KNOWLEDGE_DOC),
            "AGENTS.md": ENTRY + f"See `{KNOWLEDGE_DOC}/references/layers.md`.\n",
        },
    )
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert [(f["rule"], f["file"]) for f in report["findings"]] == [
        ("knowledge-reachable", f"{KNOWLEDGE_DOC}/SKILL.md")
    ]


def test_configured_design_doc_in_the_knowledge_directory_is_a_unit_unmarked(
    repo, capsys, monkeypatch
):
    unmarked = MARKED.replace("  type: harness-design\n", "")
    write(repo, {**unit_files(KNOWLEDGE_DOC, unmarked), "AGENTS.md": NAMES_DOC})
    monkeypatch.setattr(check_harness, "DESIGN_DOC", KNOWLEDGE_DOC)
    code, report, _ = run(repo, capsys)
    assert (code, report["count"]) == (0, 0)


def test_unmarked_skill_directory_in_the_knowledge_directory_is_knowledge(repo, capsys):
    unmarked = MARKED.replace("  type: harness-design\n", "")
    write(repo, {**unit_files(KNOWLEDGE_DOC, unmarked), "AGENTS.md": NAMES_DOC})
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert rules(report) == [
        "doc-link",
        "doc-link",
        "doc-path",
        "doc-path",
        "doc-recipe",
        "knowledge-reachable",
    ]
    reachable = next(
        f for f in report["findings"] if f["rule"] == "knowledge-reachable"
    )
    assert reachable["file"] == f"{KNOWLEDGE_DOC}/references/layers.md"


def test_marked_main_file_directly_in_the_knowledge_directory_makes_no_unit(
    repo, capsys
):
    write(
        repo,
        {
            ".agents/knowledge/SKILL.md": MARKED.replace(
                "Scripts will live in `build/not-built-yet.py`; see [the plan](missing.md).\n",
                "",
            ),
            ".agents/knowledge/orphan.md": "# Orphan\n",
            "AGENTS.md": ENTRY + "The design is `.agents/knowledge/SKILL.md`.\n",
        },
    )
    code, report, _ = run(repo, capsys)
    assert code == 1
    assert [(f["rule"], f["file"]) for f in report["findings"]] == [
        ("knowledge-reachable", ".agents/knowledge/orphan.md")
    ]


def frontmatter_of(description: str, metadata: str) -> str:
    return f"---\nname: design\n{description}{metadata}---\n\n# Design\n"


BLOCK = "description: >-\n  [HARNESS.md] A design.\n  More.\n"
TYPED = 'metadata:\n  version: "1.0"\n  type: harness-design\n'


@pytest.mark.parametrize(
    ("text", "marked"),
    [
        (frontmatter_of(BLOCK, TYPED), True),
        (frontmatter_of("description: |\n  [HARNESS.md] A design.\n", TYPED), True),
        (frontmatter_of("description: >\n\n  [HARNESS.md] A design.\n", TYPED), True),
        (frontmatter_of('description: "[HARNESS.md] A design."\n', TYPED), True),
        (frontmatter_of("description: '[HARNESS.md] A design.'\n", TYPED), True),
        (frontmatter_of("description:\n  '[HARNESS.md] A design.'\n", TYPED), True),
        (frontmatter_of(BLOCK, "metadata:\n  type: 'harness-design'  # kind\n"), True),
        (frontmatter_of(TYPED, BLOCK), True),
        # one half only
        (frontmatter_of("description: >-\n  A design.\n", TYPED), False),
        (frontmatter_of(BLOCK, 'metadata:\n  version: "1.0"\n'), False),
        (frontmatter_of(BLOCK, "metadata:\n  type: harness-designs\n"), False),
        (frontmatter_of(BLOCK, ""), False),
        # the prefix is not where the description starts
        (frontmatter_of("description: >-\n  A [HARNESS.md] design.\n", TYPED), False),
        (
            frontmatter_of(
                "description: >-\n  A design.\n  [HARNESS.md] More.\n", TYPED
            ),
            False,
        ),
        # `type` is not under `metadata`
        (frontmatter_of(BLOCK, "type: harness-design\n"), False),
        (
            frontmatter_of(
                BLOCK, "metadata:\n  a: b\nother:\n  type: harness-design\n"
            ),
            False,
        ),
        # the markers appear in the body only, or the frontmatter never closes
        ("# Design\n\n" + BLOCK + TYPED, False),
        ("---\nname: x\n---\n\n" + BLOCK + TYPED, False),
        ("---\nname: design\n" + BLOCK + TYPED, False),
        ("", False),
    ],
)
def test_type_marker_is_read_from_frontmatter_lines(tmp_path, text, marked):
    main_file = tmp_path / "SKILL.md"
    main_file.write_text(text, encoding="utf-8")
    assert check_harness.design_marked(main_file) is marked


def test_type_marker_reader_does_not_read_the_body(tmp_path):
    main_file = tmp_path / "SKILL.md"
    main_file.write_bytes(
        frontmatter_of(BLOCK, TYPED).encode("utf-8") + b"\xff\xfe not UTF-8\n"
    )
    assert check_harness.design_marked(main_file) is True


def test_non_utf8_frontmatter_is_not_a_marked_document(tmp_path):
    main_file = tmp_path / "SKILL.md"
    main_file.write_bytes(b"---\nname: \xff\xfe\n---\n")
    assert check_harness.design_marked(main_file) is False


def test_design_validator_settings_that_cannot_run_exit_2(repo, capsys, monkeypatch):
    monkeypatch.setattr(check_harness, "DESIGN_VALIDATOR", ["true"])
    assert check_harness.main(["--root", str(repo)]) == 2
    assert "DESIGN_DOC is None" in capsys.readouterr().err
    write(repo, {f"{DOC}/SKILL.md": MARKED})
    monkeypatch.setattr(check_harness, "DESIGN_DOC", DOC)
    monkeypatch.setattr(check_harness, "DESIGN_VALIDATOR", ["no-such-validator"])
    assert check_harness.main(["--root", str(repo)]) == 2
    assert "could not be started" in capsys.readouterr().err


def test_cli_help_and_bad_argument_under_plain_python():
    help_run = subprocess.run(
        [sys.executable, "-I", str(SCRIPT), "--help"],
        capture_output=True,
        text=True,
        check=False,
    )
    assert help_run.returncode == 0
    assert "example:" in help_run.stdout
    bad = subprocess.run(
        [sys.executable, "-I", str(SCRIPT), "--bogus"],
        capture_output=True,
        text=True,
        check=False,
    )
    assert bad.returncode == 2
    assert "usage:" in bad.stderr
    assert bad.stdout == ""
