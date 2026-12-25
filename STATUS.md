# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r16](https://github.com/btwProjectStudio/tld-atlas/commit/9c96a0bc400c63cad3249946ff0ccb34755ee8ac) · `5168acee53c4ebab`**

[Инструкция](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Очередь](ROADMAP.md#ru) · [До r15 включительно](https://github.com/btwProjectStudio/tld-atlas/blob/598b3b06363ecb89fa740fcb6ca3e078825cd39a/STATUS.md)

- GitHub Pages обновлён с r15. В русском интерфейсе запрос lake → Озеро странника → два нажатия Enter вернули фокус исходной строке, затем Tab перешёл к Боковому озеру.
- При открытии места клавишей Enter фокус переходит на «Закрыть», а после закрытия возвращается на ту же строку. Удержание Enter не переключает карточку по кругу. Клавиша / и лупа используют уже раскрытый список.
- Chromium 158, программная отрисовка. В сравнении с r15 при 96 местах в выдаче и 18 повторных открытиях в каждой конфигурации медиана до следующего rAF снизилась со 186,95 до 22 мс при ширине 1366 и замедлении CPU в 4 раза. В эмуляции при ширине 390 она снизилась с 24,75 до 17,9 мс. Это вызов функции возврата, без времени ввода запроса и показа на экране. Замер проведён до двух поправок для удержания Enter и свёрнутой панели.
- В финальной сборке проверены три порции результатов, клавиатура и касания, два языка, 320, 390 и 1366 пикселей, переход в другой регион, возврат из карточки, Esc, маршруты, два журнала и обновление с r15. Автономная проверка охватила 22 региона, 143 кадра и пять сложностей. Физические телефоны и GPU ещё требуют проверки.
- Два варианта постоянных ориентиров между прохождениями представлены в ROADMAP.md. Личные метки по-прежнему раздельны.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · [r16](https://github.com/btwProjectStudio/tld-atlas/commit/9c96a0bc400c63cad3249946ff0ccb34755ee8ac) · `5168acee53c4ebab`**

[Instructions](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Next steps](ROADMAP.md#en) · [Through r15](https://github.com/btwProjectStudio/tld-atlas/blob/598b3b06363ecb89fa740fcb6ca3e078825cd39a/STATUS.md)

- Live GitHub Pages upgrade from r15 passed. With lake as the query, two Enter presses opened and closed the first place across regions and Tab moved to the next place.
- Enter on a place moves focus to Close. Closing the card with the keyboard restores the same row. Holding Enter no longer repeatedly opens and closes it. The / shortcut and magnifier reuse the expanded results.
- Chromium 158, software rendering, 96 places, 18 returns per configuration. Compared with r15, median time from calling the search return function to the next animation callback fell from 186.95 to 22 ms at 1366 px with 4× CPU throttling, and from 24.75 to 17.9 ms at 390 px in emulation. This excludes typing and physical display latency. Measurement preceded the held-key and collapsed-panel fixes.
- Final checks covered three batches, keyboard, touch emulation, RU and EN, 320, 390 and 1366 px, switching regions, returning from a card, Esc, routes, two journals and upgrade from r15. Offline coverage included 22 regions, 143 gallery images and five difficulties. Phones and hardware GPU testing remain open.
- ROADMAP.md describes two options for permanent landmarks. Personal pins remain separate per playthrough.

## SHA-256

```text
41f6e4c11106aa5bfb5f848b166b27b29af663a8547a358e075aa3364a7dd55f  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r16.html
791fe848dc7bb325497f5e96b634a07db20082d60d2e64200986378c009a1867  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r16.zip
```
