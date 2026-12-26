# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [Статус / Status](STATUS.md)

## RU

### Ближайшие проверки

**Вариант только со ссылками подготовлен:** локально проверен отдельный вариант r20 без загрузки/кэширования/встраивания сторонних кадров; реестр разрешений 143 URL, 113 страниц. Перед возможным выпуском определить права на геометрию и данные. Возможность вернуть разрешённые кадры отдельными партиями после подтверждения.

**r20 локально, выпуск на паузе:** уточнить разрешения на наследованные координаты/геометрию, сторонние изображения и компиляции; вариант ссылок на оригиналы вместо копий кадров; отдельно проверить условия добровольной поддержки. Не удалять предыдущие публикации и не переписывать историю без решения владельца. Техническая дельта и тесты сохранены.

0. Аудит происхождения карт, изображений и источников. Спорные раскладки исключены из r19, но прошлые публикации и право на остальные материалы требуют отдельной проверки. Не считать ссылку, атрибуцию или отсутствие прямого упоминания разрешением. Подготовить фактический ответ автору обращения.

1. Сравнить GPU и время показа кадра при зуме на реальном ПК и телефоне. При DPR 2 и 2,25 сохранить исходную текстуру до совпадения пикселей.
2. Локальная r20 ускоряет переход к последнему зданию и обратно блоками отложенной отрисовки. Проверить редкие паузы и физические устройства. Повторный выбор «Все» и подсказка Главного ангара исправлены в r19.
3. Оставить замеры троса у костра за мостом и в проходе между тросами отдельно от Высокого луга до подтверждения привязки. Для планов этажей нужны подтверждённые входы и переходы. Для животных на «Страданиях» нужны независимые данные о численности.

### Рецепты в зданиях · r19

- **Главный ангар.** В подсказке `71.upper.shelves` явно назвать кашу «Камбер» на обоих языках. В английской версии уточнить, что искать стоит на полке под микроволновкой на кухне второго этажа. Это [описание находки игрока](https://www.bladerunner900.co.uk/tld/special_recipe_loper_finds.htm).
- **Одинокий маяк.** [В r18](https://github.com/btwProjectStudio/tld-atlas/blob/3319b565e7b812364dd64600fffbed5cb3a21890/rooms.js#L260-L265) после разделения здания на этажи подсказка `398.main.board` осталась привязана к удалённой зоне. Показать варианты поиска рыбных котлет в общей карточке маяка. В [обсуждении Steam](https://steamcommunity.com/app/305620/discussions/16/596270699756156978/?ctp=2) упомянуты ступени возле вершины. [Игроки также сообщают](https://www.reddit.com/r/thelongdark/comments/14jqq6f/) о находке под шкафчиком. Не назначать доске этаж или координаты без подтверждения.
- **Приёмка.** Проверить все семь рецептов из `recipeSites` на обоих языках. У каждой подсказки должна быть доступная точка либо общая карточка здания. Сохранить прежние ссылки и отметки этажей. Наблюдения не дают частоты появления.

### Ориентиры между прохождениями

В BPS Maps все личные метки пока относятся к выбранному прохождению.

- **Копирование одной точки.** Переносить только название, цвет и координаты по команде игрока. Проще сохранить совместимость с прежним журналом, но изменения придётся повторять в каждой копии.
- **Общий слой ориентиров.** По желанию игрока показывать постоянный ориентир во всех прохождениях. Удобно для троп и укрытий. Нужны правила миграции, экспорта и удаления, чтобы не смешать запасы и статусы проверок.

До выбора сохраняем существующее разделение прохождений.

### Варианты для обсуждения

- **Плавность на разных устройствах.** Начать с добровольных замеров одного действия в одном регионе. Если рывки видны при ровных интервалах браузера, сравнить трассировки CPU и GPU с видеосъёмкой экрана. Съёмка показывает фактический вывод, но требует дополнительной техники.
- **Планы зданий.** Можно углубить одну цепочку из входа, этажей и выхода или расширить охват проверенными схемами без точных размеров. Первый вариант помогает при сложных переходах, второй быстрее покрывает больше локаций. Следует различать измерения и ориентировочные схемы.

## EN

### Next checks

**Link-only alternative prepared:** tested local r20 variant with no third-party screenshot loading/caching/embedding; permission inventory covers 143 URLs, 113 source pages. Geometry and data permissions remain unresolved. Authorized images could be restored selectively after documented permission.

**Local r20, release paused:** confirm scope of permissions for inherited coordinates/geometry, third-party imagery and data compilations; consider original-page links rather than copies of images; clarify optional support terms separately. No deletion of earlier releases or history rewrite pending owner decision. Source delta and tests saved privately.

0. Audit the provenance of maps, images and sources. Disputed layouts were removed in r19; prior releases and rights to other material require separate review. Neither attribution nor lack of a direct mention constitutes permission. Prepare a factual reply.

1. Measure GPU load and presentation time during zoom on physical devices. Keep the original texture at DPR 2 and 2.25 pending pixel parity.
2. Speed up jumping to the last building and back. End still creates hundreds of rows. Repeated All actions and the Main Hangar recipe hint were addressed in r19.
3. Keep the rope surveys by the campfire beyond the bridge and between the ropes separate from High Meadow until the link is verified. Floor plans need confirmed entrances and connections. Misery wildlife abundance needs independent evidence.

### Recipe hints · r19

- **Main Hangar.** Name Camber Flight Porridge in both languages at `71.upper.shelves`. Mention the upstairs kitchen shelf under the microwave in English. This is a [reported find](https://www.bladerunner900.co.uk/tld/special_recipe_loper_finds.htm).
- **Lonely Lighthouse.** The [r18 floor split](https://github.com/btwProjectStudio/tld-atlas/blob/3319b565e7b812364dd64600fffbed5cb3a21890/rooms.js#L260-L265) left `398.main.board` pointing at a removed zone. Put Coastal Fishcakes hints on the building card. Players report finds [on steps near the top](https://steamcommunity.com/app/305620/discussions/16/596270699756156978/?ctp=2) and [under a locker](https://www.reddit.com/r/thelongdark/comments/14jqq6f/). Leave the board's floor and coordinates unassigned pending evidence.
- **Acceptance.** All seven entries in `recipeSites` should lead to a reachable inspection stop or building hint in both languages. Preserve saved checks and deep links. Reports do not establish spawn rates.

### Landmarks across playthroughs

BPS Maps currently keeps personal pins inside the selected playthrough.

- **Copy a single pin.** Copy only its name, colour and coordinates on request. This preserves the existing format, but edits must be repeated across copies.
- **Shared landmarks.** Let players opt into showing a permanent landmark across all runs. Useful for trails and shelters. Migration, export and deletion rules must keep supplies and checks separate.

Keep existing runs independent pending a decision.

### Options for discussion

- **Smoothness across devices.** Start with voluntary samples of one action in the same region. If stutters persist despite steady browser intervals, compare CPU and GPU traces with high-speed footage of the screen. Filming shows actual output but requires extra equipment.
- **Building plans.** Trace one complex route from entrance through floors to exit, or cover more sites with verified schematics without precise dimensions. The first helps with confusing transitions. The second reaches more sites sooner. Keep measurements and approximate diagrams clearly labelled.
