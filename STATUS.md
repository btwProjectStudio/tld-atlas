# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r10](https://github.com/btwProjectStudio/tld-atlas/commit/73125d0852fd5cb95571893d9d0f1f09de522280) · `4f442c628e34d2f0`**

[Демонстрация](UPDATES.md#ru) · [Оставить отзыв](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Предыдущие проверки](https://github.com/btwProjectStudio/tld-atlas/blob/520eee32bba4e48b4128ca7f5fe61611701d4cbf/STATUS.md)

- Поиск сочетает название здания и предмета на двух языках с учётом сложности. Длинные разделы показываются по 24 строки. Смена языка сохраняет раскрытые порции.
- Для запроса l первая выдача создаёт 64 кнопки вместо 365. Полностью раскрытая выдача совпала по содержимому и порядку в двух профилях. Проверены клавиатура, эмуляция касания, скрытые метки, переход из r9 с двумя тестовыми журналами, автономный HTML и 143 изображения.
- GitHub Pages развернул сайт. Проверены идентификатор, раскрытие следующих 24 строк и открытие выдачи по названию здания без подсказок добычи.
- Пять вводов lake на профиль в программном Chromium. Медиана максимальной задержки от input до второго кадра за ввод снизилась с 60,7 до 25,2 мс при ширине 1366, с 348,9 до 79,2 мс при замедлении CPU ×4, с 57,4 до 23,3 мс в эмуляции 390. В последнем профиле наибольшая выборка JS-кучи выросла с 7,8 до 9,3 МиБ.
- Дальше проверить память после повторных запросов, первый поворот и реальные 60–240 Гц, iPhone и Android. На ГЭС нужны собственные кадры переходов. Для вероятностей нужны наблюдения с указанием сложности и версии игры.

### Диагностика r10 после публикации

- На ширине 320, 390 и 1366 после трёх раскрытий и смены RU → EN → RU оставались все 136 кнопок, строка l75 смещалась максимум на 0,375 CSS-пикселя. Горизонтального переполнения не было.
- После 42 серий поиска с очисткой, в двух профилях при пяти измерениях после принудительной сборки мусора оставались 753 узла и 34 обработчика. JS-куча на ширине 390 изменилась с 3,971 до 4,085 МиБ, на 1366 с 3,981 до 4,106 МиБ.
- При 1920 × 1080 и DPR 1,5 после поворота на 43° первый вызов кадра завершился примерно через 10 мс. Полная детализация заняла 1092 мс с фоновым потоком, повторный поворот — 105 мс. Отдельный проход без аппаратного GPU. Следующий приоритет — сократить ожидание чёткой карты без снижения качества.
- В шести проходах на глубоком зуме длинные интервалы не совпали с кадрами пересборки. Эксперимент с обрезкой слоя не включён в сайт.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · r10 · `4f442c628e34d2f0`**

[Demo](UPDATES.md#en) · [Send feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1)

- Search combines item and place names on the selected difficulty. Long sections load in batches of 24. Verified the deployed build, list expansion, hidden loot, both languages, offline HTML and upgrade from r9 with two profiles.
- Five runs of lake per profile in software Chromium. The median worst input-to-second-frame time per run fell from 60.7 to 25.2 ms at 1366 px, 348.9 to 79.2 ms with 4× CPU throttling and 57.4 to 23.3 ms at an emulated 390 px. The highest sampled JS heap at 390 px rose from 7.8 to 9.3 MiB.
- Next steps include repeated searches, first rotation, physical displays and phones, original dam reference shots and documented wildlife observations. Hardware performance remains unverified.

### Follow-up tests

Switching RU → EN → RU kept all 136 expanded buttons and moved the reference row by at most 0.375 CSS pixels. After 42 search cycles, post-GC DOM and listener counts stayed constant. At 1920 × 1080, DPR 1.5, the first 43° turn reached a frame callback in 10 ms but took 1092 ms to settle with full detail. Repeating the turn took 105 ms. This was one software-rendered run. The experimental crop was not shipped.

## SHA-256

```text
cdc347c2e6c0ca5ea2d45220e742f114b1ed4d849cdd38477d63ab274655ade5  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r10.html
e41ea0f2d29753c1e3f1ff1dea8e087a809cfc93afcfc710d3d5bceecf1ea6ad  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r10.zip
```
