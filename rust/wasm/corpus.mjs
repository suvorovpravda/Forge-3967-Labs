const EXPECTED_SEED = 3967;
const EXPECTED_DIGEST =
  "c07d934c361274c19618c76cc4e5fb1668f110ce6c17de19988e7e12a6803b1d";

const EXPECTED_FULL_DIGEST =
  "8f84a004248d5b6fa3161de5745168c9609c3fbcb93bf826aa0bb97369c3c676";
const EXPECTED_ORACLE_DIGEST =
  "f6af3bbed1a322dd949348c02d186720dd217c9baf56c3757442bb9f64d784c0";

// Ignore object key order while preserving the order of cases and arrays.
export function canonicalJSON(value) {
  return JSON.stringify(value, (_, item) => {
    if (item === null || typeof item !== "object" || Array.isArray(item)) {
      return item;
    }
    return Object.fromEntries(Object.keys(item).sort().map(k => [k, item[k]]));
  });
}

function oracle(cases) {
  return canonicalJSON(cases.map(({ id, years, expected, expected_output }) => ({
    id, years, expected, expected_output,
  })));
}

const FIXED_IDS = [
  "empty", "exact-byte-limit", "over-byte-limit", "duplicate-key",
  "invalid-utf8", "utf8-bom", "malformed-json", "decimal-integer",
  "exponent-integer", "boolean-amount", "string-amount", "null-amount",
  "zero-amount", "extra-field", "missing-field", "unsupported-currency",
  "unsupported-kind", "non-array", "non-object-row", "negative-amount",
  "over-amount-limit", "max-rows-and-amount-1y",
  "max-rows-and-amount-3y", "over-row-limit",
  "currency-and-unknown-1y", "currency-and-unknown-3y",
  "escaped-duplicate-key", "negative-zero",
];

const LABELS = [
  "original", "reversed", "eur-only",
  "chf-only", "unknown-to-zero",
];

const EXPECTED_IDS = [...FIXED_IDS];

for (let bank = 0; bank < 16; bank++) {
  for (const label of LABELS) {
    for (const years of [1, 3]) {
      EXPECTED_IDS.push(
        `seed-${String(bank).padStart(2, "0")}-${label}-${years}y`
      );
    }
  }
}

function require(condition, message) {
  if (!condition) throw new Error(message);
}

async function sha256(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest),
    b => b.toString(16).padStart(2, "0")).join("");
}

export async function validateCorpus(corpus) {
  require(corpus.format === "budget-raw-corpus", "Invalid format");
  require(corpus.version === 2, "Invalid corpus version");
  require(corpus.seed === EXPECTED_SEED, "Invalid corpus seed");
  require(corpus.harness_error === null, "Exporter harness error");
  require(corpus.expected_seeded_sha256 === EXPECTED_DIGEST,
    "Invalid declared seeded digest");

  require(corpus.total === 188, "Invalid corpus total");
  require(Array.isArray(corpus.cases), "Missing corpus cases");
  require(corpus.cases.length === EXPECTED_IDS.length,
    "Invalid inventory size");

  const seededLines = [];
  const fullLines = [];
  const validated = [];

  for (let i = 0; i < EXPECTED_IDS.length; i++) {
    const c = corpus.cases[i];

    require(c.id === EXPECTED_IDS[i],
      `Ordered inventory mismatch at ${i}`);

    const years = c.id.endsWith("-3y") ? 3 : 1;
    require(c.years === years, `Duration mismatch: ${c.id}`);

    const decoded = atob(c.raw_base64);
    require(btoa(decoded) === c.raw_base64,
      `Noncanonical base64: ${c.id}`);

    const raw = Uint8Array.from(decoded, ch => ch.charCodeAt(0));

    require(raw.length === c.bytes, `Byte length mismatch: ${c.id}`);

    const hash = await sha256(raw);
    require(hash === c.raw_sha256, `Raw hash mismatch: ${c.id}`);

    const line = `${c.id}:${hash}\n`;
    fullLines.push(line);
    if (c.id.startsWith("seed-")) seededLines.push(line);

    require(c.expected === "pass" || c.expected === "reject",
      `Invalid classification: ${c.id}`);
    require(Object.hasOwn(c, "expected_output"),
      `Missing expected output: ${c.id}`);
    const output = c.expected_output;
    const isObject = output !== null && typeof output === "object" && !Array.isArray(output);
    require(c.expected === "reject" ? output === null : isObject,
      `Invalid expected output: ${c.id}`);

    validated.push({ ...c, raw });
  }

  require(seededLines.length === 160, "Invalid seeded inventory");

  const encoder = new TextEncoder();
  require(await sha256(encoder.encode(seededLines.join(""))) === EXPECTED_DIGEST,
    "Seeded byte digest mismatch");
  require(await sha256(encoder.encode(fullLines.join(""))) === EXPECTED_FULL_DIGEST,
    "Full byte digest mismatch");
  require(await sha256(encoder.encode(oracle(validated))) === EXPECTED_ORACLE_DIGEST,
    "Expected oracle digest mismatch");

  return validated;
}
