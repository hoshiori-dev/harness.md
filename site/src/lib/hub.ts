import { getCollection } from "astro:content";
import { readdirSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import type { MarkdownHeading } from "astro";
import { prepare } from "./markdown";
import { hubFile } from "./paths";

export interface HubEntry {
  /** Directory name under `hub/`; the URL segment. */
  id: string;
  name: string;
  /** The description as the site shows it: without the type marker. */
  description: string;
  /** `metadata.version`. */
  version?: string;
  license?: string;
  tags: string[];
  basedOn: string[];
  /** `SKILL.md` exactly as it is in the repository. */
  raw: string;
  /** Absolute path of the entry's directory on disk. */
  dir: string;
  /**
   * Every published file of the entry, as a path inside its directory with
   * `/` separators: `SKILL.md` first, then the rest by path.
   */
  files: string[];
  html: string;
  headings: MarkdownHeading[];
}

/** The type marker every `HARNESS.md` opens its description with. */
const MARKER = /^\[HARNESS\.md\]\s*/;

/**
 * The description without its `[HARNESS.md]` marker, on one line. Everything
 * in the hub is a `HARNESS.md`, so on a card, a page, or in `llms.txt` the
 * marker would only repeat itself; the raw file keeps it.
 */
function displayDescription(description: string): string {
  return description.trim().replace(MARKER, "").replace(/\s+/g, " ");
}

/** A comma-separated metadata value (`tags`, `based-on`): split at commas, each item trimmed. */
function commaList(value: unknown): string[] {
  if (typeof value !== "string") return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item !== "");
}

/** The main file of an entry. */
const MAIN_FILE = "SKILL.md";

/**
 * Every file below `dir` whose name, and whose directories' names, do not
 * start with a dot: the files the format validator counts as the document's
 * (`filesOf()` in `scripts/lib/harness_md.ts`). A link to a file is read
 * through; a link to a directory, or to nothing, is left out.
 */
function filesOf(dir: string, prefix = ""): string[] {
  const out: string[] = [];
  for (const item of readdirSync(join(dir, prefix), { withFileTypes: true })) {
    if (item.name.startsWith(".")) continue;
    const path = prefix === "" ? item.name : `${prefix}/${item.name}`;
    if (item.isDirectory()) out.push(...filesOf(dir, path));
    else if (statSync(join(dir, path), { throwIfNoEntry: false })?.isFile()) out.push(path);
  }
  return out;
}

/** The published files of the entry at `dir`: the main file, then the rest by path. */
function entryFiles(id: string, dir: string): string[] {
  const files = filesOf(dir).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  // The entry's page is built at `/hub/<name>/index.html`; a file of that
  // name could not be published at its own address.
  if (files.includes("index.html")) {
    throw new Error(`hub entry "${id}" holds index.html, the address of its own page on the site`);
  }
  return [...files.filter((file) => file === MAIN_FILE), ...files.filter((file) => file !== MAIN_FILE)];
}

/** Every `hub/<name>/`, read from its `SKILL.md` and sorted by name. An empty hub is not an error. */
export async function hubEntries(): Promise<HubEntry[]> {
  const entries = await getCollection("hub");
  const loaded = await Promise.all(
    entries.map(async (entry): Promise<HubEntry> => {
      if (!entry.filePath) throw new Error(`hub entry "${entry.id}" has no file path`);
      const raw = await readFile(entry.filePath, "utf8");
      const metadata = entry.data.metadata ?? {};
      const dir = resolve(dirname(entry.filePath));
      const files = entryFiles(entry.id, dir);
      // A relative link in the body to a file of the entry leads to the
      // published file, the same address on the page of every language.
      const published = Object.fromEntries(files.map((file) => [file, hubFile(entry.id, file)]));
      return {
        id: entry.id,
        name: entry.data.name,
        description: displayDescription(entry.data.description),
        version: typeof metadata.version === "string" ? metadata.version : undefined,
        license: entry.data.license,
        tags: commaList(metadata.tags),
        basedOn: commaList(metadata["based-on"]),
        raw,
        dir,
        files,
        html: prepare(entry.rendered?.html ?? "", `hub/${entry.id}`, published),
        headings: (entry.rendered?.metadata?.headings ?? []) as MarkdownHeading[],
      };
    }),
  );
  return loaded.sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * The `limit` tags carried by the most entries, most used first (ties by
 * name). The hub index offers only these as filter buttons; any other tag is
 * found through the search box, which matches tags too.
 */
export function topTags(entries: HubEntry[], limit: number): string[] {
  const counts = new Map<string, number>();
  for (const tag of entries.flatMap((entry) => entry.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts]
    .sort(([a, countA], [b, countB]) => countB - countA || a.localeCompare(b))
    .slice(0, limit)
    .map(([tag]) => tag);
}
