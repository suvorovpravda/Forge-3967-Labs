# Public roadmap / Feuille de route

- [x] Independent synthetic budget example, local Python unit tests, MIT license, contributor guide.
- [x] Public JSON schema and strict parser contract ([#6](https://github.com/suvorovpravda/Forge-3967-Labs/issues/6)).
- [x] Shared synthetic test vectors (`tests/fixtures/budget_vectors.json`) and Python runner ([#2](https://github.com/suvorovpravda/Forge-3967-Labs/issues/2)).
- [x] Rust implementation using the same synthetic test vectors and bounded integer arithmetic ([`rust/README.md`](rust/README.md), [#1](https://github.com/suvorovpravda/Forge-3967-Labs/issues/1)): contributor macOS and independent Linux qualification completed; Windows reproduction ([#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7)) pending.
- [ ] Independent qualification of the [offline WASM binding](rust/wasm/README.md). Node and Chrome on macOS matched 24 decoded and 188 raw cases. Independent Linux replay covers the earlier draft at `2b971f2` ([#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11)).
- [ ] Optional standalone accessible mobile interface: Elyx tokens, keyboard navigation, explicit currency labels.
- [x] Version 1 raw Python CLI conformance bank: 26 synthetic byte cases, deterministic JSON reporting, independently checked with 11 mutations ([PR #12](https://github.com/suvorovpravda/Forge-3967-Labs/pull/12)).
- [x] Seeded independent oracle and reusable CLI adapter/report contract ([PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13), [#4](https://github.com/suvorovpravda/Forge-3967-Labs/issues/4) closed): 188 cases qualified independently on Python and real pinned native Rust/Linux; WASM and Windows remain separate qualification gates.
- [x] French/English contributor onboarding and reproducible Python setup ([#5](https://github.com/suvorovpravda/Forge-3967-Labs/issues/5), [PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16)): actual clone verified with Git 2.56.1/SHA-256; 21 Python tests, 26/26 and 188/188 raw corpus cases and two documented examples verified independently. Accessibility remains separate ([#3](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3)).
- [ ] Offline reproducible performance and resource-limit measurements ([#14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14)); no performance target promised.
- [ ] Independent toy lab for local synthetic document evidence and abstention ([#15](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15)); no real OCR or LLM performance claims. First slice: [bounded evidence lab](labs/document-evidence/README.md), invented fixtures and negative verification tests; further qualification remains separate.
- [ ] Independent Windows and macOS reproduction; Linux verified ([#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7)).

Initial [Python CLI timing harness](bench/README.md) for #14 covers three fixed workloads; library, Rust, RSS and independent review remain separate.

No deadlines or production promises are implied. All data in this public lab are synthetic.
