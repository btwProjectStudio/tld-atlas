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

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · r10 · `4f442c628e34d2f0`**

[Demo](UPDATES.md#en) · [Send feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1)

- Search combines item and place names on the selected difficulty. Long sections load in batches of 24. Verified the deployed build, list expansion, hidden loot, both languages, offline HTML and upgrade from r9 with two profiles.
- Five runs of lake per profile in software Chromium. The median worst input-to-second-frame time per run fell from 60.7 to 25.2 ms at 1366 px, 348.9 to 79.2 ms with 4× CPU throttling and 57.4 to 23.3 ms at an emulated 390 px. The highest sampled JS heap at 390 px rose from 7.8 to 9.3 MiB.
- Next steps include repeated searches, first rotation, physical displays and phones, original dam reference shots and documented wildlife observations. Hardware performance remains unverified.

## SHA-256

```text
cdc347c2e6c0ca5ea2d45220e742f114b1ed4d849cdd38477d63ab274655ade5  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r10.html
e41ea0f2d29753c1e3f1ff1dea8e087a809cfc93afcfc710d3d5bceecf1ea6ad  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r10.zip
```
