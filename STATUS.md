# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r15](https://github.com/btwProjectStudio/tld-atlas/commit/36251a2228cf8e2ca0a948cd0a4c5997eb29d7ea) · `7ef0a7f974de4233`**

[Инструкция](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Очередь](ROADMAP.md#ru) · [До r14 включительно](https://github.com/btwProjectStudio/tld-atlas/blob/688fd54197ba54d576f13f8e5e017432a8a47840/STATUS.md)

- На GitHub Pages проверены переход с r14, три значения у двух соседних мест и двойная смена направления Пепельный каньон ↔ Прибрежное шоссе клавишей Enter.
- При перестановке точек маршрута список троп и выбранная кнопка остаются на месте. Если маршрут уже нанесён, старая линия и параметр ссылки удаляются. Смена прохождения и вкладок журнала сохраняет фокус.
- У [Высокого луга](https://btwprojectstudio.github.io/tld-atlas/?lang=ru&region=ash-canyon&site=l304&point=l304&floor=0) появился отдельный блок для двух соседних мест. Сведения из 100 сохранений на «Незваном госте» версии 2.27 не приписаны лугу и не перенесены на другие сложности.
- Проверены стрелки, Home, Tab и Enter на ПК, сенсорная эмуляция 320 и 390 пикселей, два тестовых журнала, обновление с r14, автономный HTML, 22 региона, 143 кадра и пять сложностей.

### Замер смены направления

Chromium 158, 1366 × 768, программная отрисовка, CPU замедлен в 4 раза. По 40 программных нажатий «Поменять местами» без нанесённой линии. До следующего rAF медиана составила 92,25 → 23,5 мс, p95 121,6 → 31,7 мс. Перерисовки карты за 20 нажатий 20 → 0. В отдельном тесте после 200 операций и сборки мусора JS-куча составила 4,92 → 4,67 МиБ. Число узлов DOM в ходе каждой серии не росло. Физическая задержка дисплея, загрузка GPU и полная память процесса не измерены.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · [r15](https://github.com/btwProjectStudio/tld-atlas/commit/36251a2228cf8e2ca0a948cd0a4c5997eb29d7ea) · `7ef0a7f974de4233`**

[Instructions](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Next steps](ROADMAP.md#en) · [Through r14](https://github.com/btwProjectStudio/tld-atlas/blob/688fd54197ba54d576f13f8e5e017432a8a47840/STATUS.md)

- Live GitHub Pages checks passed the upgrade from r14, all three values at the two nearby sites and two swaps between Ash Canyon and Coastal Highway using Enter.
- Swapping endpoints preserves keyboard focus and the expanded local trails list. Changing a displayed route clears its line and URL parameter. Journal tabs and playthrough selection retain focus.
- The [High Meadow card](https://btwprojectstudio.github.io/tld-atlas/?lang=en&region=ash-canyon&site=l304&point=l304&floor=0) separates two nearby locations. Interloper v2.27 observations from 100 saves remain specific to those locations and that difficulty.
- Checks covered arrow keys, Home, Tab and Enter, touch emulation at 320 and 390 px, two test journals, upgrade from r14, standalone HTML, 22 regions, 143 gallery images and five difficulties.

### Route swap benchmark

Chromium 158, 1366 × 768, software rendering and 4× CPU throttling. Over 40 scripted swaps per build without a displayed line, median time to the next animation callback fell from 92.25 to 23.5 ms and p95 from 121.6 to 31.7 ms. Map paints per 20 swaps fell from 20 to zero. A separate 200-swap check measured 4.92 → 4.67 MiB of JS heap after garbage collection. DOM node counts stayed constant within each run. Physical display latency, GPU load and total process memory remain unmeasured.

## SHA-256

```text
8269645b524430ae68bce3c05f777b506b49cdc184e909e89013b0bcfc3c617d  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r15.html
61bb1b15c142834f951819d1b8db787be47199c06a4241985948b223c48e799d  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r15.zip
```
