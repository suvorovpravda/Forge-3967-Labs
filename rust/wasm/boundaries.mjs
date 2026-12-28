import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { bind } from "./bridge.mjs";

const binary = readFileSync(new URL(
  "../target/wasm32-unknown-unknown/release/examples/budget_wasm.wasm",
  import.meta.url,
));

const module = await WebAssembly.compile(binary);
const { exports: api } = await WebAssembly.instantiate(module);
const estimate = await bind(binary);

const encode = text => new TextEncoder().encode(text);
const valid = encode("[]");
const capacity = 256 * 1024;

let passed = 0;

function test(name, fn) {
  fn();
  passed++;
  console.log("PASS", name);
}

test("no runtime imports", () => {
  assert.deepEqual(WebAssembly.Module.imports(module), []);
});

test("exact ABI capacity", () => {
  assert.equal(api.budget_capacity(), capacity);
});

test("valid empty input", () => {
  assert.notEqual(estimate(valid, 1), null);
});

test("malformed JSON", () => {
  assert.equal(estimate(encode("["), 1), null);
});

test("invalid UTF-8", () => {
  assert.equal(estimate(Uint8Array.of(0xff), 1), null);
});

test("zero-length input", () => {
  assert.equal(estimate(new Uint8Array(0), 1), null);
});

test("exact byte limit", () => {
  const raw = new Uint8Array(capacity).fill(32);
  raw.set(valid);
  assert.notEqual(estimate(raw, 1), null);
});

test("oversized input", () => {
  assert.equal(estimate(new Uint8Array(capacity + 1), 1), null);
});

test("direct ABI oversized length", () => {
  assert.equal(api.budget_estimate(capacity + 1, 1), 0);
});

test("direct ABI maximum unsigned length", () => {
  assert.equal(api.budget_estimate(0xffffffff, 1), 0);
});

test("invalid durations", () => {
  for (const years of [0, 2, -1, 1.5, NaN, Infinity, true, "1", null]) {
    assert.equal(estimate(valid, years), null);
  }
});

test("invalid input type", () => {
  assert.throws(() => estimate("[]", 1), TypeError);
});

test("recovery after rejection", () => {
  const expected = estimate(valid, 1);
  assert.equal(estimate(encode("{"), 1), null);
  assert.deepEqual(estimate(valid, 1), expected);
});

test("10000 repeated calls", () => {
  const expected = estimate(valid, 1);

  for (let i = 0; i < 10000; i++) {
    assert.deepEqual(estimate(valid, 1), expected);
    assert.equal(estimate(encode("["), 1), null);
  }
});

test("ABI memory stability after warmup", () => {
  const ptr = api.budget_input();
  new Uint8Array(api.memory.buffer, ptr, valid.length).set(valid);

  assert.ok(api.budget_estimate(valid.length, 1) > 0);

  const before = api.memory.buffer.byteLength;

  for (let i = 0; i < 10000; i++) {
    assert.ok(api.budget_estimate(valid.length, 1) > 0);
    assert.equal(api.budget_estimate(capacity + 1, 1), 0);
  }

  const after = api.memory.buffer.byteLength;

  assert.equal(after, before);
  console.log("WASM memory bytes:", before, "->", after);
});

console.log(`${passed} boundary tests passed`);
