import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { bind } from "./bridge.mjs";
import { runParity } from "./replay.mjs";

const binary = readFileSync(new URL(
  "../target/wasm32-unknown-unknown/release/examples/budget_wasm.wasm", import.meta.url,
));
const vectors = readFileSync(new URL("../../tests/fixtures/budget_vectors.json", import.meta.url), "utf8");
const corpus = JSON.parse(readFileSync(0, "utf8"));
await runParity(await bind(binary), vectors, corpus, assert.deepEqual, console.log);
