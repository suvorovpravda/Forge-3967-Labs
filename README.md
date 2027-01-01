
<p align="center"><strong>FR · EN · RU</strong> — <a href="LANGUAGES.md#fr">Français</a> · <a href="LANGUAGES.md#en">English</a> · <a href="LANGUAGES.md#ru">Русский</a></p>

> **État courant / Current status / Текущее состояние.** [FR / EN / RU](STATUS.md)
> Source unique actualisée / Single current source / Единый актуальный источник.
> Les états datés ci-dessous restent historiques. / Dated entries below remain historical. / Датированные записи ниже исторические.

**[Organisation générale du groupe · Functional organization · Организация группы](https://github.com/suvorovpravda/FORUM/blob/main/ORGANISATION.md)**

**FR :** laboratoire public, autonome et hors ligne. **EN:** independent public offline laboratory. **RU:** независимая публичная автономная лаборатория.

<h1 align="center">OFFICINA · Ardoise &amp; Associés</h1>

<p align="center"><strong>Construire. Moderniser. Pérenniser.</strong><br><strong>Build. Modernize. Sustain.</strong></p>

<p align="center">
  <code>🧪 Laboratoire public</code> · <code>📴 Local et hors ligne</code> · <code>🧾 Données 100 % fictives</code> · <code>🇫🇷 🇬🇧 🇷🇺 FR / EN / RU</code> · <code>⚖️ Licence MIT</code>
</p>

<p align="center">
  <a href="#pourquoi-contribuer">Pourquoi contribuer</a> ·
  <a href="#missions-ouvertes">Missions</a> ·
  <a href="#premiers-pas">Premiers pas</a> ·
  <a href="#laboratoires">Laboratoires</a> ·
  <a href="#revue-et-règles">Revue</a> ·
  <a href="https://github.com/suvorovpravda/FORUM">FORUM · vitrine publique</a> ·
  <a href="ROADMAP.md">Feuille de route</a> ·
  <a href="CONTRIBUTING.md">Guide</a>
</p>

---

## 👋 Bienvenue / Welcome

**FR.** OFFICINA est un laboratoire public de logiciels **locaux, sobres et vérifiables**. On y construit de petits composants indépendants : calculs prévisibles, interfaces accessibles, contrôles reproductibles et documentation claire. Tout fonctionne sur votre machine, avec des données entièrement fictives, sans compte ni service externe.

**EN.** OFFICINA is a public laboratory for **local-first, lean and verifiable software**. We build small independent components: predictable computation, accessible interfaces, reproducible checks and clear documentation. Everything runs on your own machine, with entirely invented data, no account and no external service.

> [!NOTE]
> **Laboratoire uniquement / Sandbox only.** Les exemples utilisent des données inventées. Ce n'est ni un produit déployé, ni un devis, ni un service financier. Ce dépôt a son propre historique de sources indépendant. / The examples use invented data. This is not a deployed product, a customer quote, or a financial service. This project has its own independent source history.

## Organisation / Organization

**FR.** Ardoise & Associés est le cabinet. Le site et les interfaces du cabinet sont distincts du laboratoire public. **OFFICINA** est l’espace public et indépendant de contribution : des briques autonomes, des données fictives, des missions limitées et des critères vérifiables. Les systèmes internes, postes de travail, agents, données et travaux de recherche privés ne font pas partie du dépôt public. Les deux périmètres restent séparés.

**EN.** Ardoise & Associés is the firm. Its public website and interfaces are distinct from the public laboratory. **OFFICINA** is the independent public contribution space: standalone components, synthetic data, bounded missions and verifiable criteria. Internal systems, workstations, agents, data and private research are outside this public repository. The two scopes remain separate.

```mermaid
flowchart TB
  A["Ardoise & Associés · cabinet / firm"]
  A --> S["Site du groupe / firm website"]
  A --> L["OFFICINA · contributions publiques / public"]
  A --> P["Systèmes et R&D internes / internal systems & R&D"]
```

**FR.** Le nom public est désormais OFFICINA ; l’adresse historique du dépôt reste inchangée pour préserver les liens, forks et contributions. / **EN.** The public name is now OFFICINA; the historical repository address remains unchanged to preserve links, forks and contributions.

## 🧭 Sommaire / Contents

- [Pourquoi contribuer / Why contribute](#pourquoi-contribuer)
- [Disciplines et parcours / Disciplines and path](#disciplines-et-parcours)
- [Missions ouvertes / Open missions](#missions-ouvertes)
- [Premiers pas / First steps](#premiers-pas)
- [Laboratoires / Labs](#laboratoires)
- [Revue et règles / Review and rules](#revue-et-règles)
- [Licence / License](#licence)

<a id="pourquoi-contribuer"></a>

## 💡 Pourquoi contribuer / Why contribute

| | FR | EN |
|---|---|---|
| 🎯 | **Un besoin concret.** Chaque mission a un périmètre, un livrable et des critères de recette écrits dans son ticket. | **A concrete need.** Each mission has a scope, a deliverable and acceptance criteria written in its issue. |
| 🔬 | **Un travail vérifiable.** On fournit le SHA testé, les commandes, les versions et les résultats observés. Les échecs restent visibles. | **Verifiable work.** You provide the tested SHA, commands, versions and observed results. Failures stay visible. |
| 📴 | **Aucun accès particulier.** Pas de dépôt privé, de donnée client, d'identifiant ni d'outil payant. Python 3 suffit pour commencer. | **No special access.** No private repository, customer data, credentials or paid tools. Python 3 is enough to start. |
| 🪜 | **Tous les niveaux.** Une reproduction sur votre système ou une relecture de documentation compte autant qu'une liaison WebAssembly. | **Every level.** Reproducing the lab on your system or reviewing documentation counts as much as a WebAssembly binding. |
| 🤝 | **Une revue constructive.** Les écarts se corrigent sur la même PR, en français ou en anglais. | **Constructive review.** Gaps are fixed on the same PR, in French or English. |

**Programme de contributions / Contribution programme :** [choisir sa mission / choose your mission (#22)](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22). Sept missions ouvertes, classées par priorité ; coordonnez-vous avant tout travail qui recoupe une mission. / Seven open missions, ordered by priority; coordinate before overlapping work.

<a id="disciplines-et-parcours"></a>

## 🧩 Disciplines et parcours / Disciplines and path

| Domaine / Area | Missions | Ce que vous apportez / What you bring |
|---|---|---|
| 🦀 **Rust et WebAssembly** | [#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11), [#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7) | Le port Rust natif est terminé ; la liaison WASM hors ligne et la reproduction sous Windows restent à qualifier. / The native Rust port is complete; the offline WASM binding and Windows reproduction remain to be qualified. |
| 🎨 **Interface et accessibilité** | [#3](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3) | Composants accessibles, maquette mobile du budget, navigation au clavier, contrastes. / Accessible components, mobile budget preview, keyboard navigation, contrast. |
| ✅ **Qualité et sécurité** | [#14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14), [#15](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15), [#20](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20), [#21](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21) | Cas limites, validation stricte, tests de régression, mesure, inventaire des dépendances et licences. / Edge cases, strict validation, regression tests, measurement, dependency and licence inventory. |
| 📝 **Documentation et langues** | Toutes / All | Exemples clairs et documentation en français et en anglais. / Clear examples and documentation in French and English. |

```mermaid
flowchart LR
  A["1. Choisir une mission<br/>Choose a mission"] --> B["2. Se coordonner<br/>dans le ticket<br/>Coordinate in the issue"]
  B --> C["3. Fork et branche<br/>ciblée<br/>Fork and focused branch"]
  C --> D["4. Tests locaux<br/>hors ligne<br/>Offline local tests"]
  D --> E["5. PR avec preuves<br/>PR with evidence"]
  E --> F["6. Revue indépendante<br/>Independent review"]
  F --> G["7. Décision du mainteneur<br/>Maintainer decision"]
```

<a id="missions-ouvertes"></a>

## 🗂️ Missions ouvertes / Open missions

Vue d'ensemble, dans l'ordre de priorité du programme [#22](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22). Le détail de chaque mission suit. / Overview, in the priority order of programme #22. Details for each mission follow.

| Priorité | Mission | Niveau / Level | État / Status |
|---|---|---|---|
| 1 | [#7 Reproduction multiplateforme](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7) | Débutant / Beginner | Ouverte ; Windows et macOS non vérifiés / Open; Windows and macOS unverified |
| 1 | [#3 Maquette mobile accessible](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3) | Débutant, design / Beginner, design | Ouverte, `good first issue` / Open |
| 1 | [#11 Liaison WASM hors ligne](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11) | Rust / WASM | Candidate en cours : [PR #19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19) en brouillon / Candidate in progress: draft PR #19 |
| 2 | [#14 Mesure reproductible](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14) | Python / Rust, mesure | Première tranche intégrée ([PR #18](https://github.com/suvorovpravda/Forge-3967-Labs/pull/18)), suite ouverte / First slice merged, follow-up open |
| 2 | [#15 Preuves documentaires fictives](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15) | QA, Python | Première tranche intégrée ([PR #17](https://github.com/suvorovpravda/Forge-3967-Labs/pull/17)), suite ouverte / First slice merged, follow-up open |
| 2 | [#20 Inventaire des dépendances et licences](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20) | Débutant, sécurité / Beginner, security | Proposée, non implémentée / Proposed, not implemented |
| 3 | [#21 Intégrité de lots de fichiers fictifs](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21) | Python, QA | Proposée, non implémentée / Proposed, not implemented |

**État du 31 décembre / 31 December status.** Sept missions techniques + un ticket de coordination restent ouverts ; la PR #19 reste candidate en brouillon, non fusionnée. Correction du traitement d'échec [rustup](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19#issuecomment-8180895360) et reproduction navigateur indépendante attendues. Les résultats Node/WASM indépendants existent (212 cas et 15 limites ABI) ; la recette navigateur indépendante et la correction du harnais restent distinctes. Les contributions et reproductions ciblées des tickets ouverts restent bienvenues. / Seven technical missions plus one coordination issue remain open; PR #19 is still a draft candidate, not merged. Rustup failure handling and independent browser reproduction are pending. Independent Node/WASM results exist (212 cases and 15 ABI boundary checks); independent browser qualification and harness correction remain separate. Focused contributions and reproductions remain welcome.

**Missions terminées / Completed:** #1 moteur Rust natif / native Rust engine, #2 vecteurs partagés / shared vectors, #4 validation et cas limites / validation and edge cases, #5 [guide contributeur bilingue / bilingual contributor guide](CONTRIBUTING.md) ([PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16)), #6 contrat JSON / JSON contract.

<details>
<summary><strong>#7 · Reproduction multiplateforme / Cross-platform reproduction</strong></summary>

- **Besoin / Need :** reproduire le laboratoire Python depuis un clone neuf sur Windows, macOS ou Linux. Une seule plateforme suffit. / Reproduce the Python lab from a fresh clone on Windows, macOS or Linux. One platform is enough.
- **Pourquoi / Why :** aujourd'hui, Linux est vérifié ; la reproduction sous Windows et une répétition indépendante sous macOS restent en attente. / Today Linux is verified; Windows reproduction and an independent macOS repetition remain pending.
- **Niveau / Level :** débutant. Python 3 seulement. / Beginner. Python 3 only.
- **Livrable / Deliverable :** un rapport en commentaire : système, version de Python, commandes, codes de sortie, résultats attendus et observés. Une PR seulement pour une correction ciblée et vérifiée. / A comment report: OS, Python version, commands, exit codes, expected and observed results. A PR only for a focused, verified fix.
- **Recette / Acceptance :** résultats réels pour au moins une plateforme ; reproduction minimale en cas d'échec, en distinguant erreur d'installation et défaut du modèle ; exécution hors ligne après clonage ; aucun test désactivé ; noms d'utilisateur, chemins, IP et secrets masqués. / Real results for at least one platform; minimal reproduction on failure, separating setup errors from model defects; offline run after cloning; no disabled tests; redacted usernames, paths, IPs and secrets.
- **Doublon / Overlap :** aucun travail en cours connu. Plusieurs rapports sur des plateformes différentes sont utiles. / No known work in progress. Several reports on different platforms are useful.
- **Ticket :** [#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7)

</details>

<details>
<summary><strong>#3 · Maquette mobile accessible / Accessible mobile preview</strong></summary>

- **Besoin / Need :** une petite interface autonome, responsive et accessible, à partir des valeurs fictives du laboratoire, sur ordinateur et à 390 px. / A small stand-alone, responsive and accessible interface using the lab's invented values, on desktop and at 390 px.
- **Pourquoi / Why :** montrer le résultat du budget de façon lisible, sans confondre les devises ni masquer un coût inconnu. / Show the budget result clearly, without mixing currencies or hiding an unknown cost.
- **Niveau / Level :** débutant à intermédiaire ; HTML, CSS, accessibilité. / Beginner to intermediate; HTML, CSS, accessibility.
- **Livrable / Deliverable :** un prototype fonctionnel ou une contribution de design documentée, avec captures. Groupes de devises séparés, coût inconnu clairement indiqué, jetons de design cohérents (Elyx si disponible), sans dépendance payante. / A functional prototype or documented design contribution, with screenshots. Separate currency groups, clearly marked unknown cost, consistent design tokens (Elyx if available), no paid dependency.
- **Recette / Acceptance :** focus clavier, contraste lisible, mouvement réduit, aucun débordement horizontal à 390 px, captures, aucune requête externe. Interface locale seulement, sans compte ni suivi. / Keyboard focus, readable contrast, reduced motion, no horizontal overflow at 390 px, screenshots, no external requests. Local interface only, no account or tracking.
- **Doublon / Overlap :** indépendant des missions moteur. Une maquette ne prouve pas l'aptitude à la production. / Independent from engine missions. A mockup is not production proof.
- **Ticket :** [#3](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3)

</details>

<details>
<summary><strong>#11 · Liaison WASM hors ligne et parité indépendante / Offline WASM binding and independent parity</strong></summary>

- **Besoin / Need :** une liaison WebAssembly autonome au-dessus du moteur Rust natif, qui réutilise exactement le cœur et l'analyseur Rust, sans recalcul du budget en JavaScript. / A stand-alone WebAssembly binding on top of the native Rust engine, reusing exactly the Rust core and parser, with no budget arithmetic in JavaScript.
- **Pourquoi / Why :** vérifier que le même contrat donne les mêmes résultats dans un navigateur ou sous Node. / Check that the same contract gives the same results in a browser or under Node.
- **Niveau / Level :** avancé ; Rust, WebAssembly, tests de parité. / Advanced; Rust, WebAssembly, parity tests.
- **Livrable / Deliverable :** un module de liaison minimal, chaîne d'outils et dépendances fixées, lockfile et licences ; entrées en octets UTF-8 bruts (256 KiB au plus), durée 1 ou 3 ; rejeu des 24 vecteurs partagés et des cas bruts contre Rust natif, Python et WASM. / A minimal binding module, pinned toolchain and dependencies, lockfile and licences; raw UTF-8 byte input (256 KiB max), duration 1 or 3; replay of the 24 shared vectors and raw cases against native Rust, Python and WASM.
- **Recette / Acceptance :** tout écart fait échouer le test, aucun cas omis compté comme réussi ; aucun réseau ni télémétrie ; tests natifs et Python, schéma et exemples préservés ; documentation des commandes, résultats mesurés et limites. / Any discrepancy fails; no skipped case counted as passed; no network or telemetry; native and Python tests, schema and examples preserved; documented commands, measured results and limits.
- **Doublon / Overlap :** ⚠️ **travail en cours** dans la [PR #19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19), en brouillon. Coordonnez-vous sur [#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11) avant d'ouvrir une autre implémentation ; une contre-recette indépendante est bienvenue. Réutiliser le corpus exporté de la version 2 plutôt que créer une nouvelle banque. / ⚠️ **work in progress** in draft PR #19. Coordinate on #11 before starting another implementation; an independent counter-review is welcome. Reuse the exported version 2 corpus instead of creating a new bank.
- **Ticket :** [#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11)

</details>

<details>
<summary><strong>#14 · Mesure reproductible et limites de ressources / Reproducible performance and resource limits</strong></summary>

- **Besoin / Need :** un banc de mesure autonome et hors ligne pour le moteur de budget public. / A stand-alone offline measurement harness for the public budget engine.
- **Pourquoi / Why :** obtenir des mesures reproductibles, pas une promesse de vitesse. / Get reproducible measurements, not a speed promise.
- **Niveau / Level :** intermédiaire ; Python, Rust facultatif, mesure. / Intermediate; Python, optional Rust, measurement.
- **Déjà fait / Done :** la première tranche, le [banc de mesure CLI Python](bench/README.md), mesure trois charges fictives fixes ([PR #18](https://github.com/suvorovpravda/Forge-3967-Labs/pull/18)). / The first slice, the Python CLI timing harness, measures three fixed synthetic workloads.
- **Reste à faire / Remaining :** la tranche suivante proposée est un adaptateur de mesure du CLI Rust natif, avec un exécutable local déjà compilé, chemin et SHA-256 vérifiés. Les appels de bibliothèque, la mémoire RSS et la revue indépendante restent séparés. / The proposed next slice is a timing adapter for the existing native Rust CLI, using an already built local executable with verified path and SHA-256. Library calls, RSS memory and independent review remain separate.
- **Recette / Acceptance :** exactitude vérifiée avant et après chaque mesure ; délai fini, nombre d'échantillons borné ; échecs et délais dépassés comptés à part ; aucune valeur de mémoire inventée ; aucun téléchargement. / Correctness checked before and after each measurement; finite timeout, bounded sample count; failures and timeouts counted separately; no invented memory figures; no downloads.
- **Doublon / Overlap :** indépendant de #11 et #7. Coordonnez-vous sur le ticket avant de commencer. / Independent from #11 and #7. Coordinate on the issue before starting.
- **Ticket :** [#14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14)

</details>

<details>
<summary><strong>#15 · Validation locale de preuves documentaires fictives / Synthetic document evidence validator</strong></summary>

- **Besoin / Need :** un petit laboratoire pédagogique qui extrait des champs simples de documents texte fictifs, cite le document et la ligne, et signale une donnée absente ou contradictoire. / A small teaching lab that extracts simple fields from invented text documents, cites document and line, and flags missing or contradictory data.
- **Pourquoi / Why :** montrer qu'une valeur exige une preuve complète, pas seulement une citation valide isolée. / Show that a value needs complete evidence, not just one individually valid citation.
- **Niveau / Level :** intermédiaire ; Python, QA. / Intermediate; Python, QA.
- **Déjà fait / Done :** la première tranche, [`labs/document-evidence/`](labs/document-evidence/README.md), avec 12 documents inventés et 23 tests ([PR #17](https://github.com/suvorovpravda/Forge-3967-Labs/pull/17)). / The first slice, with 12 invented documents and 23 tests.
- **Reste à faire / Remaining :** contre-tests indépendants et qualification complémentaire, par exemple sous Windows ou macOS, non revendiqués à ce jour. / Independent counter-tests and further qualification, for example on Windows or macOS, not claimed so far.
- **Recette / Acceptance :** états `missing`, `conflict` et `review` explicites ; rejet d'une citation qui omet une ligne contradictoire ; revue humaine obligatoire ; aucun OCR, modèle, document réel ni appel externe. / Explicit `missing`, `conflict` and `review` states; rejection of a citation that omits a contradictory line; mandatory human review; no OCR, model, real document or external call.
- **Doublon / Overlap :** laboratoire indépendant du budget. / Independent from the budget lab.
- **Ticket :** [#15](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15)

</details>

<details>
<summary><strong>#20 · Inventaire local des dépendances et licences / Offline dependency and licence inventory</strong></summary>

- **Besoin / Need :** un inventaire reproductible des manifestes de dépendances, lockfiles et licences déjà présents dans ce dépôt public. / A reproducible inventory of dependency manifests, lockfiles and licences already present in this public repository.
- **Pourquoi / Why :** savoir ce que le dépôt utilise et sous quelles licences, sans rien installer. / Know what the repository uses and under which licences, without installing anything.
- **Niveau / Level :** débutant ; lecture de fichiers, sécurité de la chaîne logicielle. / Beginner; file reading, supply-chain awareness.
- **Livrable / Deliverable :** un outil Python 3 en lecture seule sous `labs/dependency-inventory/`, un JSON trié déterministe avec avertissements, des fixtures inventées (manifeste mal formé, version ou licence absente, doublon, sortie de dossier, format non pris en charge) et un README. / A read-only Python 3 tool under `labs/dependency-inventory/`, deterministic sorted JSON with warnings, invented fixtures and a README.
- **Recette / Acceptance :** même sortie sur deux exécutions des mêmes octets ; cas négatifs rejetés ou marqués inconnus ; aucune licence déduite d'un nom de paquet inconnu ; aucun réseau, aucune exécution de dépendance ; aucune prétention d'analyse exhaustive des vulnérabilités. / Same output on two runs over the same bytes; negative cases rejected or marked unknown; no licence inferred from an unknown package name; no network, no dependency execution; no exhaustive vulnerability claim.
- **Doublon / Overlap :** proposé, non implémenté. Coordonnez-vous sur le ticket avant de commencer. / Proposed, not implemented. Coordinate on the issue before starting.
- **Ticket :** [#20](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20)

</details>

<details>
<summary><strong>#21 · Vérification locale de lots de fichiers fictifs / Local synthetic file-bundle verification</strong></summary>

- **Besoin / Need :** vérifier l'intégrité d'un petit dossier fictif par rapport à un manifeste SHA-256 explicite. / Check a small synthetic directory against an explicit SHA-256 manifest.
- **Pourquoi / Why :** apprendre à détecter un fichier modifié, manquant ou ajouté, sans stockage réel. / Learn to detect a changed, missing or added file, without real storage.
- **Niveau / Level :** intermédiaire ; Python, QA. / Intermediate; Python, QA.
- **Livrable / Deliverable :** un vérificateur Python 3 en lecture seule sous `labs/file-bundle-integrity/`, un manifeste JSON versionné (chemins relatifs, tailles, SHA-256, limites fixes, ordre déterministe), des fixtures inventées et un README avec modèle de menace. / A read-only Python 3 verifier under `labs/file-bundle-integrity/`, a versioned JSON manifest, invented fixtures and a README with a threat model.
- **Recette / Acceptance :** rejet des chemins absolus ou remontants, doublons, liens symboliques, fichiers manquants ou inattendus ; tests de mutation (octets modifiés, fichier tronqué, empreinte invalide, dépassement de limite) ; échec fermé, aucun cas omis en silence. Les empreintes détectent un écart par rapport à un manifeste de confiance, pas l'auteur d'un fichier. / Rejection of absolute or traversal paths, duplicates, symlinks, missing or unexpected files; mutation tests; fail closed, no silent skips. Hashes detect mismatches against a trusted manifest, not authorship.
- **Doublon / Overlap :** proposé, non implémenté ; ni sauvegarde opérationnelle ni preuve d'authenticité. / Proposed, not implemented; neither an operational backup nor an authenticity proof.
- **Ticket :** [#21](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21)

</details>

Aucune nouvelle mission n'est ajoutée ici : les sept missions du programme couvrent les besoins publics actuels. / No new mission is added here: the programme's seven missions cover the current public needs.

<a id="premiers-pas"></a>

## 🚀 Premiers pas / First steps

1. **Choisir / Choose.** Lisez le programme [#22](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22). Si vous débutez, commencez par [#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7) ou [#20](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20). Si une mission est déjà prise, proposez une contre-recette indépendante plutôt qu'un doublon. / Read programme #22. If you are new, start with #7 or #20. If a mission is already taken, offer an independent counter-review instead of a duplicate.
2. **Se coordonner / Coordinate.** Commentez le ticket choisi : périmètre, plateforme, livrable, limites. / Comment on the chosen issue: scope, platform, deliverable, limits.
3. **Préparer / Prepare.** Créez un fork public, puis une branche ciblée (Git 2.30 ou ultérieur, format d'objets `sha256`). Détails dans le [guide de contribution](CONTRIBUTING.md). / Create a public fork, then a focused branch (Git 2.30 or newer, `sha256` object format). Details in the contribution guide.

   ```sh
   git clone https://github.com/YOUR-USERNAME/Forge-3967-Labs.git
   cd Forge-3967-Labs
   git switch -c docs/your-change
   ```

4. **Vérifier / Check.** Depuis la racine du dépôt, hors ligne : / From the repository root, offline:

   ```sh
   python3 --version
   python3 -m unittest discover -s tests -v
   python3 budget_lab.py examples/synthetic.json --years 3
   ```

5. **Proposer / Submit.** Ouvrez une PR ciblée avec le SHA testé, les commandes exactes, les versions d'outils, les résultats attendus et observés, les contre-tests et les limites. / Open a focused PR with the tested SHA, exact commands, tool versions, expected and observed results, counter-tests and limits.
6. **Relire / Review.** Une revue indépendante examine la PR ; les écarts se corrigent sur la même PR. Aucune fusion automatique. / An independent review examines the PR; gaps are fixed on the same PR. No automatic merge.

**Liens utiles / Useful links :** [tickets ouverts / open issues](https://github.com/suvorovpravda/Forge-3967-Labs/issues) · [guide de contribution / contribution guide](CONTRIBUTING.md) · [feuille de route / roadmap](ROADMAP.md) · [contrat JSON / JSON contract](schemas/README.md) · [Ardoise & Associés](https://ardoise-associes.ch)

Aucun système propriétaire, document d'utilisateur, accès de production, identifiant ni donnée client réelle n'est nécessaire pour contribuer. / No proprietary systems, user documents, production access, credentials or real customer data are required to contribute.

<a id="laboratoires"></a>

## 🧪 Laboratoires / Labs

### Premier laboratoire : budget déterministe / First lab: deterministic budget buckets

Un petit modèle Python 3, bibliothèque standard uniquement, regroupe des coûts ponctuels et mensuels inventés par devise, laisse les coûts inconnus inconnus et calcule des estimations sur 1 ou 3 ans. Les montants sont des entiers en unités mineures ; EUR et CHF ne sont jamais additionnés. / A small Python 3 standard-library-only model groups invented one-time and monthly costs by currency, lets unknown costs remain unknown, and calculates estimates for 1 or 3 years. Amounts are integer minor units; EUR and CHF are never added to one another.

```sh
python3 -m unittest discover -s tests -v
python3 budget_lab.py examples/synthetic.json --years 3
```

Les vecteurs fictifs partagés pour Python, Rust et WASM sont dans `tests/fixtures/budget_vectors.json` et rejoués par `tests/test_budget_vectors.py` (coordination du schéma suivie dans l'[issue #6](https://github.com/suvorovpravda/Forge-3967-Labs/issues/6)). Voir le [contrat JSON / JSON contract](schemas/README.md) pour les schémas d'entrée et de sortie, les règles d'analyse et les exemples fictifs. / See the JSON contract for the input and output schemas, parsing rules and synthetic examples. / Shared synthetic vectors for Python, Rust and WASM live in `tests/fixtures/budget_vectors.json` and are replayed by `tests/test_budget_vectors.py`.

Une implémentation Rust native indépendante et sa CLI sont décrites dans [`rust/README.md`](rust/README.md) (qualifiée sous macOS par le contributeur et indépendamment sous Linux dans la [PR #10](https://github.com/suvorovpravda/Forge-3967-Labs/pull/10) : 28 tests natifs dont 24 vecteurs partagés ; 28 contrôles séparés de parité CLI ; la reproduction Windows [#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7) et WASM [#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11) restent en attente). / An independent native Rust implementation and CLI are in `rust/README.md`.

Le code ci-dessus est un prototype pédagogique public, pas une promesse d'aptitude professionnelle. / The code above is a public educational prototype, not a promise of professional readiness.

Les contributions doivent préserver le contrat, fournir des tests, documenter les limites et ne pas supposer d'accès réseau. / Contributions should preserve the contract, provide tests, document limits and avoid assuming network access.

### ⏱️ Mesure CLI hors ligne / Offline CLI timing

Le [banc de mesure CLI Python borné](bench/README.md) exécute trois charges fictives fixes, avec un contrôle indépendant du résultat de chaque processus. Il résume les durées observées des échantillons réussis et rapporte séparément les échecs, sans objectif de vitesse garanti. Cette première tranche ne mesure ni les appels de bibliothèque, ni Rust, ni la mémoire RSS.

The [bounded Python CLI timing harness](bench/README.md) runs three fixed synthetic workloads with an independent correctness check on every process. It summarizes actual wall-clock timings of successful samples and reports failures separately, rather than promising a speed target. No library, Rust or RSS measurements are included in this first tranche.

### 🧬 Conformité CLI sur octets bruts / Raw CLI conformance

```sh
python3 tests/test_cli_conformance.py
```

<details>
<summary><strong>Version 1 : 26 cas / Version 1: 26 cases</strong></summary>

This optional offline standard-library runner complements the 24 decoded shared vectors. Version 1 generates synthetic raw bytes (including exact size limits and invalid JSON/UTF-8), invokes the Python CLI in temporary directories with timeouts, and prints a JSON report with case IDs, expected/observed classification, canonical success values, counts and failure IDs. The runner checks the fixed version 1 case inventory before execution; a missing, duplicate or reordered case ID produces a machine-readable `harness_error` with no cases executed. Exit status is 0 when every case matches, 1 on a case mismatch or harness error. The same cases run during unittest discovery. Expected outcomes are fixed independently of the reference; they are not generated by it. Version 1 remains the default.

Ce contrôle facultatif hors ligne, sans dépendance externe, complète les 24 vecteurs décodés. La version 1 génère des octets fictifs (dont les limites de taille et les erreurs JSON/UTF-8), appelle la CLI Python dans des dossiers temporaires avec un délai maximal et produit un rapport JSON : identifiants, résultats attendus/observés, valeurs de succès canoniques, compteurs et identifiants en échec. Le contrôle vérifie l’inventaire fixe de la version 1 avant exécution ; un identifiant manquant, dupliqué ou réordonné produit une erreur `harness_error` exploitable par machine, sans exécuter de cas. Le code de sortie vaut 0 si tous les cas concordent, 1 en cas d’écart ou d’erreur du contrôle. La découverte unittest exécute les mêmes cas. Les attentes sont fixées indépendamment de la référence, sans en calculer les résultats. La version 1 reste la valeur par défaut.

</details>

<details>
<summary><strong>Version 2 : 188 cas, banque déterministe / Version 2: 188 cases, seeded bank</strong></summary>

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

</details>

Independent Linux qualification on merged [PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13): 21 Python tests, 28 native Rust tests, 188/188 corpus cases on both actual engines (169 accepted, 19 rejected), plus an independent raw-byte oracle/direct native run. V1 report unchanged, exports identical on Python 3.12.16 and 3.13.5. WASM and Windows reproduction remain pending. / Qualification Linux indépendante : mêmes résultats après fusion, sans prétendre à une parité WASM ou Windows.

### 📄 Preuves documentaires fictives / Synthetic document evidence

Un laboratoire indépendant, [première tranche de preuves documentaires](labs/document-evidence/README.md), utilise 12 documents inventés, un contrat JSON borné et une extraction et vérification déterministes. Il exige des preuves de ligne complètes et une revue humaine obligatoire, sans OCR, modèle de langage, dossier réel ni appel externe. Le laboratoire de budget reste inchangé.

A separate first-slice [document-evidence toy lab](labs/document-evidence/README.md) uses 12 invented documents, a bounded JSON contract and deterministic extraction/verification. It requires complete line evidence and mandatory human review, with no OCR, LLM, real records or external calls. The budget lab is unchanged.

<a id="revue-et-règles"></a>

## 🤝 Revue et règles / Review and rules

1. Choisissez un ticket marqué `good first issue` ou `help wanted`, ou proposez une amélioration indépendante. / Choose an issue marked `good first issue` or `help wanted`, or propose an independent improvement.
2. Créez un fork de ce dépôt, puis une branche ciblée. / Fork this repository. Create a focused branch.
3. Exécutez les tests localement et ouvrez une PR avec les résultats attendus et observés. / Run the tests locally and open a pull request with expected and observed results.
4. Relisez ensemble avant toute fusion. Ne joignez jamais de donnée privée, d'identifiant ni de ressource tierce non auditée. / Review together before merging. Never attach private data, credentials, or unaudited third-party assets.

**Critères de revue / Review gates**

- Préserver les unités mineures entières, la séparation des devises et la distinction entre montants connus et inconnus. / Preserve integer minor units, currency separation, known/unknown distinction.
- Aucun appel externe requis, aucun suivi ni accès réseau caché. / No external calls required, no tracking or hidden network access.
- Les tests couvrent les limites, les états invalides et les résultats attendus, pas seulement les cas nominaux. / Tests cover boundaries, invalid states and expected results, not just happy paths.
- Documenter les limites des tests ; une maquette d'interface ne prouve pas l'aptitude à la production. / Document test limitations; a UI mockup is not production proof.

Les questions fréquentes sur la contribution, la confidentialité et la revue sont dans la [feuille de route](ROADMAP.md#faq). / Frequently asked questions about contribution, privacy and review are in the roadmap.

<a id="licence"></a>

## ⚖️ Licence / License

Tout le code original de ce dépôt est sous licence [MIT](LICENSE). Les contributions sont bienvenues en français et en anglais. / All original code in this repository is licensed under MIT. Contributions are welcome in French and English.

## OFFICINA — identité du laboratoire public / Public laboratory identity

**OFFICINA** est le nom de présentation du laboratoire public d'Ardoise & Associés, historiquement Ardoise Forge Labs. Le dépôt et ses URL, les licences, les références historiques, les interfaces et les preuves de contribution restent inchangés. Aucun droit de marque n'est revendiqué. / OFFICINA is the presentation name of the public laboratory; repository URLs, licenses, historical references, interfaces and contribution evidence remain unchanged.

**État / Status — 31/12/2026 :** huit issues ouvertes, [PR #19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19) en brouillon, corrections et revue indépendante attendues. Pas de nouveau résultat annoncé depuis le dernier contrôle. / Eight open issues; PR #19 remains a draft pending corrections and independent review. No new result since the latest check.
