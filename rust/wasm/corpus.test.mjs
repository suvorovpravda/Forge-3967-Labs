import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateCorpus } from "./corpus.mjs";

const original = JSON.parse(readFileSync(0, "utf8"));

assert.equal((await validateCorpus(original)).length, 188);
console.log("PASS canonical corpus");

async function rejects(label, mutate, pattern) {
  const corpus = structuredClone(original);
  mutate(corpus);
  await assert.rejects(() => validateCorpus(corpus), pattern);
  console.log(`PASS ${label}`);
}

await rejects("incorrect seed", c => {
  c.seed++;
}, /Invalid corpus seed/);

await rejects("incorrect declared digest", c => {
  c.expected_seeded_sha256 = "0".repeat(64);
}, /Invalid declared seeded digest/);

await rejects("reordered inventory", c => {
  [c.cases[28], c.cases[30]] =
    [c.cases[30], c.cases[28]];
}, /Ordered inventory mismatch/);

await rejects("duplicate case ID", c => {
  c.cases[30].id = c.cases[28].id;
}, /Ordered inventory mismatch/);

await rejects("incorrect duration", c => {
  c.cases[28].years = 3;
}, /Duration mismatch/);

await rejects("incorrect individual hash", c => {
  c.cases[28].raw_sha256 = "0".repeat(64);
}, /Raw hash mismatch/);

await rejects("self-consistent seeded byte substitution", c => {
  const target = c.cases.find(
    x => x.id === "seed-00-original-1y"
  );

  const replacement = c.cases.find(
    x => x.id === "seed-00-reversed-1y"
  );

  assert.notEqual(target.raw_sha256, replacement.raw_sha256);

  target.raw_base64 = replacement.raw_base64;
  target.raw_sha256 = replacement.raw_sha256;
  target.bytes = replacement.bytes;
}, /Seeded byte digest mismatch/);

await rejects("fixed byte substitution", c => {
  const target = c.cases.find(x => x.id === "empty");
  const raw = Buffer.from(" [] ");
  const hash = createHash("sha256").update(raw).digest("hex");
  assert.notEqual(target.raw_sha256, hash);
  target.raw_base64 = raw.toString("base64");
  target.raw_sha256 = hash;
  target.bytes = raw.length;
}, /Full byte digest mismatch/);

await rejects("modified classification", c => {
  c.cases[0].expected = "reject";
  c.cases[0].expected_output = null;
}, /Expected oracle digest mismatch/);

await rejects("modified output", c => {
  c.cases[0].expected_output.unexpected = true;
}, /Expected oracle digest mismatch/);

await rejects("missing output", c => {
  delete c.cases[0].expected_output;
}, /Missing expected output/);

console.log("12 corpus validation tests passed");
