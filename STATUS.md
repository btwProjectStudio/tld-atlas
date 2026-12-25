# BPS MAPS · The Long Dark

[Русский](#ru) · [English](#en)

## RU

**26 декабря 2026 · Начинайте с [r6](#sha-256).** На [онлайн-карте](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) пока работает r5. Обе ревизии показывают игроку `v2.0.0 stable`. Для проверки версии смотрите `PACK.tag` в `build.js`.

| Где | Что находится | Как проверить |
| --- | --- | --- |
| `main` | Документация и загрузки [v1.0.0beta](https://github.com/btwProjectStudio/tld-atlas/releases/tag/v1.0.0beta) | [Документация до этой сводки](https://github.com/btwProjectStudio/tld-atlas/tree/8335f2ffb61005b02faebb604ca3aad7f3f57ff4). Бета и руководство Steam обновляются отдельно. |
| `gh-pages` | r5 · `679b7e8fc5923bb1` | [Коммит 0709a40](https://github.com/btwProjectStudio/tld-atlas/commit/0709a40f1d7c9071a535660da045a73e995821a2) · [Успешная публикация](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51835545774) |
| Архив разработки | r6 · `d70ef4bf0e20f833` | `BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r6.zip` в папке «01 · Текущая сборка». Внутри лежат `dist/`, `tools/`, `tests/`, `reports/`, `START.md` и `CHECKS.md`. |

### С чего продолжить

1. Сравнить текущую ветку `gh-pages` с коммитом выше. На дату проверки все 47 файлов сайта совпали с архивом r5. В `dist/` сборки r6 изменены 14 файлов. Сохранить более поздние изменения, если они появятся.
2. Проверить обновление с r5, включая автономный запуск, сохранение журнала и пустой профиль нового игрока. Команды для повторения есть в конце `CHECKS.md`.
3. Открыть [ссылку на верстак в Логове рыбака](https://btwprojectstudio.github.io/tld-atlas/?lang=ru&region=ash-canyon&point=l620&site=l620&floor=0&stop=28). На r5 открывается кровать. В r6 должна выделиться точка «Верстак». После публикации проверить прямой переход и перезагрузку на обоих языках.

### Что уже проверено

**26 декабря.** Контрольные суммы исходных ZIP и HTML совпали с резервной копией. Пересборка со 143 кадрами дала побайтно идентичный HTML. Проверены синтаксис 26 файлов JavaScript, 484 пары регионов, 56 направлений переходов, 1 407 точек осмотра и соответствие идентификаторов в пяти парах таблиц. При проверке кода журнал из r5 сохранился, личные записи в ссылку не попали. Повторный запуск r6 в браузере остаётся открытой задачей.

**25 декабря, по журналу испытаний.** В r6 убрали размытие под окнами и лишнюю перерисовку схем. Прокрутка в Chromium с программной отрисовкой дала 58,1–60 кадров/с в 24 сценариях. Из 2 880 интервалов 17 превысили 20 мс. При повороте карты на 43° при разрешении 1920×1080 результат составил 54,6 кадра/с. Цель в 60 кадров/с на всём маршруте остаётся открытой.

### Четыре направления работы

| Направление | Ближайшая проверка |
| --- | --- |
| Производительность | Замерить открытие и прокрутку «О карте», списков, этажей и фото на ПК, в Safari на iPhone и Chrome на Android. Записать время до первого кадра, P95 и максимум. |
| Карты | Начать с высот, мостов, льда и пересечений троп Пепельного каньона. Сверить переходы шахты в Зоне заражения. Сравнение с Code Red Crew лежит в `reports/BPS-MAPS-TLD-Review-r6.md`. |
| Интерфейс | Сохранить вход во все 22 региона без спойлеров, предупреждение «Все метки», возврат по Esc и позицию поиска. Проверить ссылки на этаж и точку, масштаб значков и сетку при повороте. |
| Наполнение | Схемы или наружные обходы есть в 344 из 633 карточек. У 23 зон есть собственные кадры. Проверить реальные этажи, двери и лестницы. Для 13 категорий собрано 339 замеров по местам и 150 по регионам на «Незваном госте». По пяти сложностям отдельно учитывать версии игры, пустые осмотры, варианты добычи и встречи с животными. |

После каждой сборки обновлять здесь коммит сайта, метку сборки, результаты и ближайшую задачу. Сохранять HTML, ZIP и их SHA-256 вместе. Личные журналы и закрытые ссылки оставлять вне репозитория.

## EN

**26 December 2026 · Resume from [r6](#sha-256).** The [live map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) still runs r5. Both revisions display `v2.0.0 stable`. Use `PACK.tag` in `build.js` to identify a build.

| Location | Contents | Verification |
| --- | --- | --- |
| `main` | Documentation and downloads for [v1.0.0beta](https://github.com/btwProjectStudio/tld-atlas/releases/tag/v1.0.0beta) | [Documentation before this update](https://github.com/btwProjectStudio/tld-atlas/tree/8335f2ffb61005b02faebb604ca3aad7f3f57ff4). The beta and Steam guide have a separate release cycle. |
| `gh-pages` | r5 · `679b7e8fc5923bb1` | [Commit 0709a40](https://github.com/btwProjectStudio/tld-atlas/commit/0709a40f1d7c9071a535660da045a73e995821a2) · [Successful deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51835545774) |
| Development archive | r6 · `d70ef4bf0e20f833` | `BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r6.zip` in folder 01 contains `dist/`, `tools/`, `tests/`, `reports/`, `START.md` and `CHECKS.md`. |

### Where to resume

1. Compare the current `gh-pages` branch with the commit above. All 47 files matched the r5 archive on the review date. The r6 `dist/` directory changes 14 files. Preserve any subsequent work.
2. Test the upgrade from r5, including offline startup, journal migration and an empty profile for a new player. See the commands at the end of `CHECKS.md`.
3. Open the [workbench in Angler’s Den](https://btwprojectstudio.github.io/tld-atlas/?lang=en&region=ash-canyon&point=l620&site=l620&floor=0&stop=28). The r5 site selects the bed. The r6 build should select the workbench. Check both languages after deployment and again after reloading.

### Verification

**26 December.** SHA-256 values for the original ZIP and HTML matched the backup. Rebuilding with all 143 frames reproduced the HTML byte for byte. Checks covered syntax in 26 JavaScript files, 484 region pairs, 56 directed connections, 1,407 inspection points and matching IDs across five bilingual table pairs. A model test preserved a sample r5 journal and kept personal entries out of the link. A fresh browser run of r6 is pending.

**25 December, archived test results.** The r6 build removed live background blur and redundant diagram redraws. Scrolling in software-rendered Chromium averaged 58.1–60 FPS across 24 scenarios. Of 2,880 intervals, 17 exceeded 20 ms. Rotating the map by 43° at 1920×1080 yielded 54.6 FPS. Sustained 60 FPS across the full route remains a target.

### Four areas of work

| Area | Next check |
| --- | --- |
| Performance | Measure opening and scrolling in About, lists, floors and photos on desktop, iPhone Safari and Android Chrome. Record time to first frame, P95 and maximum frame time. |
| Maps | Start with elevation, bridges, ice and intersecting paths in Ash Canyon. Check the mine connections in Zone of Contamination. See the Code Red Crew comparison in `reports/BPS-MAPS-TLD-Review-r6.md`. |
| Interface | Preserve spoiler-free entry to all 22 regions, the All pins warning, Esc navigation and search position. Test floor and inspection links, marker size and grid alignment when rotating. |
| Content | Of 633 cards, 344 have diagrams or exterior surveys. Only 23 zones have zone-specific images. Verify actual floors, doors and stairs. Interloper data covers 13 categories with 339 site and 150 regional estimates. Track game builds, empty searches, loot variants and wildlife encounters separately across all five modes. |

After each build, update the live commit, build tag, results and next task here. Keep the HTML, ZIP and their SHA-256 values together. Keep private journals and restricted links outside the repository.

## SHA-256

```text
ff134ccee79f7b12e8cbf47f3b6aba5d13f2a6ca2184b4324bbc6f66658576b3  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r6.html
a652ee03174076ad42fbb39ce657daf42275a956cbf29e6494913078179d655d  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r6.zip
```
