# Mesure bornée de la CLI budgétaire hors ligne

[English — original](README.md) · [Русский](README.ru.md)
> Traduction documentaire du blob `c90e77c7a0585b3aa0aba989c9e16e6df199949b1888437fa16e2207b50cf4aa` ; mesures historiques, non rejouées dans ce lot.

Cette première tranche de l'[issue #14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14) mesure de nouveaux processus CLI Python sur des données synthétiques. Elle ne mesure ni les appels de bibliothèque, ni Rust natif, ni la mémoire RSS, ni WASM, ni un budget réel, ni un système de production. Elle ne modifie pas le moteur budgétaire ni le corpus de conformité.

Depuis la racine du dépôt (bibliothèque standard Python seulement, sans réseau) :

```sh
python3 -B bench/cli_timing.py --samples 5 --timeout 1
python3 -B -m unittest discover -s tests -p test_cli_timing.py -v
```

## Charges fixes

Les petites charges et les charges maximales sont sélectionnées par identifiant stable dans l'inventaire brut de conformité v1 existant, avec son JSON attendu spécifié indépendamment. La charge intermédiaire est un tableau synthétique déterministe distinct, et non un ajout au corpus de conformité. Elle répète 25 blocs de quatre lignes fictives : EUR ponctuel 7, EUR mensuel 3, CHF ponctuel 11, CHF mensuel null. Sur trois ans, EUR comporte 175 ponctuels et 75 mensuels ; son total connu est donc 175 + 36 × 75 = 2875, avec zéro inconnue et complete=true. CHF comporte 275 ponctuels, zéro mensuel connu, 25 lignes mensuelles inconnues, total connu 275 et complete=false. Les devises ne sont jamais combinées ; null n'est pas zéro.

| ID | Lignes | Années | Octets |
| --- | ---: | ---: | ---: |
| currency-and-unknown-1y | 4 | 1 | 190 |
| synthetic-medium-100 | 100 | 3 | 4751 |
| max-rows-and-amount-3y | 1000 | 3 | 55001 |

Le cas maximum contient 1000 lignes mensuelles EUR connues à 10^9 unités mineures ; son total connu sur trois ans est 36 × 10^12. Il s'agit du maximum documenté de lignes et de montant par ligne, et non de la limite distincte de 256 KiB d'entrée brute.

L'empreinte de l'inventaire ordonné est
`dd060e2989b77d64a6956ad85e8cc0fb808647e75b0acf3c8539b4722ed56393`
(SHA-256 de l'objet d'identité JSON canonique compact, clés triées, de chaque cas, suivi d'un LF). Chaque identité inclut l'ID, la durée, le nombre d'octets bruts, le SHA-256 brut et le SHA-256 canonique du résultat attendu. Le programme vérifie l'empreinte intégrée avant de lancer un processus et rapporte les identités afin qu'aucune modification des octets ou attentes des fixtures n'entre silencieusement dans la mesure. L'inventaire v1 est lui-même contrôlé par son contrat d'identifiants ordonnés existant.

## Méthode et limites

- Exactement un précontrôle de correction non chronométré par cas fixe. En cas d'échec, aucun processus chronométré n'est démarré pour ce cas. Chaque processus chronométré doit aussi terminer avec un code zéro, ne rien émettre sur stderr et correspondre au JSON canonique complet attendu indépendamment (les clés de sortie dupliquées et valeurs non finies sont rejetées).
- L'interpréteur courant exécute uniquement le `budget_lab.py` connu du dépôt, avec `-I -B -X utf8`, sans shell, sur une fixture synthétique temporaire. Le temps écoulé utilise `time.monotonic_ns()` autour de l'exécution, incluant démarrage de l'interpréteur, lecture CLI, analyse, calcul et capture de sortie. La préparation de la fixture et la validation du résultat restent hors de l'intervalle.
- Échantillons demandés : entiers 1–20 par cas (par défaut 5). Délai : 0.05–5 secondes par sous-processus (par défaut 1). Trois cas fixes, au plus 63 tentatives de processus précontrôles compris, soit au maximum 315 secondes d'allocation de délais configurés pour les sous-processus, plus le surcoût fini de création, nettoyage et ordonnancement par l'hôte. Aucun nouvel essai ni préchauffage répété. Ce n'est pas une échéance temps réel stricte.
- JSON rapporte les échantillons chronométrés demandés, tentés, réussis, échoués et non tentés, les délais dépassés, les décomptes de raisons et les résultats/comptages de précontrôle séparés. Une sortie incorrecte, un code non nul, une sortie invalide, une erreur de lancement ou un dépassement ne contribue jamais à la mesure. Médiane et p95 n'utilisent que les durées mesurées réussies en millisecondes ; p95 au rang supérieur est l'échantillon trié au rang 1-based ceil(0.95 × n). Sans succès, les deux sont null. Un échec de précontrôle ou d'échantillon chronométré termine à 1, tout comme une erreur d'inventaire/préparation ; options invalides 2 ; succès complet 0.

## Exemple local mesuré

Observé sous Linux, Git 2.56.1, CPython 3.12.16 et 3.13.5, chacun exécutant les trois mêmes cas avec `--samples 5 --timeout 1`. Commandes ci-dessus pour 3.12.16 ; remplacer `python3` par `python3.13` pour le second essai. Les deux ont 3/3 précontrôles réussis, 15 échantillons chronométrés demandés et tentés, 15 réussis, 0 échec, 0 dépassement et 0 non tenté.

| Environnement | Cas | n réussis | Médiane (ms) | p95 (ms) |
| --- | --- | ---: | ---: | ---: |
| CPython 3.12.16 | petit | 5 | 57.401 | 59.231 |
| CPython 3.12.16 | intermédiaire | 5 | 50.766 | 68.171 |
| CPython 3.12.16 | maximum lignes/montant | 5 | 50.085 | 58.770 |
| CPython 3.13.5 | petit | 5 | 48.284 | 50.591 |
| CPython 3.13.5 | intermédiaire | 5 | 47.416 | 58.071 |
| CPython 3.13.5 | maximum lignes/montant | 5 | 36.097 | 36.474 |

Ces petites mesures incluent le démarrage du sous-processus et les variations d'ordonnancement de l'hôte partagé (avec cinq échantillons, le p95 au rang supérieur est le maximum). Exemples de sortie réelle, pas un classement de vitesse, seuil, mesure mémoire ni revendication de performance multiplateforme ou de production. Relancer localement pour mesurer son environnement. Bibliothèque, Rust et RSS explicitement non pris en charge ; aucune CI hébergée, aucun téléchargement, changement de dépendance ou moteur.

**FR** — Les trois charges, leur oracle indépendant et les limites d'exécution sont fixes. Chaque processus est vérifié, et seuls les résultats corrects contribuent aux durées (médiane et p95 au rang supérieur). Les mesures ci-dessus sont des observations locales, pas une garantie de vitesse. Les appels de bibliothèque, Rust, WASM, la mémoire RSS et la qualification multiplateforme restent hors de cette première tranche.
