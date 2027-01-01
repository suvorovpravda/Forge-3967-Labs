# Dépendances et provenance

[English — original](DEPENDENCIES.md) · [Русский](DEPENDENCIES.ru.md)

> Traduction documentaire du blob `ff19aaa541de3f96d96ac10b0a748f6034927bc4ba49543b35eab7af733ee640`. Original inchangé ; inventaire de la révision source, sans nouvel audit de dépendances.

L’implémentation native Rust utilise deux dépendances directes : `serde` pour la sérialisation et la désérialisation typées, et `serde_json` pour l’analyse stricte de JSON et une sortie JSON déterministe.

Toutes les dépendances externes proviennent de crates.io. Les versions résolues et les sommes de contrôle du registre sont consignées dans `Cargo.lock`.

## Inventaire des dépendances

| Dépendance    | Version | Relation     | Licence déclarée                    |
| ------------- | ------- | ------------ | ----------------------------------- |
| serde         | 1.0.230 | Directe      | MIT OR Apache-2.0                   |
| serde_json    | 1.0.157 | Directe      | MIT OR Apache-2.0                   |
| serde_core    | 1.0.230 | Transitive   | MIT OR Apache-2.0                   |
| serde_derive  | 1.0.230 | Transitive   | MIT OR Apache-2.0                   |
| proc-macro2   | 1.0.112 | Transitive   | MIT OR Apache-2.0                   |
| quote         | 1.0.47  | Transitive   | MIT OR Apache-2.0                   |
| syn           | 3.0.10  | Transitive   | MIT OR Apache-2.0                   |
| unicode-ident | 1.0.27  | Transitive   | (MIT OR Apache-2.0) AND Unicode-3.0 |
| itoa          | 1.0.19  | Transitive   | MIT OR Apache-2.0                   |
| memchr        | 2.8.4   | Transitive   | Unlicense OR MIT                    |
| zmij          | 1.0.23  | Transitive   | MIT                                 |

Les licences des dépendances ci-dessus sont les expressions SPDX indiquées dans les métadonnées des paquets Cargo. Les mentions de copyright amont et les conditions de licence applicables restent en vigueur.

## Reproduire l’inventaire

Depuis le répertoire `rust/` :

```sh
cargo tree --locked --offline
cargo metadata --locked --offline --format-version 1
```

## Accès réseau

L’installation initiale de la chaîne d’outils et des dépendances peut nécessiter un accès réseau. Une fois installées, la compilation et les tests peuvent être effectués avec les options `--locked --offline` de Cargo.

La bibliothèque et l’exécutable de budget n’effectuent aucune requête réseau à l’exécution.

L’implémentation native est distribuée sous la licence MIT du dépôt. Les dépendances externes conservent leurs licences respectives.
