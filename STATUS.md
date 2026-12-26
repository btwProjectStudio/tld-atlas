# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r21](https://github.com/btwProjectStudio/tld-atlas/commit/dbea08c3b62549dfe3138e6d9f8b5dfdb91aa905) · `3ac5f0cda63a9800`**

[Условия использования](LICENSE) · [Инструкция](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Очередь](ROADMAP.md#ru) · [История до r19](https://github.com/btwProjectStudio/tld-atlas/blob/6e1d11d88279e3f8e5193aaafa1f94f94094c834/STATUS.md)

### Что изменилось после r19

- В [GitHub Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51925816953) успешно завершились сборка и развёртывание r21. Обе r20 были локальными вариантами. На сайте проверены ссылка на верстак Логова рыбака, переход к столу без отметки в журнале, «Мои фото», номер сборки и ссылка на условия.
- Убраны прежняя галерея из 143 внешних кадров, её загрузчик, 495 значений по объектам и регионам, ещё шесть замеров по зонам и отдельные оценки спальников. После активации новой версии браузер очищает прежний кэш кадров этого сайта. Старые автономные архивы не меняются.
- «Мои фото» хранит изображения игрока на устройстве по зданиям и этажам, отдельно от экспорта журнала. Поиск учитывает завершённые осмотры. У каждого этажа и сложности свой счётчик. До трёх осмотров показаны числа без процента. Нет данных и ноль находок различаются.
- Заново нарисованы 39 значков интерфейса и 72 знака карты. Браузер использует системные шрифты. Доработаны открытие длинного списка, возврат к строке и диагностика длинных задач. Лимит кадров не установлен.
- Координаты 749 ориентиров и 6 669 меток, 29 записей о связях регионов и контуры остались прежними. [Происхождение данных](https://github.com/btwProjectStudio/tld-atlas/blob/gh-pages/SOURCES.md) по-прежнему требует проверки. Новых игровых замеров в этом цикле нет. Резервная копия содержит инструмент для внесения независимых наблюдений без перенумерации. Не подтверждены права на весь прежний набор и точность схем. Бета и Steam не менялись.

### Проверки r21

- В резервной копии сохранены 18 сценариев и журналы результатов. Все прошли. Проверены переход с r19 с двумя тестовыми профилями и отдельным пустым профилем, раздельные кэши, экспорт и импорт, защита от спойлеров, поворот 43°, Esc, поиск, фильтры, список зданий и все 22 региона без сети.
- RU/EN, 633 объекта, 679 зон, 6 790 открытий карточек на пяти сложностях, 1 407 остановок, 484 пары регионов, 257 категорий. Проверены сохранение и удаление собственных снимков, недоступное и переполненное хранилище. В сценарии со снимками нет внешних запросов. Это проверки программы на синтетических данных. Они не подтверждают наличие предметов в игре.
- Chromium 158, программная отрисовка, 8 размеров окна от 320 × 568 до 1920 × 1080 для проверки компоновки. Для восьми повторных действий каталога в одном прогоне медиана до второго вызова браузера составила 35,4 мс при ширине 1366 и замедлении CPU ×4, 33,75 мс при ширине 390 без замедления. Устройства, экраны и аппаратный GPU не измерялись.
- Перед выпуском проверена резервная копия r19. Новый ZIP с исходным кодом, тестами и журналами, автономный HTML и контрольные суммы сохранены отдельно. Публичный архив беты не заменялся.

### Что изменилось от r6 до r19

В r6 уже были 22 региона, 679 зон, 257 категорий, 1 407 точек осмотра, ссылки на точку, журнал и защита от спойлеров. Сборка r6 оставалась локальной. По итогам ночных изменений сайт дошёл до [r19](https://github.com/btwProjectStudio/tld-atlas/commit/b6b58b50ddaea3e9faa06b2150c315958f4c9168).

- r7–r8. Смена сложности сохраняет этаж и выбранную точку, смена языка сохраняет видимую строку. Исправлен поворот 168 значков на 56 схемах. Добавлены два ориентира от Логова рыбака к Широкому водопаду и переход к следующей непроверенной точке.
- r9–r12. Ускорен поиск, устранён скачок списка при возврате из другого региона. При повороте карта пропускает лишнее построение слоя, если он не даст лучшей детализации. Уточнены места осмотра в Пепельном каньоне.
- r13–r16. Появилась локальная проверка плавности. Доработаны масштабирование, фильтры, клавиатура и обмен начальной и конечной точек маршрута. При повторном открытии поиска используется сохранённый список.
- r17–r19. Список зданий выводится по 24 строки, работает End и возврат к выбранной строке. Закрытое окно освобождает элементы списка. Повторный выбор того же фильтра каталога не создаёт строки заново. Исправлены подсказки для Главного ангара и маяка. Удалены сведения о вариантах раскладок Логова рыбака.

Замеры отдельных изменений сохранялись в CHECKS.md сборки r19. В тесте ввода lake при замедлении CPU ×4 отклик сократился с 348,9 до 79,2 мс между r9 и r10. При 20 нажатиях масштаба число интервалов свыше 50 мс уменьшилось с 14 до 2 между r13 и r14. При прокрутке списка зданий на замедленном профиле таких интервалов стало 17 вместо 109 из 656 между r17 и r18. Без замедления число выросло с одного до четырёх. Это разные тесты. Единого сравнения FPS r6 и r19 на физическом экране нет.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · [r21](https://github.com/btwProjectStudio/tld-atlas/commit/dbea08c3b62549dfe3138e6d9f8b5dfdb91aa905) · `3ac5f0cda63a9800`**

[Terms of use](LICENSE) · [Instructions](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Next steps](ROADMAP.md#en) · [History through r19](https://github.com/btwProjectStudio/tld-atlas/blob/6e1d11d88279e3f8e5193aaafa1f94f94094c834/STATUS.md)

### Changes since r19

- [GitHub Pages deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51925816953) succeeded. Both r20 variants were local. The live checks covered the workbench link, moving to the table without marking it checked, My photos, the build number and the terms link.
- Retired the 143-image external gallery and loader, 495 site and regional values, six area samples and additional bedroll estimates. Activation retires this site's old image cache. Prior standalone copies are unchanged.
- My photos stores player images locally by building and floor. Journal exports exclude photos. Search uses completed inspections. Frequencies are separated by floor and difficulty. Fewer than three inspections show counts only. Unmeasured and zero-hit results are distinct.
- Redrew 39 interface icons and 72 map symbols. System fonts replace the embedded fonts. Updated long-list navigation and local performance diagnostics. No frame rate cap.
- The 749 landmarks, 6,669 pins, 29 connection records and terrain remain unchanged. [Data provenance](https://github.com/btwProjectStudio/tld-atlas/blob/gh-pages/SOURCES.md) remains under review. The private backup includes a staging tool for independent measurements with stable IDs. No new in-game measurements in this cycle. Rights to the full earlier data set and exact diagram accuracy remain unconfirmed. The beta and Steam were unchanged.

### r21 verification

- All 18 test scripts passed. The private backup includes the logs. Coverage includes upgrading two r19 test profiles, a separate empty profile, cache isolation, export and import, spoiler controls, 43° camera rotation, Esc, search, filters, list navigation and all 22 regions offline.
- Both languages, 633 sites, 679 zones, 6,790 card openings across five presets, 1,407 stops, 484 region pairs and 257 categories. Synthetic photo tests covered persistence, deletion, denied storage and quota failures with no outgoing requests. These tests check software behavior and cannot verify in-game locations.
- Chromium 158, software rendering, eight viewport sizes from 320 × 568 through 1920 × 1080. For eight repeated catalogue actions in one run the median time to the second animation callback was 35.4 ms at 1366 with 4× CPU throttling and 33.75 ms at 390 without throttling. Physical devices, high-refresh panels and hardware GPU performance remain untested.
- Verified r19 backup before deployment. Saved a private r21 ZIP with code, tests and logs, standalone HTML and checksums. The public beta archive is unchanged.

### Changes from r6 through r19

The local r6 already included 22 regions, 679 zones, 257 categories, 1,407 inspection stops, deep links, journal and spoiler controls. [r19](https://github.com/btwProjectStudio/tld-atlas/commit/b6b58b50ddaea3e9faa06b2150c315958f4c9168) was deployed.

- r7–r8 retained floor and stop across preset changes and the visible row across languages. Fixed rotation of 168 symbols on 56 diagrams. Added a pair of landmarks from Angler’s Den to Broad Falls and a next-unchecked-stop control.
- r9–r12 improved search, preserved list position on return from a different region and skipped redundant redraws during rotation. Refined Ash Canyon locations.
- r13–r16 added a local smoothness check and improved zoom, filters, keyboard controls, route reversal and reopening search results.
- r17–r19 introduced groups of 24 sites, End and return to the selected row. Closing the list frees its rows. Repeating the same catalogue filter avoids rebuilding the rows. Corrected hangar and lighthouse hints and removed Angler’s Den layout-selection data.

Archived measurements in the r19 CHECKS.md cover separate changes. On a 4× throttled CPU, typing lake went from 348.9 to 79.2 ms in r9–r10. Over 20 zoom actions, intervals above 50 ms fell from 14 to 2 in r13–r14. In r17–r18, scrolling buildings with throttling reduced such intervals from 109 to 17 in 656. Without throttling the count increased from one to four. No unified r6 versus r19 physical-display FPS comparison was performed.

## SHA-256

```text
05ccb39820d0f87895ad557e122cbca8402ab8e6517aa165a78d75d96278617a  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r21.html
965f50295ede92ad98fc1a02aa82efce3f4c18a951388a99d1f4f777b83f4ce8  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r21.zip
```
