# Preuves documentaires synthétiques — première tranche

[English — original](README.md) · [Русский](README.ru.md)
> Traduction documentaire du blob `c1ddcba139082c35df010e1e5bc1dcd98fcadde2ee10b5efd6227be2eef762c7` ; les essais historiques ne sont pas rejoués dans ce lot.

Exemple pédagogique local-first expliquant pourquoi une valeur exige des preuves complètes, pas seulement une citation individuellement valable. Les 12 documents courts dans [input.json](fixtures/input.json) sont inventés ; les huit enregistrements et résultats attendus dans [expected.json](fixtures/expected.json) ont été spécifiés séparément, et non générés par l'extracteur. **La revue humaine est obligatoire même si la vérification réussit.** Documents réels, OCR, LLM, recherches externes, précision de classification et usage de production hors périmètre.

## Contrat v1

L'entrée JSON UTF-8 est un objet exactement à deux clés : entier `version: 1` et `documents`, tableau non vide de 1–20 objets. Chaque document contient exactement `id` (unique dans l'enveloppe), `record` (groupement explicite), `kind` (`invoice`, `order` ou `inventory`) et `lines` (1–24 chaînes de 160 caractères Unicode maximum chacune). Les ID commencent par une lettre ASCII minuscule, suivie de 23 lettres ASCII minuscules, chiffres ou traits d'union au plus. Ce sont des étiquettes, jamais des chemins. Les documents d'un même enregistrement ont le même type. Lignes vides autorisées ; tous les autres caractères doivent être imprimables. Entrée limitée à 128 KiB, requêtes de vérification à 512 KiB, entrée embarquée dans la requête à 128 KiB en JSON UTF-8 compact. Clés inconnues, clés JSON ou ID dupliqués, UTF-8 invalide, nombres JSON non entiers, formes invalides et entrées hors limites sont rejetés. Aucun mécanisme de nom de fichier, URL, import, shell ou réseau dans l'entrée. La CLI lit uniquement stdin et écrit stdout.

Chaque type demande trois champs. Seules comptent comme preuves les lignes commençant par le nom exact du champ en minuscules immédiatement suivi d'un deux-points ; enlever les espaces ASCII autour de la valeur restante. Les autres lignes sont ignorées. La grammaire minuscule est intentionnelle, pas une analyse du langage naturel :

| Type | Champs |
| --- | --- |
| invoice | date, currency, total_minor |
| order, inventory | date, item, quantity |

- date : date calendaire valide au format exact YYYY-MM-DD, sans supposer de paramètres régionaux.
- currency : exactement EUR, CHF ou USD ; les symboles comme $ nécessitent une revue.
- total_minor et quantity : entiers décimaux canoniques non négatifs de 0 à 999999999 inclus, sans séparateur, signe, zéro initial ni fraction. Aucun calcul, conversion ou déduction de devise.
- item : lettre ASCII majuscule suivie de 23 lettres ASCII majuscules, chiffres ou traits d'union au plus. Pas de reconnaissance de nom ni correspondance approximative.

L'extracteur renvoie `version: 1`, `human_review_required: true` et `records` dans l'ordre de première apparition. Chaque enregistrement possède son ID, type et un résultat pour chaque champ demandé, contenant `state`, `value` et `evidence`. Chaque ligne correspondante est incluse dans l'ordre des documents/lignes d'entrée : `document_id`, `line_start`, `line_end` (tous deux indexés à partir de 1, identiques dans cette grammaire à ligne unique) et le `text` original exact.

| État | Signification | Valeur |
| --- | --- | --- |
| missing | Aucune ligne correspondante | null |
| review | Une ligne correspondante est invalide ou ambiguë et moins de deux valeurs valides distinctes apparaissent | null |
| conflict | Deux valeurs valides distinctes ou plus apparaissent, même si d'autres lignes sont ambiguës | null |
| found | Toutes les lignes correspondantes s'accordent sur une seule valeur valide | Cette valeur |

Toutes les lignes justificatives identiques doivent être citées. Les lignes valides contradictoires priment sur review ; une preuve ambiguë ne fournit jamais de valeur. Zéro est un nombre valide, pas une absence. Une ligne hors grammaire n'est pas interprétée ; missing signifie absent *dans cette grammaire*, pas une preuve que le document réel est dépourvu du champ.

La vérification reçoit un objet contenant exactement `input` (enveloppe d'origine) et `result` (extraction proposée). Elle réénumère chaque ligne admissible de l'entrée fournie et compare le résultat canonique complet, y compris états, valeurs typées, liste complète des citations, ordre et indicateur de revue humaine. Elle rejette les fausses citations, les lignes justificatives/contradictoires omises, les étiquettes missing/conflict/review incorrectes, les valeurs inventées et le texte cité altéré. Une valeur found proposée citant seulement la première de deux lignes authentiques contradictoires échoue, même si cette citation est valide.

C'est une vérification déterministe de cohérence, non une authentification indépendante des sources : si l'entrée d'origine fournie et le résultat sont modifiés ensemble, elle n'établit pas la provenance. Conserver l'entrée originale séparément et faire vérifier l'exhaustivité et le contexte par une personne. La vérification emploie la même grammaire explicite que l'extraction ; les fixtures attendues rédigées indépendamment à la main et les tests négatifs contrôlent ce contrat. Elle ne résout pas les preuves contradictoires, n'établit pas l'auteur d'une ligne et ne valide pas des formats de documents arbitraires.

## Reproduire hors ligne

Depuis la racine du dépôt (bibliothèque standard Python 3 uniquement) :

```sh
cd labs/document-evidence
python3 --version
python3 -m unittest -v
python3 document_evidence.py extract < fixtures/input.json
python3 -c 'import json; print(json.dumps({"input": json.load(open("fixtures/input.json")), "result": json.load(open("fixtures/expected.json"))}))' | python3 document_evidence.py verify
```

L'extraction doit correspondre à la fixture JSON spécifiée à la main en tant qu'objet analysé ; la vérification doit afficher
`{"human_review_required":true,"verified":true}`. Codes de sortie :
0 pour extraction/résultat vérifié, 1 pour résultat proposé incohérent (avec `verified: false`), 2 pour entrée invalide (erreur JSON `invalid_input` ; erreurs d'usage argparse terminent aussi à 2). Aucune installation de dépendance ni réseau nécessaire.

Les 23 cas unittest couvrent la fixture de 12 documents, les attentes séparées, bornes d'entrée et JSON strict, sortie CLI déterministe et mutations de vérification, notamment preuve contradictoire omise, source/texte altérés, intervalle de lignes invalide, ID/clés dupliqués, faux états, dates/devises ambiguës et faux indicateur de revue. Qualifié localement sous Linux Python 3.12.16 et 3.13.5 (23/23 chacun). Aucune qualification Windows/macOS, OCR, document réel ou modèle revendiquée. Les tests CLI appellent seulement le point d'entrée Python local avec données synthétiques.

Les ajouts originaux, y compris les fixtures inventées, sont sous [MIT](../../LICENSE) ; aucune dépendance ou ressource tierce. Le laboratoire budgétaire est indépendant et inchangé.
