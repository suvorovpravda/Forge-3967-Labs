# JSON contract / Contrat JSON

Français / English · [Русский](README.ru.md)

The two Draft 2020-12 schemas use local references only. [Input](input.schema.json) describes the fixture file (an array, not a wrapper object). The CLI option `--years` is separate: 1 (default) or 3. [Output](output.schema.json) describes the JSON written on success. These schemas do not replace the strict parser or define a financial service.

Les deux schémas Draft 2020-12 utilisent uniquement des références locales. [Entrée](input.schema.json) décrit le fichier (un tableau, sans objet enveloppe). L'option CLI `--years` est séparée : 1 (par défaut) ou 3. [Sortie](output.schema.json) décrit le JSON produit en cas de succès. Les schémas ne remplacent pas le parseur strict et ne définissent pas un service financier.

## Input and parsing / Entrée et lecture

- A fixture has 0–1,000 rows; each has exactly `currency` (EUR/CHF), `kind` (one_time/monthly), and `minor` (integer 0–1,000,000,000 or null). Zero is known; null is unknown.
- The reference accepts at most 256 KiB (262,144 bytes) of UTF-8 JSON, rejects duplicate member names while parsing, and rejects booleans and non-integer numeric tokens for `minor` (including `1.0` and `1e0`) while validating rows. JSON Schema validates a parsed value: it rejects booleans and fractional values such as `1.5`, but treats integer-valued numbers like `1.0` as integers. It cannot see original byte length, encoding or duplicate members.
- Un fichier contient 0 à 1 000 lignes avec exactement les champs `currency` (EUR/CHF), `kind` (one_time/monthly) et `minor` (entier de 0 à 1 000 000 000 ou null). Zéro est connu ; null est inconnu.
- La référence accepte au plus 256 Kio (262 144 octets) de JSON UTF-8, refuse les clés en double lors de la lecture et, pour `minor`, les booléens et les nombres qui ne sont pas écrits sous forme d'entier (dont `1.0` et `1e0`) lors de la validation des lignes. Le schéma rejette les booléens et les fractions comme `1.5`, mais considère `1.0` comme un entier. Il ne voit ni les octets d'origine, ni l'encodage, ni les clés en double.

## Output invariants / Invariants de sortie

Only currencies present in the input occur in the output; empty input gives `{"years":1,"currencies":{}}` for the default. Per currency, sum known one-time and monthly minor units separately; count nulls by kind. The known total is `known_one_time_minor + 12 * years * known_monthly_minor`. `complete` is true exactly when both unknown counters are zero. Maximums follow from 1,000 rows: each known subtotal is at most 10^12, each unknown counter at most 1,000, and any three-year known total at most 36 * 10^12 (one-year at most 12 * 10^12). The schema checks individual bounds (including the year-dependent total ceiling) and the completeness flag, not the arithmetic, aggregate row count or correspondence with a particular input. Never combine currencies or replace unknowns with zero.

Seules les devises présentes en entrée figurent en sortie ; un tableau vide donne `{"years":1,"currencies":{}}` par défaut. Pour chaque devise, additionner séparément les montants connus (ponctuels et mensuels), puis compter les null par type. Le total connu vaut `known_one_time_minor + 12 * years * known_monthly_minor`. `complete` vaut true si et seulement si les deux compteurs d'inconnus sont nuls. Avec au plus 1 000 lignes, les sous-totaux connus sont bornés à 10^12, chaque compteur à 1 000 et le total connu à 36 * 10^12 sur trois ans (12 * 10^12 sur un an). Le schéma vérifie les bornes individuelles (dont le plafond du total selon la durée) et le drapeau de complétude, pas les calculs, le nombre global de lignes ou la correspondance avec l'entrée. Ne jamais additionner des devises distinctes ni remplacer les inconnues par zéro.

## Synthetic cases / Cas synthétiques

In the following table, `row` means `{"currency":"EUR","kind":"one_time","minor":0}`. Repetitions represent generated arrays, not literal JSON. S = input schema; P = Python fixture parser and estimate. In the last two rows, S does not apply.

Dans le tableau, `row` désigne `{"currency":"EUR","kind":"one_time","minor":0}`. Les répétitions représentent des tableaux générés. S = schéma d'entrée ; P = lecture et calcul Python. S ne s'applique pas aux deux dernières lignes.

| Case / Cas | Accepted by S/P | Rejected by S/P |
| --- | --- | --- |
| Array / Tableau | `[]`, 1,000 rows | `{}`, 1,001 rows |
| Fields / Champs | `[row]` | missing `minor`; extra `note` |
| Currency / Devise | EUR, CHF | USD |
| Kind / Type | one_time, monthly | weekly |
| Minor units / Centimes | 0, 1000000000, null | -1, 1000000001, true, 1.5, "10" |
| Years / Durée (CLI only) | 1, 3 | 0, 2 |
| Parser only / Parseur seul | UTF-8, unique names, integer token `1` | repeated name, `1.0`, `1e0`, invalid UTF-8, 262,145 bytes |

Output examples / Exemples de sortie :

- With `[row,{"currency":"EUR","kind":"monthly","minor":null}]`, year 1 produces `{"years":1,"currencies":{"EUR":{"known_one_time_minor":0,"known_monthly_minor":0,"unknown_one_time":0,"unknown_monthly":1,"known_total_minor":0,"complete":false}}}`. Changing `complete` to true, deleting any bucket field, setting `unknown_monthly` to 1001, or adding USD fails output schema validation.
- Avec la même entrée à 1 an, la sortie ci-dessus est valide. Mettre `complete` à true, supprimer un champ du groupe, mettre `unknown_monthly` à 1001 ou ajouter USD invalide le schéma de sortie.
- With 1,000 fully known monthly rows of 1,000,000,000 minor units in one currency, a one-year total of 12,000,000,000,000 is valid; increasing that total by 1 fails the output schema. The three-year total of 36,000,000,000,000 is valid. / Avec 1 000 lignes mensuelles connues de 1 000 000 000 centimes dans une devise, le total sur un an de 12 000 000 000 000 est valide ; ajouter 1 au total invalide le schéma. Le total sur trois ans de 36 000 000 000 000 est valide.
- With known one-time 1000 and monthly 50 in one currency, the reference returns 1600 for one year and 2800 for three. An incorrect total of 1601 can still fit the output schema; compare the result with the reference. / Avec 1000 ponctuels et 50 mensuels dans une devise, la référence donne 1600 sur un an et 2800 sur trois ans ; 1601 peut respecter le schéma, mais pas le calcul.

## Reproduce / Reproduire

From the repository root / Depuis la racine :

```sh
python3 -m unittest discover -s tests -v
python3 budget_lab.py examples/synthetic.json --years 1
python3 budget_lab.py examples/synthetic.json --years 3
```

Use an already-installed offline Draft 2020-12 validator such as jsonschema 4.26.0 for this optional development check. The reference itself still needs only Python's standard library; no packages or schemas are fetched by these commands. / Utiliser un validateur Draft 2020-12 déjà installé, par exemple jsonschema 4.26.0, pour cette vérification de développement facultative. La référence nécessite toujours uniquement la bibliothèque standard Python ; ces commandes ne téléchargent ni paquet ni schéma.

```sh
python3 - <<'PY'
import json
from pathlib import Path
from jsonschema import Draft202012Validator as V
from budget_lab import estimate

i, o = [V(json.loads(Path("schemas", n + ".schema.json").read_text()))
        for n in ("input", "output")]
for v in (i, o):
    V.check_schema(v.schema)
rows = json.loads(Path("examples/synthetic.json").read_text())
i.validate(rows)
for y in (1, 3):
    out = estimate(rows, y)
    o.validate(out)
    print(y, out["currencies"]["EUR"]["known_total_minor"],
          out["currencies"]["CHF"]["known_total_minor"],
          out["currencies"]["CHF"]["complete"])

# Check both currencies at the one-year and three-year limits.
for currency in ("EUR", "CHF"):
    rows = [{"currency": currency, "kind": "monthly", "minor": 10**9}] * 1000
    for y in (1, 3):
        out = estimate(rows, y)
        o.validate(out)
        bucket = out["currencies"][currency]
        assert bucket["known_total_minor"] == y * 12 * 10**12
        bucket["known_total_minor"] += 1
        assert not o.is_valid(out)
print("year limits: OK")
PY
```

Expected / Attendu :

```text
1 18000 23000 False
3 30000 23000 False
year limits: OK
```

The shared vectors merged for issue #2 are in `tests/fixtures/budget_vectors.json`; their `input.rows` is the fixture described here, with `input.years` supplied separately. The existing vector runner covers the reference's accepted and rejected inputs, including lexical/type differences outside schema validation. / Les vecteurs partagés de l'issue #2 sont dans `tests/fixtures/budget_vectors.json` ; `input.rows` correspond au tableau décrit ici, et `input.years` est fourni séparément. Leur test couvre les entrées acceptées et rejetées par la référence, y compris les différences lexicales/de type hors validation de schéma.
