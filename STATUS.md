# BPS MAPS · The Long Dark

[Русский](#ru) · [English](#en)

## RU

**26 декабря 2026 · Начинайте с [r7](#sha-256).** На [онлайн-карте](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) пока работает r5. Обе ревизии показывают игроку `v2.0.0 stable`. Для проверки версии смотрите `PACK.tag` в `build.js`.

| Где | Что находится | Как проверить |
| --- | --- | --- |
| `main` | Документация и загрузки [v1.0.0beta](https://github.com/btwProjectStudio/tld-atlas/releases/tag/v1.0.0beta) | [Документация до этой сводки](https://github.com/btwProjectStudio/tld-atlas/tree/8335f2ffb61005b02faebb604ca3aad7f3f57ff4). Бета и руководство Steam обновляются отдельно. |
| `gh-pages` | r5 · `679b7e8fc5923bb1` | [Коммит 0709a40](https://github.com/btwProjectStudio/tld-atlas/commit/0709a40f1d7c9071a535660da045a73e995821a2) · [Успешная публикация](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51835545774) |
| Архив разработки | r7 · `aa9750f97f24adbc` | `BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r7.zip` в папке «01 · Текущая сборка». Внутри лежат `dist/`, `tools/`, `tests/`, `reports/`, `START.md`, `CHECKS.md` и `ROADMAP.md`. |

Резервная версия r6 · `d70ef4bf0e20f833` хранится отдельно. [Контрольные суммы r6](https://github.com/btwProjectStudio/tld-atlas/blob/de5ec0f4f4755b3332500ffe18931a3f357cedc9/STATUS.md#sha-256).

### С чего продолжить

1. Открыть ZIP r7 и сверить метку. Все 47 файлов сайта уже сверены с r5. Повторить сравнение, только если изменился коммит `gh-pages`. В `dist/` сборки r7 изменены 16 файлов относительно r5 и 12 относительно r6. Сохранить более поздние изменения, если они появятся.
2. В изолированном профиле проверить обновление с r5, включая автономный запуск, сохранение журнала и пустой профиль нового игрока. Сначала выполнить `tests/update7.py` для обеих версий приложения и `tests/turns.py` для r6 и r7. Команды для повторения есть в конце `CHECKS.md`.
3. Открыть [ссылку на верстак в Логове рыбака](https://btwprojectstudio.github.io/tld-atlas/?lang=ru&region=ash-canyon&point=l620&site=l620&floor=0&stop=28). На r5 открывается кровать. В r7 должна выделиться точка «Верстак» и сохраниться при смене сложности. После публикации проверить прямой переход и перезагрузку на обоих языках.

### Что уже проверено

**26 декабря · r7.** В рабочем архиве 26 путей с 67 ориентирами. Для Логова рыбака и Широкого водопада сохранены только проверенные точки. Добавлены четыре наблюдения для хижины и Пещеры альпиниста. Ещё восемь результатов по пяти местам без подтверждённых координат вынесены в `areas-RU.csv` и `areas-EN.csv`. Исправлено пояснение о раскладках добычи. Варианты дальнейшего развития и критерии проверки записаны в `ROADMAP.md` внутри архива.

**Контроль сборки.** Повторная сборка дала идентичные ZIP и HTML. Сверены контрольные суммы, 143 кадра, 26 файлов JavaScript приложения и шесть пар таблиц. В Node.js проверены 484 пары регионов, 56 направлений переходов, 2 814 вариантов разметки точек и сохранение журнала из r5. Модель интерфейса сохранила выделение при смене сложности и видимый результат поиска при смене языка. Реальные браузерные проверки r7 ещё предстоят.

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

**26 December 2026 · Resume from [r7](#sha-256).** The [live map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) still runs r5. Both revisions display `v2.0.0 stable`. Use `PACK.tag` in `build.js` to identify a build.

| Location | Contents | Verification |
| --- | --- | --- |
| `main` | Documentation and downloads for [v1.0.0beta](https://github.com/btwProjectStudio/tld-atlas/releases/tag/v1.0.0beta) | [Documentation before this update](https://github.com/btwProjectStudio/tld-atlas/tree/8335f2ffb61005b02faebb604ca3aad7f3f57ff4). The beta and Steam guide have a separate release cycle. |
| `gh-pages` | r5 · `679b7e8fc5923bb1` | [Commit 0709a40](https://github.com/btwProjectStudio/tld-atlas/commit/0709a40f1d7c9071a535660da045a73e995821a2) · [Successful deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51835545774) |
| Development archive | r7 · `aa9750f97f24adbc` | `BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r7.zip` in folder 01 contains `dist/`, `tools/`, `tests/`, `reports/`, `START.md`, `CHECKS.md` and `ROADMAP.md`. |

The previous r6 build · `d70ef4bf0e20f833` is retained separately. [r6 checksums](https://github.com/btwProjectStudio/tld-atlas/blob/de5ec0f4f4755b3332500ffe18931a3f357cedc9/STATUS.md#sha-256).

### Where to resume

1. Open the r7 archive and verify its build tag. All 47 live files already matched the r5 archive. Repeat the comparison only if the `gh-pages` commit changes. The r7 `dist/` directory changes 16 files relative to r5 and 12 relative to r6. Preserve any subsequent work.
2. In a clean browser profile, test the upgrade from r5, including offline startup, journal migration and an empty profile for a new player. Start with `tests/update7.py` on both app formats and `tests/turns.py` on r6 and r7. See the commands at the end of `CHECKS.md`.
3. Open the [workbench in Angler’s Den](https://btwprojectstudio.github.io/tld-atlas/?lang=en&region=ash-canyon&point=l620&site=l620&floor=0&stop=28). The r5 site selects the bed. The r7 build should select the workbench and keep it selected across difficulty changes. Check both languages after deployment and again after reloading.

### Verification

**26 December · r7.** The working build has 26 trails with 67 landmarks. The new Angler’s Den to Broad Falls walk shows the known endpoints only. Four observations cover the den and Climber’s Cave. Eight more results for five areas without confirmed coordinates appear separately in `areas-EN.csv` and `areas-RU.csv`. Loot layout counts are distinct from measured finds. See `ROADMAP.md` in the archive for options and acceptance criteria.

**Build checks.** Rebuilding reproduced the ZIP and HTML byte for byte. Verified checksums, 143 embedded images, 26 application JavaScript files and six bilingual table pairs. Node.js checks covered 484 region pairs, 56 directed connections, 2,814 inspection point renderings and migration of a sample r5 journal. A DOM model preserved the selected stop across difficulty changes and the visible search result across language changes. The r7 browser suite is pending.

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
d8aab7222c0bdb28a73f31280adfc8509c3d5f8397deb94b654ef4481637ab93  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r7.html
003dfff2dd6bf0718b7f48262c5563ef72f57df88230cae48c9969e7cdcf7a0e  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r7.zip
```
