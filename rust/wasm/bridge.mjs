// Supply local module bytes. No runtime imports or file access required.
export async function bind(bytes) {
  const module = await WebAssembly.compile(bytes);
  if (WebAssembly.Module.imports(module).length) throw new Error("unexpected WASM imports");
  const { exports: api } = await WebAssembly.instantiate(module);
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const capacity = api.budget_capacity();
  const input = api.budget_input();

  return function estimate(raw, years) {
    if (!(raw instanceof Uint8Array)) throw new TypeError("expected Uint8Array");
    // Never coerce booleans or strings into valid i32 durations. Signal
    // oversize without copying or wrapping the byte length at the ABI.
    const duration = years === 1 || years === 3 ? years : 0;
    const length = Math.min(raw.length, capacity + 1);
    if (length <= capacity) new Uint8Array(api.memory.buffer, input, length).set(raw);
    const size = api.budget_estimate(length, duration);
    if (!size) return null;
    // Rust allocations can grow memory and detach earlier views.
    const ptr = api.budget_output();
    return JSON.parse(decoder.decode(new Uint8Array(api.memory.buffer, ptr, size)));
  };
}
