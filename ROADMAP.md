# Public roadmap / Feuille de route

- [x] Independent synthetic budget example, local Python unit tests, MIT license, contributor guide.
- [x] Public JSON schema and strict parser contract ([#6](https://github.com/suvorovpravda/Forge-3967-Labs/issues/6)).
- [x] Shared synthetic test vectors (`tests/fixtures/budget_vectors.json`) and Python runner ([#2](https://github.com/suvorovpravda/Forge-3967-Labs/issues/2)).
- [x] Rust implementation using the same synthetic test vectors and bounded integer arithmetic ([`rust/README.md`](rust/README.md), [#1](https://github.com/suvorovpravda/Forge-3967-Labs/issues/1)): contributor macOS and independent Linux qualification completed; Windows reproduction ([#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7)) pending.
- [ ] WASM binding parity with the public reference; no network and deterministic outputs ([#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11)).
- [ ] Optional standalone accessible mobile interface: Elyx tokens, keyboard navigation, explicit currency labels.
- [x] Version 1 raw Python CLI conformance bank: 26 synthetic byte cases, deterministic JSON reporting, independently checked with 11 mutations ([PR #12](https://github.com/suvorovpravda/Forge-3967-Labs/pull/12)).
- [x] Seeded independent oracle and reusable CLI adapter/report contract ([PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13), [#4](https://github.com/suvorovpravda/Forge-3967-Labs/issues/4) closed): 188 cases qualified independently on Python and real pinned native Rust/Linux; WASM and Windows remain separate qualification gates.
- [x] French/English contributor onboarding and reproducible Python setup ([#5](https://github.com/suvorovpravda/Forge-3967-Labs/issues/5), [PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16)): actual clone verified with Git 2.56.1/SHA-256; 21 Python tests, 26/26 and 188/188 raw corpus cases and two documented examples verified independently. Accessibility remains separate ([#3](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3)).
- [ ] Offline reproducible performance and resource-limit measurements ([#14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14)); no performance target promised.
- [ ] Independent toy lab for local synthetic document evidence and abstention ([#15](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15)); no real OCR or LLM performance claims. First slice: [bounded evidence lab](labs/document-evidence/README.md), invented fixtures and negative verification tests; further qualification remains separate.
- [ ] Independent Windows and macOS reproduction; Linux verified ([#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7)).

Initial [Python CLI timing harness](bench/README.md) for #14 covers three fixed workloads; library, Rust, RSS and independent review remain separate.

## Current contribution programme / Programme actuel

- [#22 seven coordinated missions / sept missions coordonnées](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22): start with independent reproduction, accessible UI and offline WASM qualification; next, performance and document-evidence review.
- [ ] [#20 local dependency and licence inventory](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20), proposed documentation/security sandbox with fictional fixtures, no automatic downloads.
- [ ] [#21 synthetic file-bundle integrity](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21), proposed independent educational lab, no real backups or authenticity claims.

Each contribution needs a focused branch, reproducible observed results, negative tests and independent review. No other repository access, automatic merging or deployment.

No deadlines or production promises are implied. All data in this public lab are synthetic.
