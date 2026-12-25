# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r14](https://github.com/btwProjectStudio/tld-atlas/commit/628912009483cfeb52a2b99377e585cd82b64faa) · `e98cdafa8c91eead`**

[Инструкция](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Очередь](ROADMAP.md#ru) · [До r13 включительно](https://github.com/btwProjectStudio/tld-atlas/blob/82372d37b9f9613c3632b9def0aa7cf20d0dc538/STATUS.md)

- На GitHub Pages проверены переход с r13 кнопкой обновления, номер 14 в справке и раскрытие и сворачивание «Инструментов и оружия» двумя нажатиями Enter без потери фокуса.
- Фокус сохраняется при раскрытии и сворачивании группы, выборе всей группы и переключении одной метки. Пройдены Enter, пробел, Tab, состояние переключателя и возврат к поиску в Chromium при ширине 1366, 390 и 320 пикселей. Узкие экраны и касания эмулировались.
- При DPR 1,25, 1,5 и 1,75 карта повторно использует подготовленный фрагмент текстуры. На семи проверенных коэффициентах цветовые каналы тестового фрагмента совпали с исходными. Ограничения FPS нет.
- Загадочное озеро, Chromium 158, программная отрисовка, 1920 × 1080, DPR 1,5. На 20 нажатий масштаба в каждой сборке интервалы rAF свыше 50 мс встречались 14 раз в r13 и 2 раза в r14. Медиана времени задач главного потока в окне наблюдения снизилась с 206 до 156,5 мс. До второго rAF те же 28 мс, JS-куча 8,35 МиБ в обоих случаях. Физические экраны, GPU и мобильные устройства требуют отдельного замера.
- Сохранены два тестовых журнала при обновлении с r13. Проверены автономная сборка, 22 региона, 143 кадра, пять сложностей, этажи и раздельный учёт двух замеров троса возле Высокого луга.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · [r14](https://github.com/btwProjectStudio/tld-atlas/commit/628912009483cfeb52a2b99377e585cd82b64faa) · `e98cdafa8c91eead`**

[Instructions](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Next steps](ROADMAP.md#en) · [Through r13](https://github.com/btwProjectStudio/tld-atlas/blob/82372d37b9f9613c3632b9def0aa7cf20d0dc538/STATUS.md)

- Live GitHub Pages verification passed the upgrade from r13 via the update button, build 14 in About and two Enter presses on the same filter group without losing focus.
- Filters keep focus when expanding or collapsing categories and switching a group or a single pin type. Enter, Space, Tab, toggle state and search focus passed in Chromium at 1366, 390 and 320 px. Narrow screens and touch were emulated.
- The map reuses a texture tile at DPR 1.25, 1.5 and 1.75. The test patch matched the original pixels at all seven tested ratios. No FPS cap.
- Mystery Lake, Chromium 158 software rendering, 1920 × 1080 at DPR 1.5, 20 zoom clicks per build. Intervals above 50 ms fell from 14 to 2. Median main thread task time per observation window fell from 206 to 156.5 ms. Median time to the second animation callback stayed at 28 ms and sampled JS heap at 8.35 MiB. Physical displays, GPU load and phones still need independent testing.
- Two test journals survived the r13 upgrade. Checks covered standalone HTML, 22 offline regions, 143 gallery images, five difficulties, floors and separate rope observations near High Meadow.

## SHA-256

```text
793a30d54cc6f8a3880f94251ace9773bf68bfe3fe8c3c2ea1315c6f39f905af  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r14.html
f0caa3401e8d757f39c2771715b28e5652e0cc031295ba67a8422212a80b2c3c  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r14.zip
```
