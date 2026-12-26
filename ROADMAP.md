# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [Статус / Status](STATUS.md)

## RU

### Ближайшие проверки

1. Сравнить GPU и время показа кадра при зуме на реальном ПК и телефоне. При DPR 2 и 2,25 сохранить исходную текстуру до совпадения пикселей.
2. Ускорить переход к последнему зданию и обратно. При End всё ещё создаются сотни строк. Проверить повторный выбор «Все» в каталоге шансов и подсказку о рецепте на втором этаже Главного ангара.
3. Оставить замеры троса у костра за мостом и в проходе между тросами отдельно от Высокого луга до подтверждения привязки. Для планов этажей нужны подтверждённые входы и переходы. Для животных на «Страданиях» нужны независимые данные о численности.

### Ориентиры между прохождениями

В Code Red Crew [общие метки](https://github.com/Code-Red-Crew/TLDInteractiveMap/blob/e189de0eb4566d9254f4ba97cea30ee4e186de24/src/utils/ownMarkers.ts#L15-L25) доступны в нескольких прохождениях, а [заметки и статусы](https://github.com/Code-Red-Crew/TLDInteractiveMap/blob/e189de0eb4566d9254f4ba97cea30ee4e186de24/src/hooks/useProgress.ts#L71-L99) сохраняются раздельно. В BPS Maps все личные метки пока относятся к выбранному прохождению.

- **Копирование одной точки.** Переносить только название, цвет и координаты по команде игрока. Проще сохранить совместимость с прежним журналом, но изменения придётся повторять в каждой копии.
- **Общий слой ориентиров.** По желанию игрока показывать постоянный ориентир во всех прохождениях. Удобно для троп и укрытий. Нужны правила миграции, экспорта и удаления, чтобы не смешать запасы и статусы проверок.

До выбора сохраняем существующее разделение прохождений.

### Варианты для обсуждения

- **Плавность на разных устройствах.** Начать с добровольных замеров одного действия в одном регионе. Если рывки видны при ровных интервалах браузера, сравнить трассировки CPU и GPU с видеосъёмкой экрана. Съёмка показывает фактический вывод, но требует дополнительной техники.
- **Планы зданий.** Можно углубить одну цепочку из входа, этажей и выхода или расширить охват проверенными схемами без точных размеров. Первый вариант помогает при сложных переходах, второй быстрее покрывает больше локаций. Следует различать измерения и ориентировочные схемы.

## EN

### Next checks

1. Measure GPU load and presentation time during zoom on physical devices. Keep the original texture at DPR 2 and 2.25 pending pixel parity.
2. Speed up jumping to the last building and back. End still creates hundreds of rows. Check repeated clicks on All in the spawn guide and the upstairs recipe hint in the Main Hangar.
3. Keep the rope surveys by the campfire beyond the bridge and between the ropes separate from High Meadow until the link is verified. Floor plans need confirmed entrances and connections. Misery wildlife abundance needs independent evidence.

### Landmarks across playthroughs

Code Red Crew supports [shared pins](https://github.com/Code-Red-Crew/TLDInteractiveMap/blob/e189de0eb4566d9254f4ba97cea30ee4e186de24/src/utils/ownMarkers.ts#L15-L25) with [notes and checks per run](https://github.com/Code-Red-Crew/TLDInteractiveMap/blob/e189de0eb4566d9254f4ba97cea30ee4e186de24/src/hooks/useProgress.ts#L71-L99). BPS Maps currently keeps personal pins inside the selected playthrough.

- **Copy a single pin.** Copy only its name, colour and coordinates on request. This preserves the existing format, but edits must be repeated across copies.
- **Shared landmarks.** Let players opt into showing a permanent landmark across all runs. Useful for trails and shelters. Migration, export and deletion rules must keep supplies and checks separate.

Keep existing runs independent pending a decision.

### Options for discussion

- **Smoothness across devices.** Start with voluntary samples of one action in the same region. If stutters persist despite steady browser intervals, compare CPU and GPU traces with high-speed footage of the screen. Filming shows actual output but requires extra equipment.
- **Building plans.** Trace one complex route from entrance through floors to exit, or cover more sites with verified schematics without precise dimensions. The first helps with confusing transitions. The second reaches more sites sooner. Keep measurements and approximate diagrams clearly labelled.
