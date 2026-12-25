# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r17](https://github.com/btwProjectStudio/tld-atlas/commit/a0625168d6dff118729e40220f5de716550cad3b) · `277522183612db50`**

[Инструкция](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Очередь](ROADMAP.md#ru) · [До r16 включительно](https://github.com/btwProjectStudio/tld-atlas/blob/8eb4edc8191e8f095db2335826ed45ba065f465b/STATUS.md)

- На GitHub Pages после штатного обновления с r16 проверены запрос l, переход End к тоннелю у Эстакады изобилия, открытие через Enter и возврат к той же строке.
- «Здания и пещеры» показывает по 24 результата. Список пополняется при прокрутке и по кнопке «Показать ещё». End на строке переносит к последнему объекту. Возврат из карточки восстанавливает запрос, фильтр и позицию.
- С r16 сверены порядок, названия и идентификаторы всех результатов для 11 сочетаний фильтров и запросов. На Загадочном озере доступны 323 объекта при открытии и 566 после ввода l с учётом других регионов. После 26 сдвигов и возврата смещение строки не превысило 0,313 пикселя.
- Chromium 158, программная отрисовка, по шесть наблюдений на версию и размер окна. Медиана до второго rAF при 1366 × 820 и замедлении CPU в 4 раза составила 165,15 → 95 мс при открытии, 230,4 → 67,05 мс при вводе l и 132,05 → 64 мс при выборе планов. В эмуляции 390 × 820 открытие заняло 33,9 → 33,4 мс, ввод l 38,25 → 33,4 мс. Замер первой порции сделан до поправки клавиши End. Физические дисплеи, телефоны и GPU не измерялись.
- Проверены автономный HTML, 22 региона, перенос двух тестовых журналов с r16, 143 кадра галереи, 1407 интерактивных точек и пять сложностей. SHA-256 ниже относятся к автономным файлам.

### Длинная прокрутка

В трёх сериях по 328 сдвигов до конца списка p95 интервала rAF равен 16,8 мс в обеих версиях. В r17 зарегистрировано 6 интервалов свыше 50 мс против 2 в r16, максимумы 233,2 и 116,6 мс соответственно. После смены фильтров и закрытия в третьей серии JS-куча выросла с 4,85 до 5,38 МиБ. Проверить добавление строк на ходу и освобождение содержимого скрытого окна. Причина отдельных пауз пока не определена.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · [r17](https://github.com/btwProjectStudio/tld-atlas/commit/a0625168d6dff118729e40220f5de716550cad3b) · `277522183612db50`**

[Instructions](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Next steps](ROADMAP.md#en) · [Through r16](https://github.com/btwProjectStudio/tld-atlas/blob/8eb4edc8191e8f095db2335826ed45ba065f465b/STATUS.md)

- Live Pages verification after upgrading from r16 covered query l, End, opening the last tunnel with Enter and returning to the same row.
- Sites & caves loads 24 results at a time when scrolling or choosing Show more. Press End on a result to reach the last site. Returning from a card restores the query, filter and position.
- All labels, IDs and ordering matched r16 across 11 combinations of filters and queries. Mystery Lake includes 323 entries on open and 566 after typing l, including other regions. After 26 scroll steps and a return, maximum row drift was 0.313 px.
- Chromium 158 software rendering, six observations per build and viewport. At 1366 × 820 with 4× CPU throttling, median time to the second animation callback fell from 165.15 to 95 ms on open, 230.4 to 67.05 ms on typing l and 132.05 to 64 ms on selecting Plans. At 390 × 820 in emulation, opening took 33.9 → 33.4 ms and typing l took 38.25 → 33.4 ms. First-batch timing preceded the End key fix. Physical displays, phones and GPU load remain untested.
- Checks covered standalone HTML, 22 regions, two test journals upgraded from r16, 143 gallery images, 1407 interactive stops and five difficulties. Checksums below cover the offline files.

### Sustained scrolling

Over three runs of 328 scroll steps, p95 was 16.8 ms in both builds. Six intervals exceeded 50 ms in r17 versus two in r16. Maxima were 233.2 and 116.6 ms respectively. After filtering and closing the dialog in the third run, sampled JS heap increased from 4.85 to 5.38 MiB. Check row insertion and releasing hidden dialog contents. The spikes have no confirmed cause yet.

## SHA-256

```text
5f0931e531fbfbbc10fda0df54111896bc8ba3496ebb32edada4043764d57f2f  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r17.html
ef9d8398e39c25d8d861fbfe39461fb9cd6695d2c0f74c7fd4074570ae7a31f7  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r17.zip
```
