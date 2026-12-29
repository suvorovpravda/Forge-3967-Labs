# FORGE 3967 LABS

**Construire. Moderniser. Pérenniser.**
**Build. Modernize. Sustain.**

Un espace de collaboration ouvert consacré aux outils numériques locaux, sobres et vérifiables. Nous explorons des composants indépendants pour simplifier la vie des particuliers et des petites structures : interfaces accessibles, assistants locaux et logiciel de confiance.

An open collaboration space for small, verifiable, local-first software components. The focus is accessibility, predictable computation, and practical tooling for everyday work.

> **Sandbox only.** The initial example uses invented data. It is not a deployed product, a customer quote, or a financial service. This project has its own independent source history.

## Why contribute? / Pourquoi contribuer ?

| Area / Domaine | Help wanted / Nous recherchons |
|---|---|
| Rust & WebAssembly | The native Rust port is complete; help qualify the offline WASM binding and cross-platform reproduction. |
| Elyx & UI | Accessible design-system components, a mobile-friendly budget preview and keyboard navigation. |
| Quality & security | Edge cases, strict input validation, reproducible regression tests, dependency review. |
| Docs & localization | Clear examples and documentation in French and English. |

**Contribution programme / Programme de contributions:** [choose your mission / choisir sa mission (#22)](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22). Seven open workstreams, ordered by priority; coordinate before overlapping work.

**Open work / Missions ouvertes** (choose a topic and coordinate in its issue):

- [#3 accessible mobile preview](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3).
- [#7 cross-platform reproduction](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7), [#11 offline WASM and independent parity](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11).
- [#14 reproducible offline performance](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14), [#15 synthetic document evidence validator](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15).
- [#20 offline dependency and licence inventory](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20), [#21 synthetic file-bundle integrity](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21). Both are proposed independent educational labs; neither is implemented yet.

Completed: #1 native Rust, #2 shared vectors, #4 validation and edge cases, #5 [bilingual contributor onboarding](CONTRIBUTING.md) ([PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16)), #6 JSON contract. Please coordinate in the open issue before starting overlapping work. / Missions terminées : moteur Rust natif, vecteurs, cas limites, guide contributeur bilingue et contrat JSON ; voir les tickets ouverts.

**Start here:** [open issues](https://github.com/suvorovpravda/Forge-3967-Labs/issues) · [contribution guide](CONTRIBUTING.md) · [roadmap](ROADMAP.md) · [Ardoise & Associés](https://ardoise-associes.ch)

No proprietary systems, user documents, production access, credentials or real customer data are required to contribute.

## First lab: deterministic budget buckets

A small Python 3 standard-library-only model groups invented one-time and monthly costs by currency, lets unknown costs remain unknown, and calculates estimates for 1 or 3 years. Amounts are integer minor units; EUR and CHF are never added to one another. The design is deliberately independent of actual supplier or service pricing.

```sh
python3 -m unittest discover -s tests -v
python3 budget_lab.py examples/synthetic.json --years 3
```

Shared synthetic vectors for Python, Rust, and WASM live in `tests/fixtures/budget_vectors.json` and are replayed by `tests/test_budget_vectors.py` (schema coordination is tracked in [issue #6](https://github.com/suvorovpravda/Forge-3967-Labs/issues/6)).

See the [JSON contract / contrat JSON](schemas/README.md) for the input and output schemas, parsing rules and synthetic examples.

An independent native Rust implementation and CLI are in [`rust/README.md`](rust/README.md) (qualified on macOS by the contributor and independently on Linux at [PR #10](https://github.com/suvorovpravda/Forge-3967-Labs/pull/10): 28 native tests including 24 shared vectors; 28 separate CLI parity controls; Windows reproduction [#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7) and WASM [#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11) remain pending).

The code above is a public educational prototype, not a promise of professional readiness. Contributions should preserve the contract, provide tests, document limits and avoid assuming network access.

### Offline CLI timing / Mesure CLI hors ligne

The [bounded Python CLI timing harness](bench/README.md) runs three fixed synthetic workloads with an independent correctness check on every process. It summarizes actual wall-clock timings of successful samples and reports failures separately, rather than promising a speed target. No library, Rust or RSS measurements are included in this first tranche.

Le [banc de mesure CLI Python borné](bench/README.md) exécute trois charges fictives fixes, avec un contrôle indépendant du résultat de chaque processus. Il résume les durées observées des échantillons réussis et rapporte séparément les échecs, sans objectif de vitesse garanti. Cette première tranche ne mesure ni les appels de bibliothèque, ni Rust, ni la mémoire RSS.

### Raw CLI conformance / Conformité CLI sur octets bruts

```sh
python3 tests/test_cli_conformance.py
```

This optional offline standard-library runner complements the 24 decoded shared vectors. Version 1 generates synthetic raw bytes (including exact size limits and invalid JSON/UTF-8), invokes the Python CLI in temporary directories with timeouts, and prints a JSON report with case IDs, expected/observed classification, canonical success values, counts and failure IDs. The runner checks the fixed version 1 case inventory before execution; a missing, duplicate or reordered case ID produces a machine-readable `harness_error` with no cases executed. Exit status is 0 when every case matches, 1 on a case mismatch or harness error. The same cases run during unittest discovery. Expected outcomes are fixed independently of the reference; they are not generated by it. Version 1 remains the default.

Ce contrôle facultatif hors ligne, sans dépendance externe, complète les 24 vecteurs décodés. La version 1 génère des octets fictifs (dont les limites de taille et les erreurs JSON/UTF-8), appelle la CLI Python dans des dossiers temporaires avec un délai maximal et produit un rapport JSON : identifiants, résultats attendus/observés, valeurs de succès canoniques, compteurs et identifiants en échec. Le contrôle vérifie l’inventaire fixe de la version 1 avant exécution ; un identifiant manquant, dupliqué ou réordonné produit une erreur `harness_error` exploitable par machine, sans exécuter de cas. Le code de sortie vaut 0 si tous les cas concordent, 1 en cas d’écart ou d’erreur du contrôle. La découverte unittest exécute les mêmes cas. Les attentes sont fixées indépendamment de la référence, sans en calculer les résultats. La version 1 reste la valeur par défaut.

Version 2 adds escaped duplicate keys, integer negative zero and a seeded bank (seed 3967, 16 row banks, five variants, two durations). Expected outputs use independent per-line monthly sums; the Python tests also check row order, isolated currencies, known/unknown counts, sum bounds and duration consistency. This gives 188 cases, including all 26 version 1 cases unchanged. The seeded bytes were qualified on Python 3.12.16; version 2 pins SHA-256 of the ordered seeded `id:raw_sha256` lines (each ending with LF) to `c07d934c361274c19618c76cc4e5fb1668f110ce6c17de19988e7e12a6803b1d`. A changed seeded bank is an explicit harness error before execution or export.

La version 2 ajoute les clés dupliquées échappées, le zéro entier négatif et une banque déterministe (graine 3967, 16 groupes, cinq variantes, deux durées). Les résultats attendus utilisent des sommes mensuelles par ligne indépendantes ; les tests Python vérifient aussi l'ordre, la séparation des devises, les montants inconnus, les bornes et les durées. Les 188 cas incluent les 26 cas inchangés de la version 1. Les octets de la banque ont été qualifiés avec Python 3.12.16 ; la version 2 fixe l'empreinte SHA-256 des lignes ordonnées `id:raw_sha256` (chacune terminée par LF) à `c07d934c361274c19618c76cc4e5fb1668f110ce6c17de19988e7e12a6803b1d`. Une banque modifiée produit une erreur du contrôle avant exécution ou export.

```sh
python3 tests/test_cli_conformance.py --corpus-version 2
python3 tests/test_cli_conformance.py --corpus-version 2 --export-corpus > conformance-corpus.json
# After building the pinned native executable locally as documented in rust/README.md:
python3 tests/test_cli_conformance.py --corpus-version 2 --rust-cli rust/target/release/budget-lab
```

Export is a neutral JSON fixture contract, not a test report: the ordered case IDs, exact bytes as base64, raw SHA-256, duration, expected classification and expected success value can be consumed by another adapter. A version 2 execution report identifies the actual adapter and includes each raw SHA-256, expected/observed result, counts and failures. Version 2 reports and exports include the expected seeded digest. The native adapter accepts an explicit trusted, prebuilt binary (use `budget-lab.exe` on Windows); the runner neither builds nor downloads it. A missing executable is a harness error, and no skipped case counts as passed. Test the native binary explicitly before claiming native parity; neither exporting the corpus nor testing Python establishes Rust or WASM parity. The WASM adapter belongs to issue #11.

L'export JSON est un contrat neutre de cas, pas un rapport d'exécution : les identifiants ordonnés, octets exacts en base64, empreintes SHA-256, durée, classification et valeur de succès attendues peuvent être consommés par un autre adaptateur. Le rapport d'exécution de version 2 identifie l'adaptateur exécuté et inclut les empreintes, résultats attendus/observés, compteurs et échecs. Les rapports et exports de version 2 incluent l'empreinte attendue de la banque. L'adaptateur natif reçoit un exécutable explicite, fiable et déjà compilé (`budget-lab.exe` sous Windows) ; le contrôle ne le compile ni ne le télécharge. Un exécutable absent produit une erreur du contrôle, et aucun cas omis n'est compté comme réussi. Exécuter le binaire natif avant d'affirmer la parité ; l'export et les tests Python ne démontrent ni parité Rust ni WASM. L'adaptateur WASM relève de l'issue #11.

Independent Linux qualification on merged [PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13): 21 Python tests, 28 native Rust tests, 188/188 corpus cases on both actual engines (169 accepted, 19 rejected), plus an independent raw-byte oracle/direct native run. V1 report unchanged, exports identical on Python 3.12.16 and 3.13.5. WASM and Windows reproduction remain pending. / Qualification Linux indépendante : mêmes résultats après fusion, sans prétendre à une parité WASM ou Windows.

## Synthetic document evidence / Preuves documentaires fictives

A separate first-slice [document-evidence toy lab](labs/document-evidence/README.md) uses 12 invented documents, a bounded JSON contract and deterministic extraction/verification. It requires complete line evidence and mandatory human review, with no OCR, LLM, real records or external calls. The budget lab is unchanged. / Un laboratoire indépendant sur des documents fictifs, sans OCR, modèle ni données réelles ; revue humaine obligatoire.

## Comment participer / How to help

1. Choose an issue marked `good first issue` or `help wanted`, or propose an independent improvement.
2. Fork this repository. Create a focused branch.
3. Run the tests locally and open a pull request with expected and observed results.
4. Review together before merging. Never attach private data, credentials, or unaudited third-party assets.

All original code in this repository is licensed under [MIT](LICENSE). Contributions are welcome in French and English.
