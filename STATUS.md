# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r18](https://github.com/btwProjectStudio/tld-atlas/commit/3319b565e7b812364dd64600fffbed5cb3a21890) · `0e482a320aff0ce5`**

[Инструкция](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Очередь](ROADMAP.md#ru) · [До r17 включительно](https://github.com/btwProjectStudio/tld-atlas/blob/0d5e80388d12633a4a5468e9f74af6e4571f76d9/STATUS.md)

- В «Зданиях и пещерах» строки по-прежнему добавляются по 24. Для прокрутки убран повторный расчёт видимости каждой строки. При переходе к концу списка сохранена отложенная отрисовка. После закрытия окна список освобождается. Кэш хранит до 48 строк.
- Chromium 158 с программной отрисовкой, 1366 × 820. По два прохода через 566 зданий по запросу l. С замедлением CPU ×4 число интервалов между кадрами дольше 50 мс снизилось со 109 до 17 из 656. Без замедления таких интервалов было 1 и 4, самые длинные заняли 166,7 и 100 мс. После смены фильтров и закрытия окна число узлов вернулось к исходным 757 вместо 1069. Средний объём занятой памяти JS без замедления составил 5,55 и 5,15 МБ.
- При замедлении ×4 медиана до второго вызова requestAnimationFrame для End выросла с 349 до 387 мс, для ввода l с 69,8 до 100,8 мс. Возврат из последней карточки занял 336 и 257 мс. По три повтора, нагрузка менялась. Нужны замеры на физических устройствах, включая GPU и дисплеи 60–240 Гц.
- Проверены две миграции тестовых профилей с r17, 16 быстрых повторных открытий, 11 комбинаций фильтров и поиска при трёх размерах окна, 143 кадра галереи, 1407 точек и пять сложностей. GitHub Pages подтвердил развёртывание. На r17 появилось предложение обновить карту. Соединение прервалось во время перехода, проверить номер версии и список на сайте.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · [r18](https://github.com/btwProjectStudio/tld-atlas/commit/3319b565e7b812364dd64600fffbed5cb3a21890) · `0e482a320aff0ce5`**

[Instructions](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Next steps](ROADMAP.md#en) · [Through r17](https://github.com/btwProjectStudio/tld-atlas/blob/0d5e80388d12633a4a5468e9f74af6e4571f76d9/STATUS.md)

- The building list still loads 24 results at a time. Scrolling no longer needs a separate visibility check per row. End keeps deferred rendering for large jumps. Closing the dialog releases the list. The markup cache holds up to 48 rows.
- Software-rendered Chromium 158 at 1366 × 820. Two passes through 566 results for l per build. With 4× CPU throttling, intervals over 50 ms fell from 109 to 17 out of 656. Without throttling the count was 1 and 4, with peaks of 166.7 and 100 ms. After switching filters and closing the dialog, node count returned to 757 instead of 1069. Mean JS heap usage without throttling fell from 5.55 to 5.15 MB.
- At 4× throttling, median time to the second animation callback rose from 349 to 387 ms for End and from 69.8 to 100.8 ms for l. Returning from the last card took 336 and 257 ms. Three trials each under variable load. Physical devices, GPU load and 60–240 Hz displays remain untested.
- Checks covered two test profiles upgraded from r17, 16 rapid reopens, 11 query and filter combinations at three widths, 143 gallery images, 1407 stops and five difficulties. GitHub Pages deployed the build. The update prompt appeared in r17. Connection dropped during the switch. Check the live version and list.

## SHA-256

```text
6aa7beefb7839183e04213ff9b84388dbb075691d06eb4f31059c5d152260380  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r18.html
664b1de802222d2504681dedb375dae8f083328a1120df0dcfba5ddaea3bedf2  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r18.zip
```
