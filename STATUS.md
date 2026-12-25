# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r9](https://github.com/btwProjectStudio/tld-atlas/commit/ee2af2eaba71d0744dce12648417447f5788a449) · `3d07fb735e9410c9`**

[Демонстрация](UPDATES.md#ru) · [Оставить отзыв](https://github.com/btwProjectStudio/tld-atlas/issues/1)

- Сохраняется положение выбранной строки в списках зданий и предметов. В карточке здания можно перейти к следующей непроверенной точке без записи в журнал. «Мои записи» учитывают сложность.
- Уточнили переходы на ГЭС и пояснение к наблюдениям за пумой. Убрали лишнюю отрисовку на пределе масштаба и повторный запуск таймера после ответа фонового потока.
- Обновление с r7 сохранило два тестовых профиля. Офлайн проверены 22 региона и 143 изображения. GitHub Pages развернул сайт. В браузере проверены обновление, ссылка на верстак и переход к столу без изменения счётчика.
- В Chromium без GPU на 16 событий колеса у предела масштаба пришлось 0 отрисовок вместо 17. При замедлении CPU ×4 p95 ввода поиска до второго кадра вырос с 258 до 385 мс. Дальше проверяем длинную выдачу, реальные экраны и мобильные устройства. Тестовые профили не подтверждают плавность на конкретном оборудовании.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · r9 · `3d07fb735e9410c9`**

[Demo](UPDATES.md#en) · [Send feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1)

- Building and item lists preserve the selected row position. Next moves to an unchecked stop without writing to the journal. My records follows difficulty.
- Updated dam directions and cougar notes. Removed redundant zoom-limit redraws and an extra settle timer reset.
- Two test profiles survived an offline upgrade from r7. All 22 regions and 143 images worked offline. Verified the live update and workbench link on Pages.
- Software Chromium recorded zero redraws for 16 wheel events at the zoom limit, down from 17. With 4× CPU throttling, search p95 to the second animation frame increased from 258 to 385 ms. Next up are large result sets and physical device testing.

## SHA-256

```text
b1ed35d468df46bf7347cc7e16fb34b8f9d642ad74e2a7b1842df1a1110e803f  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r9.html
8588a4e6976a9e165d31261544213f85691c579ba4f5b93605b3f2aff1b07c53  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r9.zip
```
