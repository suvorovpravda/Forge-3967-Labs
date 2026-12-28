import { validateCorpus } from "./corpus.mjs";

// Node and Chrome run the same cases. Each supplies its own output assertion.
export async function runParity(estimate, vectorText, corpus, assertOutput, log) {
  const vectors = JSON.parse(vectorText, (key, value, context) => {
    // Preserve 1.0 versus 1, even though JS numbers alone cannot.
    if (typeof value === "number" && (key === "minor" || key === "years")) {
      if (typeof context?.source !== "string") {
        throw new Error("JSON source context unsupported");
      }
      if (!Number.isInteger(value) || context.source !== String(value)) {
        return JSON.rawJSON(context.source);
      }
    }
    return value;
  });
  const rawCases = await validateCorpus(corpus);

  function replay(label, cases, count, decode) {
    if (cases.length !== count || new Set(cases.map(c => c.id)).size !== count) {
      throw new Error(`Invalid ${label} inventory`);
    }
    let accepted = 0;
    for (const c of cases) {
      const [raw, years, outcome, expected] = decode(c);
      const actual = estimate(raw, years);
      if ((actual === null ? "reject" : "pass") !== outcome) {
        throw new Error(`Classification mismatch: ${c.id}`);
      }
      assertOutput(actual, expected, c.id);
      if (actual !== null) accepted++;
      log(`${label} ${c.id} ${outcome}`);
    }
    log(`${label} ${count} matched, ${accepted} accepted, ${count - accepted} rejected`);
  }

  const encoder = new TextEncoder();
  replay("decoded", vectors, 24, c => [
    encoder.encode(JSON.stringify(c.input.rows)), c.input.years, c.outcome, c.expected,
  ]);
  replay("raw-v2", rawCases, 188, c => [
    c.raw, c.years, c.expected, c.expected_output,
  ]);
}
