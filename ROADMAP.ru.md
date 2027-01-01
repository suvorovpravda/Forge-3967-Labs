<h1 align="center">OFFICINA · Публичная дорожная карта</h1>
<p align="center"><strong>ПОЛЕЗНЫЕ КОМПОНЕНТЫ. ВОСПРОИЗВОДИМЫЕ ДОКАЗАТЕЛЬСТВА.</strong></p>
<p align="center"><code>MIT</code> · <code>Local-first</code> · <code>100 % синтетические данные</code> · <code>FR / EN / RU</code></p>
<p align="center"><a href="README.md">README</a> · <a href="https://github.com/suvorovpravda/FORUM">FORUM · публичная витрина</a> · <a href="#programme-en-cours">Задачи</a> · <a href="CONTRIBUTING.md">Как внести вклад</a> · <a href="https://github.com/suvorovpravda/Forge-3967-Labs/issues">Задачи GitHub</a></p>

> Русский перевод [оригинала FR/EN](ROADMAP.md), blob `0200c2a3c4bfa1ebb9524857b8ef8932b09afecf43b70d3f5092ce02d1f07881`. Датированные результаты и исходные схемы и команды сохранены; перевод не является новой проверкой.
> **Текущее состояние:** [FR / EN / RU](STATUS.md). Единый актуальный источник; датированные записи ниже исторические.

---

## 🧭 Краткий обзор

**31 декабря 2026 года.** OFFICINA — независимая публичная лаборатория Ardoise & Associés.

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

Схема: проверенная основа Rust и Python → квалификация WASM и платформ → расширения измерений и доказательств → новые лаборатории и открытые задачи.

<a id="programme-en-cours"></a>

## 🚀 Текущая программа

| Приоритет | Задача | Статус |
| :---: | :--- | :--- |
| P1 | [#7 · Воспроизведение](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7) | Windows/macOS: ожидаются независимые результаты |
| P1 | [#3 · Доступный мобильный интерфейс](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3) | Открыта |
| P1 | [#11 · Автономный WASM](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11) | [#19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19) — черновик, нужны исправления |
| P2 | [#14 · Измерения](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14), [#15 · Доказательства](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15) | Первые части интегрированы |
| P2 | [#20 · Зависимости и лицензии](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20) | Предложена |
| P3 | [#21 · Целостность файлов](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21) | Предложена |

**С чего начать:** выберите задачу, согласуйте работу в её обсуждении, выполняйте разработку автономно на синтетических данных, предоставьте результаты и ограничения. [Программа #22](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22).

> **Проверенное состояние:** восемь открытых задач, включая координацию, одна PR #19 в черновике; сообщается о 212 независимых проверках WASM и 15 граничных проверках ABI. Воспроизведение в браузере и обработка ошибок Rustup ещё предстоят. Никаких слияний без проверки.

## 📚 Подробности и доказательства

<details>
<summary><strong>Развернуть полную историческую дорожную карту</strong></summary>

<h1 align="center">Публичная дорожная карта</h1>

<p align="center"><strong>OFFICINA · Ardoise &amp; Associés</strong> · публичная локальная автономная лаборатория на синтетических данных</p>

<p align="center">
  <a href="#légende">Условные обозначения</a> ·
  <a href="#phases-et-priorités">Этапы</a> ·
  <a href="#état-mesuré-et-preuves">Измеренное состояние</a> ·
  <a href="#programme-actuel">Программа</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="README.md">README</a> ·
  <a href="CONTRIBUTING.md">Руководство</a>
</p>

---

<a id="légende"></a>

## 🔖 Условные обозначения статусов

Ardoise Forge Labs — публичное пространство вкладов Ardoise & Associés. Задачи этой дорожной карты относятся только к самостоятельной лаборатории на синтетических данных; внутренние системы и закрытые исследования отделены.

| Статус | Значение |
|---|---|
| ✅ **Выполнено** | Интегрировано и проверено с указанным доказательством (задача, PR или руководство). |
| 🧪 **Кандидат** | Работа предложена в PR, ещё не объединённом; до независимой проверки ничего не считается установленным. |
| ❔ **Не проверено** | Ещё не воспроизведено или не квалифицировано; не представляйте как установленный факт. |
| 📝 **Предложено** | Задача описана, но ещё не начата и не реализована. |

<a id="phases-et-priorités"></a>

## 🗺️ Этапы и приоритеты

```mermaid
flowchart LR
  P1["Phase 1 · Socle<br/>Foundation<br/>✅ fait / done"] --> P2["Phase 2 · Qualification<br/>WASM, Windows, macOS<br/>🧪 candidat, ❔ non vérifié"]
  P2 --> P3["Phase 3 · Mesure et preuves<br/>Measurement and evidence<br/>✅ premières tranches<br/>suite ouverte"]
  P3 --> P4["Phase 4 · Nouveaux laboratoires<br/>New labs #20, #21<br/>📝 proposés"]
```

Схема: этап 1 — основа (выполнен); этап 2 — квалификация WASM, Windows, macOS (кандидат и непроверенные случаи); этап 3 — измерения и доказательства (первые части выполнены, продолжение открыто); этап 4 — новые лаборатории #20, #21 (предложены).

| Этап | Приоритет | Содержание | Статус |
|---|---|---|---|
| 1. Основа | Завершён | Пример вымышленного бюджета, контракт JSON, общие векторы, нативное ядро Rust, соответствие CLI, двуязычное руководство. | ✅ Выполнено |
| 2. Квалификация | 1 | Автономный паритет WASM ([#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11)), воспроизведение Windows и macOS ([#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7)), доступный мобильный макет ([#3](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3)). | 🧪 Кандидат WASM (PR #19); ❔ Windows и macOS не проверены; 📝 #3 предложена |
| 3. Измерения и доказательства | 2 | Измерительный стенд ([#14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14)), вымышленные документальные доказательства ([#15](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15)), инвентаризация зависимостей и лицензий ([#20](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20)). | ✅ Первые части #14 и #15; продолжение открыто; 📝 #20 предложена |
| 4. Новые лаборатории | 3 | Целостность вымышленных наборов файлов ([#21](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21)). | 📝 Предложено |

<a id="état-mesuré-et-preuves"></a>

## ✅ Измеренное состояние и доказательства

Исторические формулировки ниже сохранены в оригинале; здесь приведён их перевод.

- [x] Независимый синтетический пример бюджета, локальные модульные тесты Python, лицензия MIT, руководство участника.
- [x] Публичная схема JSON и строгий контракт парсера ([#6](https://github.com/suvorovpravda/Forge-3967-Labs/issues/6)).
- [x] Общие синтетические тестовые векторы (`tests/fixtures/budget_vectors.json`) и средство запуска Python ([#2](https://github.com/suvorovpravda/Forge-3967-Labs/issues/2)).
- [x] Реализация Rust с теми же синтетическими векторами и ограниченной целочисленной арифметикой ([`rust/README.md`](rust/README.md), [#1](https://github.com/suvorovpravda/Forge-3967-Labs/issues/1)): квалификация macOS участником и независимая квалификация Linux завершены; воспроизведение Windows ([#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7)) предстоит.
- [ ] Паритет привязки WASM с публичным эталоном; без сети, детерминированные результаты ([#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11)).
- [ ] Необязательный самостоятельный доступный мобильный интерфейс: токены Elyx, клавиатурная навигация, явные обозначения валют.
- [x] Набор проверки соответствия необработанных данных Python CLI версии 1: 26 синтетических байтовых случаев, детерминированный отчёт JSON, независимая проверка с 11 мутациями ([PR #12](https://github.com/suvorovpravda/Forge-3967-Labs/pull/12)).
- [x] Независимый оракул с фиксированным seed и повторно используемый контракт адаптера CLI/отчёта ([PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13), [#4](https://github.com/suvorovpravda/Forge-3967-Labs/issues/4) закрыта): 188 случаев независимо квалифицированы на Python и настоящем нативном Rust/Linux закреплённой версии; WASM и Windows остаются отдельными этапами квалификации.
- [x] Французско-английское руководство по началу работы и воспроизводимая настройка Python ([#5](https://github.com/suvorovpravda/Forge-3967-Labs/issues/5), [PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16)): фактическое клонирование проверено с Git 2.56.1/SHA-256; 21 тест Python, 26/26 и 188/188 необработанных случаев корпуса и два задокументированных примера независимо проверены. Доступность — отдельная задача ([#3](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3)).
- [ ] Автономные воспроизводимые измерения производительности и ограничений ресурсов ([#14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14)); целевая производительность не обещана.
- [ ] Независимая учебная лаборатория локальных синтетических документальных доказательств и отказа от ответа при недостатке данных ([#15](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15)); никаких заявлений о реальной производительности OCR или LLM. Первая часть: [ограниченная лаборатория доказательств](labs/document-evidence/README.md), выдуманные данные и негативные тесты проверки; дальнейшая квалификация отдельна.
- [ ] Независимое воспроизведение Windows и macOS; Linux проверен ([#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7)).

Первоначальный [стенд измерения времени Python CLI](bench/README.md) для #14 охватывает три фиксированные нагрузки; библиотека, Rust, RSS и независимая проверка остаются отдельными.

### Как читать статусы

**На 31 декабря 2026 года.** Восемь открытых задач, включая координационную программу #22, и одна черновая PR (#19). Кандидат WASM не объединён: ожидаются исправление обработки ошибок [rustup](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19#issuecomment-8180895360) и независимое воспроизведение в браузере.

| Элемент | Статус | Доказательство |
|---|---|---|
| Основа Python, контракт JSON, векторы, двуязычное руководство | ✅ Выполнено | #6, #2, #5, [PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16) |
| Нативное ядро Rust | ✅ Выполнено на macOS (участник) и Linux (независимо); ❔ Windows | [`rust/README.md`](rust/README.md), [PR #10](https://github.com/suvorovpravda/Forge-3967-Labs/pull/10) |
| Соответствие CLI v1 и v2 | ✅ Выполнено на Linux | [PR #12](https://github.com/suvorovpravda/Forge-3967-Labs/pull/12), [PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13) |
| Паритет WASM | 🧪 Кандидат: [PR #19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19) в черновике, не объединена | [#11](https://github.com/suvorovpravda/Forge-3967-Labs/issues/11) |
| Независимое воспроизведение Windows и macOS | ❔ Не проверено | [#7](https://github.com/suvorovpravda/Forge-3967-Labs/issues/7) |
| Доступный мобильный макет | 📝 Предложено | [#3](https://github.com/suvorovpravda/Forge-3967-Labs/issues/3) |
| Измерительный стенд | ✅ Первая часть Python CLI ([PR #18](https://github.com/suvorovpravda/Forge-3967-Labs/pull/18)); продолжение открыто | [`bench/README.md`](bench/README.md), [#14](https://github.com/suvorovpravda/Forge-3967-Labs/issues/14) |
| Вымышленные документальные доказательства | ✅ Первая часть ([PR #17](https://github.com/suvorovpravda/Forge-3967-Labs/pull/17)); дополнительная квалификация отдельна | [`labs/document-evidence/README.md`](labs/document-evidence/README.md), [#15](https://github.com/suvorovpravda/Forge-3967-Labs/issues/15) |
| Инвентаризация зависимостей и лицензий | 📝 Предложено | [#20](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20) |
| Целостность вымышленных наборов файлов | 📝 Предложено | [#21](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21) |

<details>
<summary><strong>Публичные справочные цифры</strong></summary>

| Измерение | Значение | Источник |
|---|---|---|
| Нативные тесты Rust | 28, включая 24 общих вектора | [PR #10](https://github.com/suvorovpravda/Forge-3967-Labs/pull/10), [`rust/README.md`](rust/README.md) |
| Проверки паритета CLI | 28 | [PR #10](https://github.com/suvorovpravda/Forge-3967-Labs/pull/10) |
| Тесты Python | 21 | [PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13), [PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16) |
| Необработанный корпус v1 | 26 случаев, 11 мутаций | [PR #12](https://github.com/suvorovpravda/Forge-3967-Labs/pull/12) |
| Необработанный корпус v2 | 188 случаев (169 приняты, 19 отклонены), seed 3967, 16 групп строк, пять вариантов, две длительности | [README](README.md#laboratoires) |
| Хеш корпуса v2 | `c07d934c361274c19618c76cc4e5fb1668f110ce6c17de19988e7e12a6803b1d` | [README](README.md#laboratoires) |
| Квалифицированные версии | Python 3.12.16 и 3.13.5; Git 2.56.1/SHA-256 | [PR #13](https://github.com/suvorovpravda/Forge-3967-Labs/pull/13), [PR #16](https://github.com/suvorovpravda/Forge-3967-Labs/pull/16) |
| Документальные доказательства | 12 вымышленных документов, 23 теста | [`labs/document-evidence/README.md`](labs/document-evidence/README.md) |
| Измерительный стенд | 3 фиксированные нагрузки | [`bench/README.md`](bench/README.md) |

</details>

<details>
<summary><strong>Команды проверки</strong></summary>

Из корня репозитория, автономно, только стандартная библиотека Python.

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

Ожидаемые результаты примеров бюджета: см. таблицу в [руководстве участника](CONTRIBUTING.md). Успех тестов Python сам по себе не доказывает паритет Rust, WASM или разных платформ.

</details>

<a id="programme-actuel"></a>

## 📋 Текущая программа вкладов

Проверка [#19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19#issuecomment-8163371313) подтверждает независимое воспроизведение Node/WASM для 212 случаев и 15 границ ABI. Независимая проверка в реальном браузере и исправление тестового стенда ещё не квалифицированы; слияния нет.

- [#22 семь координируемых задач](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22): начните с независимого воспроизведения, доступного интерфейса и квалификации автономного WASM; затем измерения производительности и проверка документальных доказательств.
- [ ] [#20 локальная инвентаризация зависимостей и лицензий](https://github.com/suvorovpravda/Forge-3967-Labs/issues/20), предложенная учебная среда документации/безопасности с вымышленными данными, без автоматических загрузок.
- [ ] [#21 целостность синтетических наборов файлов](https://github.com/suvorovpravda/Forge-3967-Labs/issues/21), предложенная независимая учебная лаборатория, без реальных резервных копий и заявлений о подлинности.

Подробная таблица семи задач (потребность, результат, критерии приёмки, риск дублирования) находится в [README](README.md#missions-ouvertes).

Для каждого вклада требуются отдельная целевая ветка, воспроизводимые наблюдаемые результаты, негативные тесты и независимая проверка. Никакого доступа к другим репозиториям, автоматического слияния или развёртывания.

Сроки и обещания эксплуатации не подразумеваются. Все данные публичной лаборатории синтетические.

<a id="faq"></a>

## ❓ Часто задаваемые вопросы

<details>
<summary><strong>Как выбрать задачу?</strong></summary>

См. программу [#22](https://github.com/suvorovpravda/Forge-3967-Labs/issues/22) и [таблицу задач](README.md#missions-ouvertes). Для начинающих: #7 или #20. Оставьте комментарий в задаче, прежде чем начать.

</details>

<details>
<summary><strong>Можно ли внести вклад без программирования?</strong></summary>

Да: полезны отчёт о воспроизведении (#7), проверка документации, перевод или независимая повторная проверка.

</details>

<details>
<summary><strong>Какие данные можно использовать?</strong></summary>

Только вымышленные или сгенерированные данные. Не публикуйте настоящие счета, имена, ключи, сведения о закрытых сетях либо файлы работодателя или клиента. На снимках экрана не должно быть имён пользователей, личных путей или секретов.

</details>

<details>
<summary><strong>Как проходит проверка?</strong></summary>

Независимая проверка охватывает контракт, негативные тесты, безопасность входных данных, доступ к сети, зависимости и лицензии, воспроизводимость. Отклонения исправляются в той же PR. Автоматического слияния нет: решение принимает сопровождающий проекта.

</details>

<details>
<summary><strong>Оплачивается ли вклад?</strong></summary>

Нет. Оплачиваемая работа, права доступа, аффилированность и слияние не обещаются.

</details>

<details>
<summary><strong>Как сообщить о проблеме безопасности?</strong></summary>

О проблеме с частной или чувствительной информацией сообщайте через контакт на официальном сайте, не публикуя её в открытой задаче. См. [руководство участника](CONTRIBUTING.md).

</details>

<details>
<summary><strong>Какая лицензия?</strong></summary>

Оригинальный код публичного репозитория имеет лицензию [MIT](LICENSE). Сохраняйте уведомления об авторском праве и атрибуции совместимых зависимостей.

</details>

## OFFICINA — идентичность публичной лаборатории

**OFFICINA** — название публичной лаборатории Ardoise & Associés, исторически Ardoise Forge Labs. Репозиторий и его URL, лицензии, исторические ссылки, интерфейсы и доказательства вкладов остаются неизменными. Права на товарный знак не заявляются.

**Статус на 31/12/2026:** восемь открытых задач; [PR #19](https://github.com/suvorovpravda/Forge-3967-Labs/pull/19) в черновике, ожидаются исправления и независимая проверка. Новых результатов после последней проверки не заявлено.

</details>
