# Laboratoire budgétaire natif Rust

Français · [English (source)](README.md) · [Русский](README.ru.md)
Source : `rust/README.md`, blob `170d0c782ea5fe649734e16bd3d5a597926955353be769b925ce5ea48fbf6989`. Traduction informative ; la source et les preuves historiques restent intactes.

Implémentation Rust native indépendante de la référence budgétaire synthétique du dépôt, conforme au contrat JSON public et aux vecteurs de test partagés.

La référence Python reste inchangée.

## Prérequis

- Rust 1.101.0, version épinglée dans `rust-toolchain.toml`.
- Cargo.
- Rustfmt et Clippy pour les contrôles de développement.

## Compilation

Exécuter les commandes suivantes depuis le dossier `rust/` :

```sh
rustup show
cargo fetch --locked
cargo build --release --locked --offline
```

## Utilisation

```sh
cargo run --locked --offline -- ../examples/synthetic.json
cargo run --locked --offline -- ../examples/synthetic.json --years 3
```

La durée par défaut est d'un an. Les durées acceptées sont un et trois ans.

Une exécution réussie écrit du JSON sur la sortie standard. Les jeux de données invalides et arguments non pris en charge produisent une erreur sur la sortie d'erreur standard et un code de sortie 2.

## Contrat d'entrée

L'implémentation suit les schémas et exigences du parseur documentés dans [le contrat JSON](../schemas/README.md).

- Taille maximale d'un jeu de données : 262 144 octets.
- Nombre maximal de lignes : 1 000.
- Devises prises en charge : EUR et CHF.
- Types de coûts : `one_time` et `monthly`.
- Montants : entiers en unités monétaires mineures compris entre 0 et 1 000 000 000, ou null.
- Champs dupliqués, absents, non pris en charge, UTF-8 invalide et formes numériques non entières sont refusés.
- Zéro représente un montant connu ; null, un montant inconnu.

## Implémentation

- `src/model.rs` : structures typées d'entrée et de sortie.
- `src/parser.rs` : lecture et validation JSON strictes.
- `src/engine.rs` : arithmétique entière contrôlée et agrégation par devise.
- `src/lib.rs` : interface de bibliothèque native réutilisable.
- `src/main.rs` : interface de ligne de commande avec lecture bornée des fichiers.

Les groupes de devises sont ordonnés de façon déterministe. Aucun calcul à virgule flottante, aucune conversion de devise ni aucun accès réseau à l'exécution.

## Tests

```sh
cargo fmt --check
cargo check --locked --offline
cargo test --locked --offline
cargo clippy --locked --offline --all-targets -- -D warnings
cargo build --release --locked --offline
```

Les tests d'intégration utilisent directement les 24 vecteurs partagés existants du jeu commun du dépôt. Les tests supplémentaires couvrent les entrées malformées, limites numériques, ordonnancement déterministe et comportement CLI.

La suite de régression Python peut être exécutée depuis la racine du dépôt :

```sh
python3 -m unittest discover -s tests -v
```

## Qualification et limites

Une qualification locale a été réalisée sur macOS Apple Silicon avec Rust 1.101.0.

Les sorties synthétiques des exemples à un et trois ans ont été comparées octet par octet à la référence Python.

La qualification indépendante Linux x86_64 de la PR #10 au HEAD `9350f2a7` a validé Rust 1.101.0, fmt, Clippy, la compilation release, 28 fonctions de test comportant 24 vecteurs partagés, et 28 contrôles indépendants de parité CLI sur octets bruts. Les mêmes tests et contrôles sont passés après fusion. La compilation a utilisé des archives officielles de crates vérifiées, un espace isolé et un refus de création de sockets réseau. La reproduction Windows et la répétition indépendante macOS restent à faire. L'équivalence complète avec le parseur d'arguments Python n'est pas revendiquée.

Les liaisons WASM et interfaces graphiques sont hors périmètre de cette implémentation native.

Toutes les données sont synthétiques. Ce laboratoire n'est pas un service financier de production.

## Licence

MIT, comme indiqué dans le fichier `LICENSE` à la racine du dépôt.

Consulter [DEPENDENCIES.md](DEPENDENCIES.md) pour les versions, la provenance et les licences déclarées des dépendances externes.
