# BPS MAPS · The Long Dark

[Русский](#ru) · [English](#en)

## RU

**26 декабря 2026 · Начинайте с [r8](#sha-256).** На [онлайн-карте](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) пока работает r5. Обе ревизии показывают игроку `v2.0.0 stable`. Для проверки версии смотрите `PACK.tag` в `build.js`.

| Где | Что находится | Как проверить |
| --- | --- | --- |
| `main` | Документация и загрузки [v1.0.0beta](https://github.com/btwProjectStudio/tld-atlas/releases/tag/v1.0.0beta) | [Документация до этой сводки](https://github.com/btwProjectStudio/tld-atlas/tree/8335f2ffb61005b02faebb604ca3aad7f3f57ff4). Бета и руководство Steam обновляются отдельно. |
| `gh-pages` | r5 · `679b7e8fc5923bb1` | [Коммит 0709a40](https://github.com/btwProjectStudio/tld-atlas/commit/0709a40f1d7c9071a535660da045a73e995821a2) · [Успешная публикация](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51835545774) |
| Архив разработки | r8 · `925ec1269ad881dd` | `BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r8.zip` в папке «01 · Текущая сборка». Внутри лежат `dist/`, `tools/`, `tests/`, `reports/`, `START.md`, `CHECKS.md` и `ROADMAP.md`. |

Резервная версия r6 · `d70ef4bf0e20f833` хранится отдельно. [Контрольные суммы r6](https://github.com/btwProjectStudio/tld-atlas/blob/de5ec0f4f4755b3332500ffe18931a3f357cedc9/STATUS.md#sha-256).

### С чего продолжить

1. Сверить ZIP r8 и метку. Сопоставление 47 файлов сайта с r5 повторять только при смене коммита сайта. [Предыдущие суммы и тесты r7](https://github.com/btwProjectStudio/tld-atlas/blob/55f4157c37d90b96b44178820ae465fcc29e32ab/STATUS.md#sha-256).
2. Исправить попадание находок с других сложностей в «Мои записи». Проверить нулевые значения и незавершённые осмотры. Исследовать задержки прокрутки списков на узком экране.
3. До публикации проверить физические устройства. Обновление сайта проводится отдельно. Верстак в Логове рыбака на r5 по ссылке пока не выделяется.

### Что уже проверено

**26 декабря · r8.** Кнопка «Следующая» обходит непроверенные точки текущей зоны без автоматических отметок. В Chromium 158 прошли переключение сложности, возврат на этаж, отмена галочки, перезагрузка, маршрут, поиск и смена языка. Проверены 1 407 точек и 514 карточек сравнения. Обновление локальной копии r5 до r8 в изолированном профиле сохранило журнал и фильтр. Проверены новый профиль и автономный кэш 143 кадров. Сверены 22 файла резервной копии.

**Замеры Chromium без GPU.** При 1920 × 1080, DPR 1,5, масштаб 2,6×, десять циклов поворота 0° → 43° → 0° после первой загрузки потребовали 20 запросов детализации на r6 и один на r7. Первая детализация на 43° заняла 1 187 и 1 049 мс. Медиана девяти повторов составила 1 300 и 80 мс. Отрисовка рельефа в r8 совпадает с r7. На r8 при эмуляции 390 × 844 и DPR 3 один проход прокрутки дал 56,4 FPS в «О карте», 59,5 в Логове рыбака, 47,5 в зданиях и 60 на контрольной странице. Все 21 замер и условия есть в CHECKS.md. Стабильные 60 FPS пока не достигнуты.

**26 декабря · r7.** В рабочем архиве 26 путей с 67 ориентирами. Для Логова рыбака и Широкого водопада сохранены только проверенные точки. Добавлены четыре наблюдения для хижины и Пещеры альпиниста. Ещё восемь результатов по пяти местам без подтверждённых координат вынесены в `areas-RU.csv` и `areas-EN.csv`. Исправлено пояснение о раскладках добычи. Варианты дальнейшего развития и критерии проверки записаны в `ROADMAP.md` внутри архива.

**Контроль сборки.** Повторная сборка дала идентичные ZIP и HTML. Сверены контрольные суммы, 143 кадра, 26 файлов JavaScript приложения и шесть пар таблиц. В Node.js проверены 484 пары регионов, 56 направлений переходов, 2 814 вариантов разметки точек и сохранение журнала из r5. Модель интерфейса сохранила выделение при смене сложности и видимый результат поиска при смене языка. Последующие проверки в Chromium приведены выше.

**Поворот.** В изолированном тесте рельефа и сетки в Node.js на холсте 1550 × 1005 при DPR 1,5 за 10 циклов 0° → 43° → 0° число запросов детализации с учётом исходного вида снизилось с 21 до 2. Медиана девяти повторных поворотов на 43° снизилась с 568,1 до 43,2 мс. Первая отрисовка заняла около 600 мс в обеих версиях. У 8 151 повторно использованного вида проверено покрытие всех углов. В браузере отдельно измерить задержку первого поворота и плавность при движении.

**26 декабря · контрольная r6.** В Chromium 158 при 1920 × 1080, DPR 1,5 и отключённом GPU медиана трёх прогонов составила 58,2 FPS в «О карте», 57,7 в Логове рыбака и 55,8 при движении на 43°. В отдельной серии восстановление детализации занимало около 1,32 с. Эти результаты нельзя напрямую сравнивать с тестом слоя в Node.js.

**25 декабря, по журналу испытаний.** В r6 убрали размытие под окнами и лишнюю перерисовку схем. Прокрутка в Chromium с программной отрисовкой дала 58,1–60 кадров/с в 24 сценариях. Из 2 880 интервалов 17 превысили 20 мс. При повороте карты на 43° при разрешении 1920×1080 результат составил 54,6 кадра/с. Цель в 60 кадров/с на всём маршруте остаётся открытой.

### Четыре направления работы

| Направление | Ближайшая проверка |
| --- | --- |
| Производительность | Замерить открытие и прокрутку «О карте», списков, этажей и фото на ПК, в Safari на iPhone и Chrome на Android. Записать время до первого кадра, P95 и максимум. |
| Карты | Сверить интерьер Логова рыбака по кадру от входа и переходы шахты в Зоне заражения. Сравнение с Code Red Crew лежит в `reports/BPS-MAPS-TLD-Review-r6.md`. |
| Интерфейс | Сохранить вход во все 22 региона без спойлеров, предупреждение «Все метки», возврат по Esc и позицию поиска. Проверить ссылки на этаж и точку, масштаб значков и сетку при повороте. |
| Наполнение | Схемы или наружные обходы есть в 344 из 633 карточек. У 23 зон есть собственные кадры. Проверить реальные этажи, двери и лестницы. Для 13 категорий собрано 343 значения по местам и 150 по регионам на «Незваном госте». По пяти сложностям отдельно учитывать версии игры, пустые осмотры, варианты добычи и встречи с животными. |

После каждой сборки обновлять здесь коммит сайта, метку сборки, результаты и ближайшую задачу. Сохранять HTML, ZIP и их SHA-256 вместе. Личные журналы и закрытые ссылки оставлять вне репозитория.

## EN

**26 December 2026 · Resume from [r8](#sha-256).** The [live map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) still runs r5. Both revisions display `v2.0.0 stable`. Use `PACK.tag` in `build.js` to identify a build.

| Location | Contents | Verification |
| --- | --- | --- |
| `main` | Documentation and downloads for [v1.0.0beta](https://github.com/btwProjectStudio/tld-atlas/releases/tag/v1.0.0beta) | [Documentation before this update](https://github.com/btwProjectStudio/tld-atlas/tree/8335f2ffb61005b02faebb604ca3aad7f3f57ff4). The beta and Steam guide have a separate release cycle. |
| `gh-pages` | r5 · `679b7e8fc5923bb1` | [Commit 0709a40](https://github.com/btwProjectStudio/tld-atlas/commit/0709a40f1d7c9071a535660da045a73e995821a2) · [Successful deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51835545774) |
| Development archive | r8 · `925ec1269ad881dd` | `BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r8.zip` in folder 01 contains `dist/`, `tools/`, `tests/`, `reports/`, `START.md`, `CHECKS.md` and `ROADMAP.md`. |

The previous r6 build · `d70ef4bf0e20f833` is retained separately. [r6 checksums](https://github.com/btwProjectStudio/tld-atlas/blob/de5ec0f4f4755b3332500ffe18931a3f357cedc9/STATUS.md#sha-256).

### Where to resume

1. Check the r8 archive and tag. Only compare the 47 live files again if the site commit changes. [Previous r7 checksums and results](https://github.com/btwProjectStudio/tld-atlas/blob/55f4157c37d90b96b44178820ae465fcc29e32ab/STATUS.md#sha-256).
2. Fix My records showing finds from other difficulty settings. Test zero counts, unfinished surveys and list scrolling at narrow widths.
3. Test physical devices before deployment. The live r5 build does not select the workbench at Angler’s Den via a direct link.

### Verification

**26 December · r8.** Next skips checked stops in the current area without logging any visits. Chromium 158 passed tests for difficulty, floor selection, undo, reload, routes, search, language, 1,407 stops and 514 comparison cards. A local r5 to r8 upgrade preserved the journal and filter. A clean profile and an offline cache with 143 images also passed. All 22 backup files were verified.

**Chromium without GPU.** At 1920 × 1080, DPR 1.5 and 2.6× zoom, ten 0° → 43° → 0° cycles after initial load took 20 detail requests in r6 and one in r7. The first turn took 1,187 and 1,049 ms respectively. The median for nine repeats was 1,300 and 80 ms. The r8 terrain code is unchanged from r7. In one r8 scroll test at 390 × 844 and DPR 3, About reached 56.4 FPS, Angler’s Den 59.5, the building list 47.5 and the static control 60. All 21 measurements are in CHECKS.md. Sustained 60 FPS remains open.

**26 December · r7.** The working build has 26 trails with 67 landmarks. The new Angler’s Den to Broad Falls walk shows the known endpoints only. Four observations cover the den and Climber’s Cave. Eight more results for five areas without confirmed coordinates appear separately in `areas-EN.csv` and `areas-RU.csv`. Loot layout counts are distinct from measured finds. See `ROADMAP.md` in the archive for options and acceptance criteria.

**Build checks.** Rebuilding reproduced the ZIP and HTML byte for byte. Verified checksums, 143 embedded images, 26 application JavaScript files and six bilingual table pairs. Node.js checks covered 484 region pairs, 56 directed connections, 2,814 inspection point renderings and migration of a sample r5 journal. A DOM model preserved the selected stop across difficulty changes and the visible search result across language changes. See subsequent Chromium results above.

**Rotation.** An isolated Node.js terrain and grid test used a 1550 × 1005 canvas at DPR 1.5. Ten 0° → 43° → 0° cycles including the first view needed 2 detail requests, down from 21. The median for nine repeat turns to 43° fell from 568.1 to 43.2 ms. The first turn took about 600 ms in both versions. All four viewport corners were checked in 8,151 accepted reuse cases. Browser latency and motion FPS need separate measurements.

**26 December · r6 baseline.** In Chromium 158 at 1920 × 1080, DPR 1.5 with GPU disabled, medians of three runs were 58.2 FPS in About, 57.7 at Angler’s Den and 55.8 during movement at 43°. A separate test measured about 1.32 s to restore detail. This is a different workload from the Node.js test above.

**25 December, archived test results.** The r6 build removed live background blur and redundant diagram redraws. Scrolling in software-rendered Chromium averaged 58.1–60 FPS across 24 scenarios. Of 2,880 intervals, 17 exceeded 20 ms. Rotating the map by 43° at 1920×1080 yielded 54.6 FPS. Sustained 60 FPS across the full route remains a target.

### Four areas of work

| Area | Next check |
| --- | --- |
| Performance | Measure opening and scrolling in About, lists, floors and photos on desktop, iPhone Safari and Android Chrome. Record time to first frame, P95 and maximum frame time. |
| Maps | Check Angler’s Den from the entrance and verify mine connections in Zone of Contamination. See the Code Red Crew comparison in `reports/BPS-MAPS-TLD-Review-r6.md`. |
| Interface | Preserve spoiler-free entry to all 22 regions, the All pins warning, Esc navigation and search position. Test floor and inspection links, marker size and grid alignment when rotating. |
| Content | Of 633 cards, 344 have diagrams or exterior surveys. Only 23 zones have zone-specific images. Verify actual floors, doors and stairs. Interloper data covers 13 categories with 343 site and 150 regional estimates. Track game builds, empty searches, loot variants and wildlife encounters separately across all five modes. |

After each build, update the live commit, build tag, results and next task here. Keep the HTML, ZIP and their SHA-256 values together. Keep private journals and restricted links outside the repository.

## SHA-256

```text
423ef222a90b839ff04167a68c4c4ddaa7c00018d53186a9fb7babb7648c4236  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r8.html
c652c382d9add6aed46c6f97edb81e3c4af97a3f009ca1e6784b825aab20aadf  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r8.zip
```
