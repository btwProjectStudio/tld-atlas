# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r19](https://github.com/btwProjectStudio/tld-atlas/commit/b6b58b50ddaea3e9faa06b2150c315958f4c9168) · `8a4c3e2dd627311b`**

[Условия использования](LICENSE) · [Инструкция](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Очередь](ROADMAP.md#ru) · [До r18 включительно](https://github.com/btwProjectStudio/tld-atlas/blob/7eaf032b4edc2315564a9fe8f2e15493c514819d/STATUS.md)

- По обращению авторов сторонней карты в r19 удалены сведения о вариантах раскладок Логова рыбака, производные строки RU/EN CSV и ссылки на эти данные. Сохранены отдельно атрибутированные наблюдения Kycko: 17/100 поисков с монтировкой и 100/100 со спичками на «Незваном госте», версия игры 2.27. Для остальных четырёх сложностей замер неизвестен. Проверка не устанавливает происхождение всех карт/изображений; историю Git, прежние дистрибутивы и Steam не меняли.
- Каталог: при восьми повторных эквивалентных действиях пересоздание строк 8 → 0. Chromium 158, headless, GPU отключён, 1366×820 RU CPU ×4: медиана синхронной обработки 38,95 → 0,85 мс, до второго rAF 113,85 → 34,15 мс. 390×820 EN без замедления: 5,95 → 0,25 мс и 33,85 → 33,9 мс. По 24 действия на сценарий, одинаковые строки, фокус и журнал. Это не FPS реального устройства и не время вывода кадра.
- Исправлено название рецепта «Камбер» в Главном ангаре; подсказка о доске объявлений маяка доступна с любого этажа, точный этаж не назначен. Сохранены идентификаторы зон и точек.
- PASS: миграция двух профилей r18, прямые ссылки, Esc, поворот 43°, каталог, фильтры, возврат, язык, галерея из 143 изображений, 1407 точек, пять сложностей, 22 региона офлайн, 16 быстрых повторных открытий. ZIP и автономный HTML проверены SHA-256, три файла сохранены в резервной папке BPS MAPS в Library; сырые измерения и сценарии в ZIP.
- GitHub Pages [развёртывание](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51919110443) завершилось успешно. В браузере проверены прямая ссылка Логова рыбака, таблица монтировки, штатное предложение обновления и переход из r18 на сборку 19.
- Следом: более широкий аудит прав и источников, ответ на обращение (черновик до согласования), длинные списки End/возврат, реальные GPU/дисплеи/телефоны. Бета, руководство Steam и платежи не изменены.

### Локальная r20 · `3d460ef8aaa31805` · не опубликована

- End/возврат в списке зданий: Chromium 158, 1366×820 RU, CPU ×4, GPU отключён, 566 строк, по шесть прогонов r19/r20/r20/r19. Медиана до второго rAF: End 285,5 → 121,5 мс; открытие последней карточки 75 → 58,5 мс; возврат 317 → 120 мс. Один End 301 мс. Это не физическая задержка вывода. Проверены 11 фильтров/запросов, 9 возвратов в середину и Tab, отклонение ≤1 CSS px.
- Добавлена локальная диагностика интервалов относительно медианы покоя, ввода до rAF и длинных задач при поддержке API. Уточнены семь подсказок к рецептам RU/EN, не назначены неподтверждённые этажи и координаты. Полная оговорка о независимом фан-проекте. Интеграционные тесты, миграция двух профилей r19 и 22 региона офлайн — PASS. Исходная дельта, сырые измерения, точка продолжения и SHA-256 сохранены отдельно в Library, новая публичная упаковка не создана.
- Более широкий аудит выявил неустановленный объём разрешений на наследованную геометрию, сторонние изображения и компиляции данных. Нужно проверить источники и условия использования, включая [правила Hinterland](https://www.hinterland.com/innovation-and-intellectual-property-rights). До решения не распространяем новую сборку. Опубликованная r19, бета, руководство Steam и текущие способы поддержки остаются без изменений.

### Проверенная локальная альтернатива r20 со ссылками · `e5f2954f1f617d5c`

- Отдельный вариант без загрузки, кэширования и встраивания сторонних кадров, сохраняет страницы источников, подписи и зоны. Реестр: 143 уникальных URL, 113 исходных страниц, 479 привязок к 173 карточкам; факт атрибуции не подтверждает разрешение. Старые кэши или архивы не удаляются.
- Chromium headless, 320 RU и 1366 EN: проверены все 479 связей в каждой локали, без внешних запросов; сохранены фокус и журнал; 22 региона офлайн; семь рецептов и 1407 точек осмотра. Частная дельта, CSV-реестр и SHA-256 сохранены отдельно. Это не решение прав на наследованную геометрию, наборы данных и другие ресурсы. Публикация остаётся на паузе, r19 работает без изменений.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · [r19](https://github.com/btwProjectStudio/tld-atlas/commit/b6b58b50ddaea3e9faa06b2150c315958f4c9168) · `8a4c3e2dd627311b`**

[Terms of use](LICENSE) · [Instructions](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Next steps](ROADMAP.md#en) · [Through r18](https://github.com/btwProjectStudio/tld-atlas/blob/7eaf032b4edc2315564a9fe8f2e15493c514819d/STATUS.md)

- Following a request from the authors of another map, r19 removed the Angler’s Den layout-selection data, the derived RU/EN CSV rows and links to those data. Separately attributed Kycko v2.27 Interloper observations remain: 17/100 prybar searches and 100/100 matches searches. No sample for the other four difficulties. This audit does not establish the provenance of every map/image; Git history, earlier distributions and Steam remain unchanged.
- Catalogue: eight equivalent repeated actions recreated rows 8 → 0 times. Headless Chromium 158, GPU disabled, 1366×820 RU, 4× CPU throttling: median synchronous processing 38.95 → 0.85 ms; second rAF 113.85 → 34.15 ms. At 390×820 EN, no throttling: 5.95 → 0.25 ms and 33.85 → 33.9 ms. 24 actions per scenario; matching rows, focus and journal. Not physical-device FPS or display latency.
- Camber Flight Porridge named in the Main Hangar hint; the Lonely Lighthouse noticeboard hint remains available on all floors without assigning an unconfirmed floor. Zone and stop IDs retained.
- PASS: two r18 profiles migrated, deep links, Esc, 43° camera, catalogue, filters, return, language, 143 gallery images, 1407 stops, five difficulties, all 22 regions offline, 16 rapid reopens. ZIP and standalone HTML checksum-verified; three Library backup files saved in BPS MAPS. Raw measurements and scripts included in ZIP.
- GitHub Pages [deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51919110443) succeeded. Live browser verified Angler's Den deep link, prybar table, update prompt and transition from r18 to build 19.
- Next: broader rights and provenance audit, prepare factual reply for review, long-list End/return, real GPU/displays/phones. Beta, Steam guide and payments unchanged.

### Local r20 · `3d460ef8aaa31805` · not deployed

- Building list End/return: Chromium 158, 1366×820 RU, CPU throttled 4×, GPU disabled, 566 rows, six trials each in r19/r20/r20/r19 order. Median to second rAF: End 285.5 → 121.5 ms; open last card 75 → 58.5 ms; return 317 → 120 ms. One End took 301 ms. Not physical display latency. 11 filter/query checks and 9 mid-list returns with Tab, drift ≤1 CSS px.
- Local diagnostics add intervals relative to the idle median, input-to-rAF and long tasks when supported. Seven RU/EN recipe hints clarified without unconfirmed floor or coordinate placement. Full independent-fan-project notice. Integrated checks, two r19 test profiles upgraded and 22 regions offline — PASS. Source delta, raw measurements, checkpoint and SHA-256 saved privately in Library; no new public package produced.
- Wider provenance review found undocumented permission scope for inherited geometry, third-party images and data compilations. Review sources and conditions, including [Hinterland's guidelines](https://www.hinterland.com/innovation-and-intellectual-property-rights). New distribution paused pending resolution. Published r19, beta, Steam guide and existing support methods unchanged.

### Tested local r20 link-only alternative · `e5f2954f1f617d5c`

- A separate variant keeps source page links, captions and zones without loading, caching or embedding third-party screenshots. Inventory: 143 unique URLs, 113 source pages, 479 bindings to 173 cards; attribution is not proof of permission. Legacy caches or archives are not removed.
- Headless Chromium, 320 RU and 1366 EN: all 479 bindings in each locale checked, no external requests; focus and journal preserved; 22 regions offline; seven recipes and 1407 inspection stops. Private delta, CSV inventory and SHA-256 saved separately. This does not resolve rights to inherited geometry, data sets or other assets. Distribution remains paused; published r19 unchanged.

## SHA-256

```text
ca2b23b40a9b52db3f17097bceb5a5dfb8a69bb1846bcbc7c4f3b79c1305b906  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r19.html
906a6cce2c06c05d142bb5343a51d029e98101132ac48a1658324c439585a2a5  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r19.zip
```
