<h1 align="center">OFFICINA · Feuille de route publique</h1>
<p align="center"><strong>DES BRIQUES UTILES. DES PREUVES REPRODUCTIBLES.</strong><br>Useful components. Reproducible evidence.</p>
<p align="center"><code>MIT</code> · <code>Local-first</code> · <code>100 % fictif / synthetic</code> · <code>FR / EN</code></p>
<p align="center"><a href="README.md">README</a> · <a href="https://github.com/suvorovpravda/FORUM">FORUM · vitrine publique</a> · <a href="#programme-en-cours">Missions / Missions</a> · <a href="CONTRIBUTING.md">Contribuer / Contribute</a> · <a href="https://github.com/suvorovpravda/Forge-3967-Labs/issues">Issues</a></p>

> **État courant / Current status / Текущее состояние · 2027-01-01.** [FR / EN / RU](STATUS.md)
> FR : 8 issues ouvertes ; PR #19 brouillon, aucune nouvelle fusion.
> EN: 8 open issues; PR #19 draft, no new merge.
> RU: 8 открытых задач; PR #19 черновик, новых объединений нет.
> Les états datés ci-dessous restent historiques. / Dated entries below remain historical. / Датированные записи ниже исторические.

---

## 🧭 Vue d'ensemble / At a glance

**31 décembre 2026.** OFFICINA est le laboratoire public autonome d'Ardoise & Associés. / OFFICINA is the independent public lab of Ardoise & Associés.

```mermaid
flowchart LR
  A["Socle Rust & Python<br/>✓ vérifié"] --> B["WASM & plateformes<br/>qualification"]
  B --> C["Mesures & preuves<br/>extensions"]
  C --> D["Nouveaux labs<br/>missions ouvertes"]
  classDef done fill:#238636,color:#fff,stroke:#14532d
  classDef next fill:#b91f35,color:#fff,stroke:#24292f
  class A done
  class B next
```

<a id="programme-en-cours"></a>

## 🚀 Programme en cours / Open programme

| Priorité | Mission / Mission | Statut / Status |
| :---: | :--- | :--- |
| P1 | [#7 · Reproduire / Reproduce](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7) | Windows/macOS : résultats indépendants attendus |
| P1 | [#3 · Interface mobile accessible](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3) | Ouvert / Open |
| P1 | [#11 · WASM offline](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11) | [#19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19) draft, à corriger |
| P2 | [#14 · Mesure / Measurement](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14), [#15 · Preuves / Evidence](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15) | Premières tranches intégrées / First slices merged |
| P2 | [#20 · Dépendances & licences](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20) | Proposé / Proposed |
| P3 | [#21 · Intégrité de fichiers](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21) | Proposé / Proposed |

**Commencer / Start here :** choisir une mission, commenter le ticket, développer hors ligne avec données fictives, fournir les résultats et les limites. / Choose a mission, coordinate in its issue, work offline with synthetic data, provide results and limitations. [Programme #22](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22).

> **État mesuré / Verified status:** eight open issues including coordination, one draft PR #19; 212 independent WASM checks and 15 ABI boundaries reported, browser reproduction and Rustup error handling still pending. No unreviewed merge.

## 📚 Détails et preuves / Detailed evidence

<details>
<summary><strong>Déplier la feuille de route complète / Expand detailed historical roadmap</strong></summary>

<h1 align="center">Feuille de route publique / Public roadmap</h1>

<p align="center"><strong>OFFICINA · Ardoise &amp; Associés</strong> · laboratoire public, local et hors ligne, sur données fictives<br>Public, local-first, offline laboratory using synthetic data</p>

<p align="center">
  <a href="#légende">Légende</a> ·
  <a href="#phases-et-priorités">Phases</a> ·
  <a href="#état-mesuré-et-preuves">État mesuré</a> ·
  <a href="#programme-actuel">Programme</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="README.md">README</a> ·
  <a href="CONTRIBUTING.md">Guide</a>
</p>

---

<a id="légende"></a>

## 🔖 Légende des statuts / Status legend

Ardoise Forge Labs est le pôle public de contribution d’Ardoise & Associés. Les missions de cette feuille de route concernent uniquement le laboratoire autonome sur données fictives ; les systèmes internes et la recherche privée sont distincts. / Ardoise Forge Labs is the public contribution area of Ardoise & Associés. This roadmap covers only the standalone synthetic-data laboratory; internal systems and private research are separate.

| Statut / Status | Sens / Meaning |
|---|---|
| ✅ **Fait / Done** | Intégré et vérifié, avec la preuve citée (ticket, PR ou guide). / Merged and verified, with the cited evidence. |
| 🧪 **Candidat / Candidate** | Travail proposé dans une PR non fusionnée ; rien n'est acquis avant revue indépendante. / Work proposed in an unmerged PR; nothing is settled before independent review. |
| ❔ **Non vérifié / Unverified** | Pas encore reproduit ou qualifié ; ne pas le présenter comme acquis. / Not yet reproduced or qualified; do not present it as established. |
| 📝 **Proposé / Proposed** | Tâche décrite, pas encore commencée ni implémentée. / Task described, not started or implemented. |

<a id="phases-et-priorités"></a>

## 🗺️ Phases et priorités / Phases and priorities

```mermaid
flowchart LR
  P1["Phase 1 · Socle<br/>Foundation<br/>✅ fait / done"] --> P2["Phase 2 · Qualification<br/>WASM, Windows, macOS<br/>🧪 candidat, ❔ non vérifié"]
  P2 --> P3["Phase 3 · Mesure et preuves<br/>Measurement and evidence<br/>✅ premières tranches<br/>suite ouverte"]
  P3 --> P4["Phase 4 · Nouveaux laboratoires<br/>New labs #20, #21<br/>📝 proposés"]
```

| Phase | Priorité | Contenu / Content | Statut / Status |
|---|---|---|---|
| 1. Socle / Foundation | Terminée | Exemple de budget fictif, contrat JSON, vecteurs partagés, moteur Rust natif, conformité CLI, guide bilingue. / Synthetic budget example, JSON contract, shared vectors, native Rust engine, CLI conformance, bilingual guide. | ✅ Fait / Done |
| 2. Qualification | 1 | Parité WASM hors ligne ([#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11)), reproduction Windows et macOS ([#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7)), maquette mobile accessible ([#3](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3)). | 🧪 Candidat pour WASM (PR #19) ; ❔ non vérifié pour Windows et macOS ; 📝 proposé pour #3 |
| 3. Mesure et preuves | 2 | Banc de mesure ([#14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14)), preuves documentaires fictives ([#15](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15)), inventaire des dépendances et licences ([#20](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20)). | ✅ Premières tranches de #14 et #15 ; suites ouvertes ; 📝 #20 proposé |
| 4. Nouveaux laboratoires | 3 | Intégrité de lots de fichiers fictifs ([#21](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21)). | 📝 Proposé / Proposed |

<a id="état-mesuré-et-preuves"></a>

## ✅ État mesuré et preuves / Measured status and evidence

Les formulations historiques ci-dessous sont conservées telles quelles. / The historical wording below is preserved as is.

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

### Lecture des statuts / Status reading

**Point au 31 décembre 2026 / Status as of 31 December 2026.** Huit issues ouvertes, dont le programme de coordination #22, et une PR en brouillon (#19). Le candidat WASM n'est pas fusionné : correction du traitement d'échec [rustup](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19#issuecomment-8180895360) et reproduction navigateur indépendante attendues. / Eight open issues, including coordination programme #22, and one draft PR (#19). The WASM candidate is not merged: Rustup failure handling and independent browser reproduction are pending.

| Élément / Item | Statut / Status | Preuve / Evidence |
|---|---|---|
| Socle Python, contrat JSON, vecteurs, guide bilingue | ✅ Fait | #6, #2, #5, [PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16) |
| Moteur Rust natif | ✅ Fait sous macOS (contributeur) et Linux (indépendant) ; ❔ Windows | [`rust/README.md`](rust/README.md), [PR #10](https://github.com/suvorovpravda/Forge-3967-Labs/pull/10) |
| Conformité CLI v1 et v2 | ✅ Fait sous Linux | [PR #12](https://github.com/suvorovpravda/Forge-3967-Labs/pull/12), [PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13) |
| Parité WASM | 🧪 Candidat : [PR #19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19) en brouillon, non fusionnée | [#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11) |
| Reproduction Windows et macOS indépendante | ❔ Non vérifié | [#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7) |
| Maquette mobile accessible | 📝 Proposé | [#3](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3) |
| Banc de mesure | ✅ Première tranche Python CLI ([PR #18](https://github.com/suvorovpravda/Forge-3967-Labs/pull/18)) ; suite ouverte | [`bench/README.md`](bench/README.md), [#14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14) |
| Preuves documentaires fictives | ✅ Première tranche ([PR #17](https://github.com/suvorovpravda/Forge-3967-Labs/pull/17)) ; qualification complémentaire séparée | [`labs/document-evidence/README.md`](labs/document-evidence/README.md), [#15](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15) |
| Inventaire des dépendances et licences | 📝 Proposé | [#20](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20) |
| Intégrité de lots de fichiers fictifs | 📝 Proposé | [#21](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21) |

<details>
<summary><strong>Chiffres publics de référence / Public reference figures</strong></summary>

| Mesure / Measure | Valeur / Value | Source |
|---|---|---|
| Tests Rust natifs / Native Rust tests | 28, dont 24 vecteurs partagés / including 24 shared vectors | [PR #10](https://github.com/suvorovpravda/Forge-3967-Labs/pull/10), [`rust/README.md`](rust/README.md) |
| Contrôles de parité CLI / CLI parity controls | 28 | [PR #10](https://github.com/suvorovpravda/Forge-3967-Labs/pull/10) |
| Tests Python | 21 | [PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13), [PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16) |
| Corpus brut v1 / Raw corpus v1 | 26 cas, 11 mutations / 26 cases, 11 mutations | [PR #12](https://github.com/suvorovpravda/Forge-3967-Labs/pull/12) |
| Corpus brut v2 / Raw corpus v2 | 188 cas (169 acceptés, 19 rejetés), graine 3967, 16 groupes, cinq variantes, deux durées / 188 cases (169 accepted, 19 rejected), seed 3967, 16 row banks, five variants, two durations | [README](README.md#laboratoires) |
| Empreinte de la banque v2 / v2 bank digest | `c07d934c361274c19618c76cc4e5fb1668f110ce6c17de19988e7e12a6803b1d` | [README](README.md#laboratoires) |
| Versions qualifiées / Qualified versions | Python 3.12.16 et 3.13.5 ; Git 2.56.1/SHA-256 | [PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13), [PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16) |
| Preuves documentaires / Document evidence | 12 documents fictifs, 23 tests / 12 invented documents, 23 tests | [`labs/document-evidence/README.md`](labs/document-evidence/README.md) |
| Banc de mesure / Timing harness | 3 charges fixes / 3 fixed workloads | [`bench/README.md`](bench/README.md) |

</details>

<details>
<summary><strong>Commandes de vérification / Verification commands</strong></summary>

Depuis la racine du dépôt, hors ligne, bibliothèque standard Python uniquement. / From the repository root, offline, Python standard library only.

```sh
python3 -m unittest discover -s tests -v
python3 budget_lab.py examples/synthetic.json --years 1
python3 budget_lab.py examples/synthetic.json --years 3
python3 tests/test_cli_conformance.py
python3 tests/test_cli_conformance.py --corpus-version 2
python3 tests/test_cli_conformance.py --corpus-version 2 --export-corpus > conformance-corpus.json
# After building the pinned native executable locally as documented in rust/README.md:
python3 tests/test_cli_conformance.py --corpus-version 2 --rust-cli rust/target/release/budget-lab
python3 -B bench/cli_timing.py --samples 5 --timeout 1
```

Résultats attendus des exemples de budget : voir le tableau du [guide de contribution](CONTRIBUTING.md). La réussite des tests Python ne démontre pas à elle seule la parité Rust, WASM ou multiplateforme. / Expected budget example results: see the table in the contribution guide. Passing Python tests alone does not prove Rust, WASM or cross-platform parity.

</details>

<a id="programme-actuel"></a>

## 📋 Programme actuel / Current contribution programme

La revue [#19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19#issuecomment-8163371313) confirme une contre-recette Node/WASM indépendante sur 212 cas et 15 limites ABI. Le navigateur réel indépendant et le correctif de harnais restent à qualifier ; aucune fusion. / Review #19 confirms independent Node/WASM replay of 212 cases and 15 ABI boundaries. Independent real-browser review and the harness correction remain pending; no merge.

- [#22 seven coordinated missions / sept missions coordonnées](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22): start with independent reproduction, accessible UI and offline WASM qualification; next, performance and document-evidence review.
- [ ] [#20 local dependency and licence inventory](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20), proposed documentation/security sandbox with fictional fixtures, no automatic downloads.
- [ ] [#21 synthetic file-bundle integrity](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21), proposed independent educational lab, no real backups or authenticity claims.

Le tableau détaillé des sept missions (besoin, livrable, recette, risque de doublon) est dans le [README](README.md#missions-ouvertes). / The detailed table of the seven missions is in the README.

Each contribution needs a focused branch, reproducible observed results, negative tests and independent review. No other repository access, automatic merging or deployment.

No deadlines or production promises are implied. All data in this public lab are synthetic.

<a id="faq"></a>

## ❓ FAQ

<details>
<summary><strong>Comment choisir une mission ? / How do I choose a mission?</strong></summary>

Consultez le programme [#22](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22) et le [tableau des missions](README.md#missions-ouvertes). Débutants : #7 ou #20. Commentez le ticket avant de commencer. / See programme #22 and the mission table. Beginners: #7 or #20. Comment on the issue before starting.

</details>

<details>
<summary><strong>Puis-je contribuer sans coder ? / Can I contribute without coding?</strong></summary>

Oui : un rapport de reproduction (#7), une relecture de documentation, une traduction ou une contre-recette indépendante sont utiles. / Yes: a reproduction report (#7), a documentation review, a translation or an independent counter-review are useful.

</details>

<details>
<summary><strong>Quelles données puis-je utiliser ? / What data may I use?</strong></summary>

Uniquement des données fictives ou générées. Ne publiez pas de vraies factures, de noms, de clés, de détails de réseaux privés ni de fichiers d'un employeur ou d'un client. Les captures ne doivent contenir ni nom d'utilisateur, ni chemin personnel, ni secret. / Only synthetic or generated data. Do not publish real invoices, names, keys, private network details or files from an employer or client. Screenshots must not contain usernames, personal paths or secrets.

</details>

<details>
<summary><strong>Comment se passe la revue ? / How does review work?</strong></summary>

Une revue indépendante vérifie le contrat, les tests négatifs, la sécurité des entrées, l'accès réseau, les dépendances et licences, et la reproductibilité. Les écarts se corrigent sur la même PR. Aucune fusion automatique : la décision revient au mainteneur. / An independent review checks the contract, negative tests, input safety, network access, dependencies and licences, and reproducibility. Gaps are fixed on the same PR. No automatic merge: the maintainer decides.

</details>

<details>
<summary><strong>La contribution est-elle rémunérée ? / Is contribution paid?</strong></summary>

Non. Aucun travail rémunéré, droit d'accès, lien d'affiliation ni fusion n'est promis. / No. No paid work, access rights, affiliation or merge is promised.

</details>

<details>
<summary><strong>Comment signaler un problème de sécurité ? / How do I report a security concern?</strong></summary>

Un problème impliquant des informations privées ou sensibles se signale par le contact du site officiel, sans le publier dans un ticket public. Voir le [guide de contribution](CONTRIBUTING.md). / A concern involving private or sensitive information is reported through the official website contact route, not in a public issue. See the contribution guide.

</details>

<details>
<summary><strong>Sous quelle licence ? / Under which licence?</strong></summary>

Le code original de ce dépôt public est sous licence [MIT](LICENSE). Conservez les mentions de droits d'auteur et d'attribution des dépendances compatibles. / Original code in this public repository is under the MIT licence. Retain copyright and attribution notices of compatible dependencies.

</details>

## OFFICINA — identité du laboratoire public / Public laboratory identity

**OFFICINA** est le nom de présentation du laboratoire public d'Ardoise & Associés, historiquement Ardoise Forge Labs. Le dépôt et ses URL, les licences, les références historiques, les interfaces et les preuves de contribution restent inchangés. Aucun droit de marque n'est revendiqué. / OFFICINA is the presentation name of the public laboratory; repository URLs, licenses, historical references, interfaces and contribution evidence remain unchanged.

**État / Status — 31/12/2026 :** huit issues ouvertes, [PR #19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19) en brouillon, corrections et revue indépendante attendues. Pas de nouveau résultat annoncé depuis le dernier contrôle. / Eight open issues; PR #19 remains a draft pending corrections and independent review. No new result since the latest check.


</details>
