# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r13](https://github.com/btwProjectStudio/tld-atlas/commit/30d82f10c27416ae20f1582fc4bccbe978d35d5a) · `e548ef2d802c8c20`**

[Как провести замер](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [История до r12](https://github.com/btwProjectStudio/tld-atlas/blob/59796472ad6970f63248f3bbf8571713b902a89a/STATUS.md)

- GitHub Pages завершил публикацию. При первом открытии со старым кэшем справка ещё показывала сборку 6. После перезагрузки подтверждена r13, замер на Загадочном озере прошёл. В облачном браузере за 8 с при двух нажатиях масштаба зафиксированы 459 интервалов, p95 16,7 мс, максимум 183,3 мс, три интервала более 50 мс. Двух событий ввода недостаточно для оценки отклика.
- «О карте» → «Проверить плавность». Две секунды покоя, затем восемь секунд для одного действия. Результат остаётся во вкладке, при скрытии страницы замер прекращается. Ограничения FPS нет. Номер в справке теперь берётся из сборки. У животных уточнена подпись численности.
- Chromium 158 прошёл обновление с r12 с двумя тестовыми журналами, автономный HTML, 22 региона, 143 кадра галереи, этажи и пять сложностей. Замер проверен на ширине 320 и 1366 пикселей. Расчёт интервалов для 60–240 Гц проверен синтетически.
- В 80 поворотах r12 пауза в 550 мс не повторилась. Причина остаётся открытой. Нужны трассировки на реальных ПК и телефонах с замером GPU. Следующая правка касается фокуса клавиатуры при раскрытии групп и выборе фильтров. Для Высокого луга проверить, что замеры по соседству не приписаны самой локации.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · [r13](https://github.com/btwProjectStudio/tld-atlas/commit/30d82f10c27416ae20f1582fc4bccbe978d35d5a) · `e548ef2d802c8c20`**

[How to run the check](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [History through r12](https://github.com/btwProjectStudio/tld-atlas/blob/59796472ad6970f63248f3bbf8571713b902a89a/STATUS.md)

- GitHub Pages deployment succeeded. The previously cached page still displayed build 6 on first open. After reload the live check confirmed r13 at Mystery Lake. Over eight seconds with two zoom clicks the cloud browser recorded 459 intervals, p95 16.7 ms, max 183.3 ms and three intervals above 50 ms. Two inputs are insufficient to estimate responsiveness.
- About the map → Check smoothness. Stay still for two seconds, then try one action for eight seconds. Results stay in the tab. Hiding the page cancels sampling. No FPS cap. The About screen reads the current build number. Wildlife abundance labels are now explicit.
- Chromium 158 passed the upgrade from r12 with two test journals, standalone HTML, 22 offline regions, 143 gallery images, floors and five difficulties. The check ran at 320 and 1366 px. Tests at 60–240 Hz used synthetic timestamps.
- The 550 ms stall did not recur in 80 turns on r12. Its cause is still open. Hardware traces including GPU load are pending. Next up are keyboard focus in filters and a check that nearby rope surveys stay separate from the High Meadow site.

## SHA-256

```text
6ea4a2bd50198c49ab479528e4ae84ce40118b876cf04e25710b725343816315  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r13.html
05fafa9c964d865e466b0e31e80bb85d66241a9182b4f69d60b8d1ab9ddd4e61  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r13.zip
```
