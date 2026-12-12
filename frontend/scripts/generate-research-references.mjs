#!/usr/bin/env node
// The maintained BibTeX directory is the sole source of the portal paper count.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repository = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const translationMarker = "<!-- BEGIN CHINESE TRANSLATION -->";

export function referenceInventory(bibliography, summaries) {
  const entries = [...bibliography.matchAll(/^@\w+\s*\{LiquidAgentB(\d{3}),/gm)];
  if (!entries.length || entries.length !== [...bibliography.matchAll(/^@/gm)].length) {
    throw new Error("Every bibliography record must use a stable LiquidAgentBnnn identifier.");
  }
  const ids = entries.map(entry => entry[1]);
  if (new Set(ids).size !== ids.length || ids.some((id, index) => Number(id) !== index + 1)) {
    throw new Error("Bibliography identifiers must be unique, ordered and consecutive; preserve existing IDs.");
  }
  const dois = entries.map((entry, index) => {
    const text = bibliography.slice(entry.index, entries[index + 1]?.index);
    const fields = [...text.matchAll(/^\s*doi\s*=\s*\{([^}]+)\}\s*,?\s*$/gmi)];
    if (fields.length !== 1 || !/^10\.\d{4,9}\/\S+$/i.test(fields[0][1].trim())) {
      throw new Error(`B${entry[1]} requires one explicit publication DOI.`);
    }
    return fields[0][1].trim().toLowerCase();
  });
  if (new Set(dois).size !== dois.length) {
    throw new Error("Duplicate DOI publication records must not inflate the reference count.");
  }
  const halves = summaries.split(translationMarker);
  if (halves.length !== 2) throw new Error("Bibliography summaries require one English/Chinese translation marker.");
  for (const [index, language] of ["English", "Chinese"].entries()) {
    const anchors = [...halves[index].matchAll(index === 0
      ? /^<a id="b(\d{3})"><\/a>$/gm : /^<a id="b(\d{3})-zh"><\/a>$/gm)].map(match => match[1]);
    const headings = [...halves[index].matchAll(/^\*\*B(\d{3})\. /gm)].map(match => match[1]);
    if (JSON.stringify(anchors) !== JSON.stringify(ids) || JSON.stringify(headings) !== JSON.stringify(ids)) {
      throw new Error(`${language} summaries must cover every stable publication ID exactly once in bibliography order.`);
    }
  }
  const count = ids.length;
  if (!halves[0].includes(`**${count} distinct publications**`)
      || !halves[0].includes(`Download the ${count}-record BibTeX bibliography`)
      || !halves[1].includes(`**${count} 篇不同出版物**`)
      || !halves[1].includes(`下载包含 ${count} 条记录的 BibTeX 文献库`)) {
    throw new Error("The English and Chinese bibliography introductions must state the current directory count.");
  }
  return {
    schemaVersion: 1,
    publicationCount: count,
    bibliographySource: "docs/reference/bibliography.bib",
    summariesSource: "docs/reference/bibliography.md",
    countingRule: "Unique DOI-identified publications with one stable record and a summary in each language; not executable methods or clinical validation.",
    bibliographySha256: createHash("sha256").update(bibliography).digest("hex"),
    summariesSha256: createHash("sha256").update(summaries).digest("hex"),
  };
}

export async function generateReferences(root = repository, { check = false } = {}) {
  const [bib, summaries] = await Promise.all([
    readFile(resolve(root, "docs/reference/bibliography.bib"), "utf8"),
    readFile(resolve(root, "docs/reference/bibliography.md"), "utf8"),
  ]);
  const inventory = referenceInventory(bib, summaries);
  const target = resolve(root, "frontend/src/generated/researchReferences.json");
  const expected = JSON.stringify(inventory, null, 2) + "\n";
  const existing = await readFile(target, "utf8").catch(error => {
    if (error.code === "ENOENT") return null;
    throw error;
  });
  if (check && existing !== expected) throw new Error("Generated reference inventory is stale. Run npm run sync:research-references.");
  if (!check && existing !== expected) {
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, expected);
  }
  return inventory;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const inventory = await generateReferences(repository, { check: process.argv.includes("--check") });
    console.log(`Research reference directory: ${inventory.publicationCount} distinct publications.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
