# Contribution guide / Guide de contribution

French, English or Russian welcome. Keep changes small and explain the use case.
Use synthetic or generated fixtures only. Do not paste real invoices, names, keys, private network details, or files from an employer or client. Do not import code or assets lacking redistribution rights.

Les contributions en français, en anglais ou en russe sont bienvenues. Limitez la taille des modifications et expliquez le cas d'usage.
Utilisez uniquement des données de test fictives ou générées. Ne publiez pas de vraies factures, de noms, de clés, de détails de réseaux privés ni de fichiers provenant d'un employeur ou d'un client. N'importez pas de code ni de ressources sans droit de redistribution.

## Fork workflow / Travailler depuis un fork

1. Fork the public repo on GitHub. Coordinate the scope in the relevant issue before starting.

   Créez un fork du dépôt public sur GitHub. Avant de commencer, convenez du périmètre dans le ticket concerné.
2. Use a recent Git (2.30 or newer for this SHA-256 repository). Replace `YOUR-USERNAME` with the owner of your fork. Clone your fork and create a branch:

   Utilisez un Git récent (2.30 ou ultérieur pour ce dépôt SHA-256). Remplacez `YOUR-USERNAME` par le propriétaire de votre fork. Clonez votre fork et créez une branche :

   ```sh
   git --version
   git clone https://github.com/YOUR-USERNAME/Forge-3967-Labs.git
   cd Forge-3967-Labs
   git switch -c docs/your-change
   git rev-parse --show-object-format
   git status --short
   ```

   The object format should be `sha256`. A fresh checkout should have an empty short status. Cloning requires access to the fork; the Python checks below can run offline once the checkout is available.

   Le format des objets doit être `sha256`. Un dépôt fraîchement cloné doit avoir un statut court vide. Le clonage nécessite l'accès au fork ; les contrôles Python ci-dessous peuvent s'exécuter hors ligne une fois le dépôt disponible.
3. Run the local Python checks below from the repository root. Add failing regression cases for changes in behavior.

   Exécutez les contrôles Python locaux ci-dessous depuis la racine du dépôt. Pour tout changement de comportement, ajoutez des cas de régression qui échouent avant la correction.
4. Update README/ROADMAP if relevant. Open a PR with motivation, scope, tests run, limitations and dependency/license changes. Record actual Git/Python versions, commands, expected and observed results, and any checks not run.

   Mettez à jour README/ROADMAP si nécessaire. Ouvrez une PR indiquant la motivation, le périmètre, les tests exécutés, les limites et les changements de dépendances/licences. Indiquez les versions réelles de Git/Python, les commandes, les résultats attendus et observés, ainsi que les contrôles non exécutés.
5. Keep all submitted contributions under the MIT terms; retain copyright and upstream attribution for any compatible dependencies. Use only your own authorized work.

   Soumettez les contributions sous les conditions de la licence MIT ; conservez les mentions de droits d'auteur et d'attribution en amont pour toute dépendance compatible. N'utilisez que vos propres travaux, que vous êtes autorisé à soumettre.

## Local Python checks / Contrôles Python locaux

The reference lab uses only Python 3's standard library. No package installation, account, credentials or external service is required for these checks. Use the existing synthetic fixture, not real financial records.

Le laboratoire de référence utilise uniquement la bibliothèque standard de Python 3. Ces contrôles ne nécessitent ni installation de paquets, ni compte, ni identifiants, ni service externe. Utilisez le fichier de test fictif fourni, pas de données financières réelles.

From the repository root / Depuis la racine du dépôt :

```sh
python3 --version
python3 -m unittest discover -s tests -v
python3 budget_lab.py examples/synthetic.json --years 1
python3 budget_lab.py examples/synthetic.json --years 3
```

The tests should pass. Each budget command prints JSON with a separate bucket per currency. Compare `known_total_minor` and `complete` with the table below; the CHF bucket also has `unknown_monthly: 1` at both durations.

Les tests doivent réussir. Chaque commande de calcul produit un JSON avec un groupe distinct par devise. Comparez `known_total_minor` et `complete` au tableau ci-dessous ; le groupe CHF contient également `unknown_monthly: 1` pour les deux durées.

| Years / Années | Currency / Devise | Known total (minor units) / Total connu (unités mineures) | `complete` |
| ---: | --- | ---: | --- |
| 1 | EUR | 18000 | true |
| 1 | CHF | 23000 | false |
| 3 | EUR | 30000 | true |
| 3 | CHF | 23000 | false |

The CHF total is incomplete because the monthly amount is unknown, not zero. All amounts are integer minor units; never combine EUR and CHF. This is a synthetic educational example, not a quote or financial service. See the [JSON contract](schemas/README.md).

Le total CHF est incomplet car le montant mensuel est inconnu : il ne faut pas l'interpréter comme un montant nul. Tous les montants sont des entiers en unités mineures ; n'additionnez jamais EUR et CHF. Il s'agit d'un exemple pédagogique fictif, ni d'un devis ni d'un service financier. Consultez le [contrat JSON](schemas/README.md).

The [README](README.md) describes optional raw CLI conformance checks, also using synthetic data. The native Rust implementation is a separate, optional path with its own pinned toolchain and dependencies ([Rust guide](rust/README.md)); building it is not required for the Python checks. WASM qualification is separate and pending ([roadmap](ROADMAP.md)). Passing Python tests alone does not prove Rust, WASM or cross-platform parity.

Le [README](README.md) décrit les contrôles facultatifs de conformité CLI sur octets bruts, également à partir de données fictives. L'implémentation Rust native constitue un parcours distinct et facultatif, avec ses propres versions d'outils et dépendances ([guide Rust](rust/README.md)) ; il n'est pas nécessaire de la compiler pour les contrôles Python. La qualification WASM est distincte et reste à faire ([feuille de route](ROADMAP.md)). La réussite des tests Python ne démontre pas à elle seule la parité Rust, WASM ou multiplateforme.

We welcome independent review and bug reproduction. No paid work, access rights, affiliation or merge is promised. Security concerns involving private or sensitive information should be reported via the official website contact route, not pasted into public issues.

Les revues indépendantes et les reproductions de bugs sont bienvenues. Aucun travail rémunéré, droit d'accès, lien d'affiliation ni aucune fusion ne sont garantis. Signalez tout problème de sécurité impliquant des informations privées ou sensibles via le contact du site officiel, sans les publier dans les tickets publics.

## Review gates / Critères de revue

- Preserve integer minor units, currency separation, known/unknown distinction.
  Préservez les unités mineures entières, la séparation des devises et la distinction entre montants connus et inconnus.
- No external calls required for the lab, no tracking or hidden network access.
  Le laboratoire ne doit nécessiter aucun appel externe, ni suivi ni accès réseau caché.
- Tests must cover boundaries, invalid state and expected results, not just happy paths.
  Les tests doivent couvrir les limites, les états invalides et les résultats attendus, pas seulement les cas nominaux.
- Document test limitations; a UI mockup is not production proof.
  Documentez les limites des tests ; une maquette d'interface ne prouve pas l'aptitude à la production.


<a id="ru"></a>
## Руководство по участию — русский

Мы приветствуем вклад на французском, английском или русском. Изменения должны быть небольшими; объясняйте сценарий применения. Используйте исключительно синтетические или сгенерированные тестовые данные. Не публикуйте реальные счета, имена, ключи, сведения о частных сетях, файлы работодателей или клиентов. Не добавляйте код и ресурсы, на распространение которых у вас нет прав.

### Работа с форком

1. Создайте форк публичного репозитория GitHub. Согласуйте объём задачи в соответствующем issue до начала работы.
2. Используйте актуальный Git (не ниже 2.30 для репозитория SHA-256). Замените `YOUR-USERNAME` именем владельца форка. Выполните команды клонирования, создания ветки и проверки формата объектов из раздела выше. Формат должен быть `sha256`, а короткий статус свежего репозитория — пустым. Для клонирования нужен доступ к форку; последующие проверки Python могут выполняться автономно.
3. Из корня репозитория выполните локальные проверки Python, перечисленные выше. При изменении поведения добавьте регрессионные тесты, которые до исправления завершаются ошибкой.
4. При необходимости обновите README/ROADMAP. В PR укажите мотивацию, объём, выполненные тесты, ограничения, изменения зависимостей и лицензий; приведите фактические версии Git/Python, команды, ожидаемые и полученные результаты, а также невыполненные проверки.
5. Вклад осуществляется на условиях MIT; сохраняйте авторство и уведомления о совместимых зависимостях. Предлагайте только собственную работу, которую вправе передавать.

### Локальные проверки Python

Эталонная лаборатория использует только стандартную библиотеку Python 3. Установка пакетов, учётная запись, секреты и внешний сервис не нужны. Используйте предоставленный синтетический fixture, а не реальные финансовые данные. Выполните команды из раздела Local Python checks выше без изменения синтаксиса. Тесты должны пройти. Каждая команда расчёта выдаёт JSON с отдельной группой по валюте. Сравните поля `known_total_minor` и `complete` с таблицей выше; CHF содержит также `unknown_monthly: 1` для обоих сроков. Сумма CHF неполна, поскольку размер ежемесячного платежа неизвестен, а не равен нулю. Все суммы представлены целыми числами в минимальных денежных единицах; EUR и CHF нельзя складывать. Это вымышленный учебный пример, а не коммерческое предложение и не финансовая услуга. См. [контракт JSON](schemas/README.md).

В [README](README.md) описаны необязательные проверки соответствия CLI по исходным байтам с синтетическими данными. Нативная реализация Rust — отдельный необязательный путь с зафиксированными инструментами и зависимостями ([руководство](rust/README.md)); её сборка не требуется для проверок Python. Проверка WASM выполняется отдельно, см. [дорожную карту](ROADMAP.md). Успех тестов Python сам по себе не доказывает соответствие Rust, WASM или разных платформ.

Мы приветствуем независимую проверку и воспроизведение ошибок. Оплата, права доступа, принадлежность к команде и слияние изменений не гарантируются. Вопросы безопасности, связанные с закрытой или чувствительной информацией, сообщайте через официальный сайт, не публикуйте их в открытых issue.

### Критерии проверки

- Сохранять минимальные денежные единицы, разделение валют и отличие известных значений от неизвестных.
- Лаборатория не требует внешних вызовов, отслеживания или скрытого сетевого доступа.
- Проверять граничные условия, недопустимые состояния и ожидаемые результаты, а не только успешные сценарии.
- Документировать ограничения; макет интерфейса не подтверждает готовность к эксплуатации.
