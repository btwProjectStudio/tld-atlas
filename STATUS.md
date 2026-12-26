# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?region=mystery-lake&lang=ru&view=world&pins=none) · [r28](https://github.com/btwProjectStudio/tld-atlas/commit/4308f5ab1934fded2db1f2b1635c710c5c4078b3) · `50513c73ec7952ca`**

[Условия использования](LICENSE) · [Инструкция](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Очередь](ROADMAP.md#ru) · [История до r19](https://github.com/btwProjectStudio/tld-atlas/blob/6e1d11d88279e3f8e5193aaafa1f94f94094c834/STATUS.md)

### Порт и шесть участков Анны на общей карте · r28

[Открыть остров Анна](https://btwprojectstudio.github.io/tld-atlas/?region=anna-island&lang=ru&view=world&pins=none) · [Публикация Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51951914606) · [Изменения с r27](https://github.com/btwProjectStudio/tld-atlas/compare/48084a63827c0cccf4ff36295362e4511393e4ef...4308f5ab1934fded2db1f2b1635c710c5c4078b3)

- На общей карте 28 регионов и переходных зон. Порт-Ремнант сохранил подробную карту и 124 метки. Участки 1–6 получили собственные контуры, ссылки, поиск, мини-карты и 43 ориентира. Название приближает весь остров. Нажатие на территорию или подпись открывает нужный регион.
- Добавлены семь железнодорожных связей и один переход по тросу. Маршрут 5 → 6 без троса проходит через 4. Закрытый мост на соседний остров не считается выходом. Линий маршрутов между метками внутри регионов нет.
- В локальном Chromium проверены подписи и клики по 28 регионам, 14 выходов с участков и оба входа из порта, 784 пары регионов с тросом и без него, ссылки r27, журнал при обновлении, 6 790 состояний карточек, RU/EN и повороты 0°, 43° и 90°. Проверка 7 568 точек рельсов по контурам схемы не выявила пересечений воды или защитных зон скал. Геометрия в игре не измерялась.
- На r27 и r28 при 0° и 43° на каждую серию из 96 синтетических событий перемещения мыши приходилось 12 обновлений координат и ноль полных перерисовок карты. Окно 1920×1080, графическое ускорение отключено. Реальные FPS и задержка устройств неизвестны.
- Восстановление из частной копии BPS-Maps-web-r28.bundle и повторная сборка дали те же файлы сайта. Контрольная сумма внизу. Бета и руководство Steam остались прежними.

**Что дальше.** Сверить в игре участки 4–6, затем порт и участки 1–3. До калибровки берег, рельеф, положение объектов и расстояния приблизительны. Ориентиры не задают места выпадения предметов. Новые места добычи, частоты появления, точные русла и планы помещений требуют собственных подтверждений.

### Дороги, вода и участки острова Анна на ПК · r27

[Развёртывание Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51947753732) · [Изменения](https://github.com/btwProjectStudio/tld-atlas/compare/aeb12154ad23fe34571f2dc3b1220854a42a6554...48084a63827c0cccf4ff36295362e4511393e4ef) · [Зона заражения](https://btwprojectstudio.github.io/tld-atlas/?region=zone-of-contamination&lang=ru&view=detail&pins=none) · [Мост у Елового водопада](https://btwprojectstudio.github.io/tld-atlas/?region=mountain-town&lang=ru&view=detail&pins=none&point=l655) · [Остров Анна](https://btwprojectstudio.github.io/tld-atlas/?region=anna-island&lang=ru&view=detail&pins=none)

- Убраны все 26 местных маршрутов, номера остановок, кнопки и линии между метками. Старый параметр `walk` игнорируется. Остались переходы между регионами и участками Анны. Метки, значки мест и записи осмотра зданий сохранены.
- Вода следует 327 существующим контурам. Убрана 51 вспомогательная линия ручьёв, включая прямые у шахты Лэнгстон. На обзоре местные дороги появляются при приближении. У дорог есть полотно и обочины, у рельсов — основание. При недостатке данных оставлены разрывы. Значки семи дорожных и четырёх железнодорожных мостов и эстакад привязаны к центрам пролётов на схеме.
- Названия Большого Медведя и Дальнего края идут вдоль берега, увеличенная подпись океана изгибается над водой. На острове Анна можно выбрать любой из шести участков, найти его по номеру и поделиться ссылкой. От 5 до 6 по рельсам путь идёт через 4. Для прямого перехода включите трос. Карта порта с 124 метками доступна отдельно.

**Проверка геометрии.** На r26 контуры скал задевали 13 из 23 исходных дорожных линий, 2 из 15 железнодорожных и 23 из 51 линии ручьёв. На r27 взяты 67 945 проб вдоль осей 52 фрагментов дорог и 17 фрагментов рельсов. Попаданий в скалы не найдено. Дороги пересекают воду только у пролётов с допуском в четыре единицы карты. Проверены клики по 11 мостам и эстакадам. У остальных 564 обычных ориентиров координаты не изменились.

**Проверки в Chromium.** Обе темы на 22 картах, повороты 0°, 43° и 90°, 484 пары регионов, 98 сочетаний для острова Анна, 6 790 состояний карточек, поиск и журнал. Обновление с r26 на локальном сервере сохранило записи и удалило старый модуль маршрутов из кэша. В обеих сборках при 0° и 43° на 96 синтетических событий мыши пришлось по 12 обновлений координат без полной перерисовки. Аппаратное ускорение отключено. FPS и задержка на реальных ПК не измерялись.

**Осталось проверить в игре.** В первую очередь нужны собственные замеры у шахты, концов дорог, 11 мостов и пересечений рельсов с водой на шести листах, включая Одинокую топь. Берег и границы участков Анны условны. Проверка рисунка не подтверждает точность рельефа или проходимость. [Следующие задачи](ROADMAP.md#ru).

### Подписи, скалы и ориентиры на ПК · r26

[Развёртывание Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51942975817) · [Изменения](https://github.com/btwProjectStudio/tld-atlas/compare/6fe5ed55e0e6850176e03d2c354e43761f56d3c6...aeb12154ad23fe34571f2dc3b1220854a42a6554) · [Хижина зверолова](https://btwprojectstudio.github.io/tld-atlas/?region=mystery-lake&lang=ru&view=detail&pins=none&point=l192) · [Остров Анна](https://btwprojectstudio.github.io/tld-atlas/?region=port-remnant&lang=ru&view=detail&pins=none&rail=0)

- На общем виде четыре географические подписи. «Дальний край» вынесен выше гор. К нему и океану добавлены названия двух островов. Текст рисуется поверх карты с контрастным контуром. При повороте и увеличении подпись может скрыться, чтобы оставить место для названий регионов и кнопок. Подписи выбраны для атласа.
- Убраны 28 неподтверждённых линий троп в шести регионах. На 26 местных маршрутах сохранены номера, описания и порядок остановок. Пунктир на обзоре показывает связь регионов. Между ориентирами внутри региона точная траектория пока неизвестна.
- У скал свой контур отсечения. На Загадочном озере старый слой суши оставлял видимыми около 9% штриховки по пробе 450 × 450. Повторно использованы 445 контуров в 21 регионе. Высоты и проходимость склонов по ним определить нельзя.
- Обновлены обозначения 168 ориентиров в 21 регионе. У Хижины зверолова оставлена одна метка l192 у двух маршрутов. К ней привязаны четыре значка оборудования. Прежняя карточка l196 по-прежнему открывается по ссылке. Старые записи остаются отдельно.
- Кнопка в Порт-Ремнанте открывает схему шести участков острова Анна. Переход между 5 и 6 по тросу обозначен отдельно. Номер участка доступен в поиске и ссылке. Схема без масштаба.

**Проверки в Chromium** охватили обе темы в 22 регионах, 44 клика по подписям и территориям, повороты 0°, 43° и 90°, 484 пары регионов, журнал, 6 790 комбинаций карточек, языков и сложностей, 70 вариантов железнодорожной схемы. Сохранены координаты 575 обычных ориентиров. На 1920 × 1080 при 0° и 43° по 96 синтетических событий мыши дали 12 обновлений координат без полной перерисовки. Аппаратное ускорение отключено. Замеров FPS на физических мониторах в этом цикле нет.

**Продолжение** включает замеры у Вырубки и Домиков у озера, обе стороны ГЭС, расположение хижины и соседних построек, берег и пути острова Анна. [План проверок](ROADMAP.md#ru). Резервная копия исходников восстановлена и повторно собрана без различий в файлах сайта.

### Карта мира на ПК · r25

[Развёртывание Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51939022069) · [Изменения](https://github.com/btwProjectStudio/tld-atlas/compare/80e8238fce7ee451a0a570f14ac1799c40f13754...6fe5ed55e0e6850176e03d2c354e43761f56d3c6)

- Наведите мышь на участок карты, его название или строку региона в списке. Подсветка повторяет внешний контур на схеме. Щелчок по территории открывает регион с текущими настройками видимости меток.
- Подписи оставляют место у выходов и на выбранном маршруте. У ГЭС отдельно показаны выход через дверь и возвращение через окно. На пути в Пепельный каньон разделены пещера и пеший переход. Проверка 30 линий по 100 отрезков на каждую показала 0 ложных пересечений в сравнении с 3 в модели r24.
- Ещё 16 значков оборудования ведут к соответствующим этажам в шести зданиях. Всего таких привязок 24 в девяти зданиях. Исходные идентификаторы сохранены. Основа привязки — существующие карточки и схема.

**Проверки.** В Chromium при 1366 × 810 прошли 22 клика по территории и 22 по подписям при скрытых метках. В четырёх размерах окна от 1024 × 768 до 1920 × 1080 проверены русские и английские подписи, выбор региона и повороты 0°, 43° и 90°. Проверены 484 пары регионов, 6 790 комбинаций зоны, языка и сложности, журнал и 257 записей каталога, включая 22 записи о животных. Тестовые наблюдения учитывались раздельно по сложностям.

**Нагрузка при наведении.** В окне 1920 × 1080 при 0° и 43° тест отправил по 12 серий из 8 движений мыши. Число обновлений координат за 96 событий снизилось с 96 до 12 в каждом случае. Полных перерисовок карты при этом не было в обеих версиях. Chromium работал без графического ускорения. По этим данным нельзя оценить FPS и задержку на реальном ПК.

**Осталось проверить.** Масштаб, рельеф, проходы и привязки к зданиям требуют сверки с игрой. Пунктир показывает связи между выходами. Новых игровых замеров появления предметов или животных нет. В резервной копии сохранены исходники сайта, проверки и их результаты. После восстановления файлы сайта совпали с опубликованным деревом Git.

В браузере с сохранённой r24 кнопка «Новая версия готова · обновить» переключила сайт на сборку 25. На сайте проверены обводка Загадочного озера, щелчок по суше вне подписи и возврат по Esc. Метки остались скрыты.

### Метки, касания и этажи · r24

[Развёртывание Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51933054507) · [Верстак в Логове рыбака](https://btwprojectstudio.github.io/tld-atlas/?lang=ru&region=ash-canyon&point=m13-213) · [Изменения](https://github.com/btwProjectStudio/tld-atlas/compare/b21e37c6a7a58c019855e8122663caa1411cf5ce...80e8238fce7ee451a0a570f14ac1799c40f13754)

- Подписи больше не исключают группы из обзора. Нажатие на группу открывает список. Есть приближение, а от восьми меток доступен поиск на русском и английском языках. Исправлено повторное срабатывание касания на строке открывшегося списка.
- Прямые ссылки показывают выбранный предмет с собственным значком, даже если его категория выключена. Остальные предметы скрыты до выбора фильтра. При повороте сохраняется относительный масштаб.
- Восемь меток оборудования привязаны к трём зданиям на схеме. Девять кнопок ведут к оснащению на нужном этаже. Для печей в офисе турбазы можно выбрать этаж. Для Логова рыбака использован уже существующий знак постройки на суше. В карточке уточнён подход к Широкому водопаду. Идентификаторы прежние.
- На двух самых сложных режимах скрыты 32 неподтверждённые точки молота. Сам предмет доступен для записей игрока. Счётчики, быстрые фильтры, поиск, ссылки и сохранённые наборы учитывают это различие. В индексе осталось 6 669 меток, на двух самых сложных режимах отображается 6 321 с учётом всех исключений.

| Окно Chromium | Метки, доступные через значки или группы в r23 | В r24 | Пепельный каньон |
|---|---:|---:|---:|
| 1366 × 810 | 4 306 | 6 669 | 283 → 400 |
| 390 × 844 | 2 876 | 6 669 | 245 → 400 |

Обход 22 регионов в режиме «Все метки», без личных записей, на исходном масштабе. Считаются уникальные идентификаторы внутри целей нажатия. В r24 в шести размерах окна каждый центр доступен на холсте. Отдельно проверены клики и эмуляция касаний, поиск и ссылки. Прошли 27 наборов проверок, включая 6 790 вариантов карточек на двух языках и пяти сложностях, импорт тестового журнала из r6 и локальные обновления с r19, r21 и r23. После обновления с r23 сохранены оба профиля, незавершённые осмотры и фото на нужном этаже.

Резервная копия r24 содержит исходники, автономную страницу, тесты и reports/r24. Копия r23 сохранена. Остаются замеры в игре, проверка источников унаследованного индекса и контуров, сбор наблюдений по сложностям и проверка на реальных устройствах. Исходный индекс и контуры в r24 не заменялись. Тесты в Chromium с отключённым GPU не измеряют производительность реального телефона или монитора.

### Авторство BPS Maps и иллюстрации · r23

[GitHub Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51929068741) развернул r23. [Разработка и локализация](CREDITS.md#ru) отделены от [источников карт](https://github.com/btwProjectStudio/tld-atlas/blob/gh-pages/SOURCES.md). В README вместо старых иллюстраций беты показаны поиск, запись находок и перенос журнала в онлайн-версии. Архивы прежних выпусков не менялись.

- В сборке сайта обновились только сведения об источниках и номер сборки с контрольной суммой. Приложение, метки, маршруты, контуры и файлы лицензий совпадают с r22.
- Семь проверок пройдены. В Chromium проверены все 22 региона офлайн, импорт записей из r6 и обновление с r19, r21 и r22. После обновления с r22 сохранились оба тестовых профиля, незавершённые осмотры и личное фото на нужном этаже. Новый текст об источниках доступен без сети. Сохранены ZIP с тестами, автономный HTML и SHA-256.
- Открытый вопрос — независимая сверка координат и контуров в игре и проверка разрешений на унаследованные данные. Изменение документации этот вопрос не решает.

### Поиск находок · r22

[GitHub Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51926926077) успешно развернул обновление. В r21 после завершённого осмотра метки без собственного названия поиск мог остановиться с ошибкой. Воспроизведено на m3-21 с ножовкой. Теперь поиск понимает названия обычных меток на обоих языках. Переключение сложности и отмена осмотра меняют выдачу. Личные данные не меняются. В браузере проверены штатный переход с r21 на r22, номер сборки в справке, запрос lake и возврат на карту мира со скрытыми метками.

- Счётчики типов используют индекс по регионам. В 690 сочетаниях регионов, режимов, отметок и фильтров результат совпал с полным пересчётом.
- Пройдено 12 проверок. В том числе прямой импорт двух тестовых прохождений из r6 и обновление с r19 и r21. После перехода с r21 личное фото открывается без сети на исходном этаже и не попадает в экспорт журнала. Проверены 22 региона офлайн, 1 407 остановок, мышь, сенсорная эмуляция, клавиатура и возврат из другого региона. Резервные ZIP, HTML и SHA-256 сохранены.
- В отдельной серии r21 → r22 отклик общего поиска составил 77,45 → 71,10 мс. Длинных задач свыше 50 мс было 9 → 8. Медиана времени главного потока на ввод слова составила 435,4 → 437,75 мс. Устойчивое ускорение не установлено. Следующий шаг — разделить затраты на разметку и отрисовку при больших журналах. Вопрос независимых замеров координат остаётся открытым.

### Прямое сравнение с r6

Медианы в миллисекундах до второго вызова requestAnimationFrame. Chromium 158, программная отрисовка, русский язык, Загадочное озеро. Порядок серий r6, r19, r21, r21, r19, r6. По шесть повторов действия со списком. В общем поиске брали худшее из четырёх событий ввода слова lake и находили медиану по десяти повторам. Окно шириной 1366 с замедлением CPU ×4. Последняя строка — эмуляция узкого окна шириной 390 без замедления.

| Действие | r6 | r19 | r21 |
| --- | ---: | ---: | ---: |
| Открыть здания | 238,65 | 91,65 | 77,70 |
| Ввести l в списке зданий | 278,20 | 50,40 | 49,95 |
| Выбрать «Планы» | 213,85 | 50,45 | 50,15 |
| Общий поиск lake | 279,80 | 67,85 | 90,00 |
| Открыть здания на узком экране | 51,55 | 33,35 | 33,45 |

В r6 при открытии создавались сразу 323 строки, с r19 сначала появляются 24. Сравнение показывает время до первой порции. В общем поиске r21 оказалась медленнее r19. Это не FPS и не физическая задержка монитора. Исходные данные в резервном архиве r22, папка reports.

В r6 было 25 местных путей. В r19 их стало 26. Сравнение с исходным архивом подтвердило идентичность файлов data.js, coverage.js, geography.js и model.js. Подробности и ограничения собраны ниже.

### Переход с r19 на r21

- В [GitHub Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51925816953) успешно завершились сборка и развёртывание r21. Обе r20 были локальными вариантами. На сайте проверены ссылка на верстак Логова рыбака, переход к столу без отметки в журнале, «Мои фото», номер сборки и ссылка на условия.
- Убраны прежняя галерея из 143 внешних кадров, её загрузчик, 495 значений по объектам и регионам, ещё шесть замеров по зонам и отдельные оценки спальников. После активации новой версии браузер очищает прежний кэш кадров этого сайта. Старые автономные архивы не меняются.
- «Мои фото» хранит изображения игрока на устройстве по зданиям и этажам, отдельно от экспорта журнала. Поиск учитывает завершённые осмотры. У каждого этажа и сложности свой счётчик. До трёх осмотров показаны числа без процента. Нет данных и ноль находок различаются.
- Заново нарисованы 39 значков интерфейса и 72 знака карты. Браузер использует системные шрифты. Доработаны открытие длинного списка, возврат к строке и диагностика длинных задач. Лимит кадров не установлен.
- Координаты 749 ориентиров и 6 669 меток, 29 записей о связях регионов и контуры остались прежними. [Происхождение данных](https://github.com/btwProjectStudio/tld-atlas/blob/gh-pages/SOURCES.md) по-прежнему требует проверки. Новых игровых замеров в этом цикле нет. Резервная копия содержит инструмент для внесения независимых наблюдений без перенумерации. Не подтверждены права на весь прежний набор и точность схем. Бета и Steam не менялись.

### Проверки r21

- В резервной копии сохранены 18 сценариев и журналы результатов. Все прошли. Проверены переход с r19 с двумя тестовыми профилями и отдельным пустым профилем, раздельные кэши, экспорт и импорт, защита от спойлеров, поворот 43°, Esc, поиск, фильтры, список зданий и все 22 региона без сети.
- RU/EN, 633 объекта, 679 зон, 6 790 открытий карточек на пяти сложностях, 1 407 остановок, 484 пары регионов, 257 категорий. Проверены сохранение и удаление собственных снимков, недоступное и переполненное хранилище. В сценарии со снимками нет внешних запросов. Это проверки программы на синтетических данных. Они не подтверждают наличие предметов в игре.
- Chromium 158, программная отрисовка, 8 размеров окна от 320 × 568 до 1920 × 1080 для проверки компоновки. Для восьми повторных действий каталога в одном прогоне медиана до второго вызова браузера составила 35,4 мс при ширине 1366 и замедлении CPU ×4, 33,75 мс при ширине 390 без замедления. Устройства, экраны и аппаратный GPU не измерялись.
- Перед выпуском проверена резервная копия r19. Новый ZIP с исходным кодом, тестами и журналами, автономный HTML и контрольные суммы сохранены отдельно. Публичный архив беты не заменялся.

### Что изменилось от r6 до r19

В r6 уже были 22 региона, 679 зон, 257 категорий, 1 407 точек осмотра, ссылки на точку, журнал и защита от спойлеров. Сборка r6 оставалась локальной. По итогам ночных изменений сайт дошёл до [r19](https://github.com/btwProjectStudio/tld-atlas/commit/b6b58b50ddaea3e9faa06b2150c315958f4c9168).

- r7–r8. Смена сложности сохраняет этаж и выбранную точку, смена языка сохраняет видимую строку. Исправлен поворот 168 значков на 56 схемах. Добавлены два ориентира от Логова рыбака к Широкому водопаду и переход к следующей непроверенной точке.
- r9–r12. Ускорен поиск, устранён скачок списка при возврате из другого региона. При повороте карта пропускает лишнее построение слоя, если он не даст лучшей детализации. Уточнены места осмотра в Пепельном каньоне.
- r13–r16. Появилась локальная проверка плавности. Доработаны масштабирование, фильтры, клавиатура и обмен начальной и конечной точек маршрута. При повторном открытии поиска используется сохранённый список.
- r17–r19. Список зданий выводится по 24 строки, работает End и возврат к выбранной строке. Закрытое окно освобождает элементы списка. Повторный выбор того же фильтра каталога не создаёт строки заново. Исправлены подсказки для Главного ангара и маяка. Удалены сведения о вариантах раскладок Логова рыбака.

Замеры отдельных изменений сохранялись в CHECKS.md сборки r19. В тесте ввода lake при замедлении CPU ×4 отклик сократился с 348,9 до 79,2 мс между r9 и r10. При 20 нажатиях масштаба число интервалов свыше 50 мс уменьшилось с 14 до 2 между r13 и r14. При прокрутке списка зданий на замедленном профиле таких интервалов стало 17 вместо 109 из 656 между r17 и r18. Без замедления число выросло с одного до четырёх. Это разные тесты. Единого сравнения FPS r6 и r19 на физическом экране нет.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?region=mystery-lake&lang=en&view=world&pins=none) · [r28](https://github.com/btwProjectStudio/tld-atlas/commit/4308f5ab1934fded2db1f2b1635c710c5c4078b3) · `50513c73ec7952ca`**

[Terms of use](LICENSE) · [Instructions](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Next steps](ROADMAP.md#en) · [History through r19](https://github.com/btwProjectStudio/tld-atlas/blob/6e1d11d88279e3f8e5193aaafa1f94f94094c834/STATUS.md)

### Port Remnant and six Anna Island sections on the world map · r28

[Open Anna Island](https://btwprojectstudio.github.io/tld-atlas/?region=anna-island&lang=en&view=world&pins=none) · [Pages deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51951914606) · [Changes since r27](https://github.com/btwProjectStudio/tld-atlas/compare/48084a63827c0cccf4ff36295362e4511393e4ef...4308f5ab1934fded2db1f2b1635c710c5c4078b3)

- The desktop site now has 28 regions and connecting zones. Port Remnant retains its detail sheet and 124 pins. Sections 1–6 have their own boundaries, links, search entries, minimaps and 43 landmarks. Select the island title to zoom in or select a region by its label or terrain.
- Seven railway links and one rope connection join the network. With the rope disabled the route from 5 to 6 goes through 4. The closed bridge to the next island is excluded. No paths between individual pins were added.
- Local Chromium checks covered labels and terrain clicks for all 28 regions, 14 section exits, both entrances from the port, 784 ordered region pairs with and without rope, r27 links, journal migration, 6,790 card states, Russian and English, and rotation at 0°, 43° and 90°. At 7,568 samples along the schematic tracks the drawing showed no overlap with water or the rock buffers. In-game geometry was not measured.
- On both r27 and r28, at 0° and 43°, each burst test of 96 synthetic pointer events produced 12 coordinate updates with no full map repaint. The viewport was 1920×1080 with GPU acceleration disabled. Real frame rates and physical input latency remain unmeasured.
- The private BPS-Maps-web-r28.bundle snapshot was restored and rebuilt. The site files matched exactly. See the checksum below. The beta and Steam guide are unchanged.

**Next steps.** Calibrate Sections 4–6, then the port and Sections 1–3 in the game. Shoreline, terrain, positions and distances are approximate. These landmarks do not determine loot locations. Loot, spawn rates, stream courses and interior layouts require independent verification.

### Desktop roads, water and Anna Island sections · r27

[Pages deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51947753732) · [Changes](https://github.com/btwProjectStudio/tld-atlas/compare/aeb12154ad23fe34571f2dc3b1220854a42a6554...48084a63827c0cccf4ff36295362e4511393e4ef) · [Zone of Contamination](https://btwprojectstudio.github.io/tld-atlas/?region=zone-of-contamination&lang=en&view=detail&pins=none) · [Spruce Falls Bridge](https://btwprojectstudio.github.io/tld-atlas/?region=mountain-town&lang=en&view=detail&pins=none&point=l655) · [Anna Island](https://btwprojectstudio.github.io/tld-atlas/?region=anna-island&lang=en&view=detail&pins=none)

- Removed all 26 local itineraries, numbered waypoints, related controls and lines between pins. The old `walk` parameter is ignored. Routing still connects regions and Anna Island sections. Place pins, site checks and journal entries remain available.
- Water follows 327 existing contours. All 51 auxiliary stream lines are gone, including the straight joins near Langston Mine. Local roads appear as you zoom in. Roads have shoulders, rails have a track bed and gaps remain where the alignment is uncertain. Seven road and four rail bridge or trestle symbols now sit on their drawn spans.
- Great Bear Island and Far Territory follow the coast. The larger Pacific Ocean label curves across open water. Select, search or share each of six Anna Island sections. The rail journey from 5 to 6 goes via 4. Allow the rope for a direct link. The separate port map keeps its 124 pins.

**Geometry checks.** In r26, 13 of 23 road lines, 2 of 15 rail lines and 23 of 51 stream lines touched cliff contours. In r27 there were no cliff hits among 67,945 samples along 52 road and 17 rail segments. Roads crossed water only at decks within a tolerance of four map units. Clicks on all 11 spans passed. The other 564 ordinary landmark positions stayed the same.

**Chromium checks.** Both themes across 22 maps, 0°, 43° and 90° rotations, 484 region pairs, 98 Anna Island route combinations, 6,790 card states, search and journal checks passed. The local update from r26 preserved entries and retired the previous routing module from the browser cache. In both builds, 96 synthetic mouse events at each of 0° and 43° resulted in 12 coordinate updates without a full map repaint. Hardware acceleration was disabled. Physical input latency and real PC frame rates remain unmeasured.

**Field work.** Priorities include collecting original measurements at the mine, road gaps, the 11 spans and rail overlaps with water on six sheets, including Forlorn Muskeg. The Anna shoreline and section boundaries are schematic. Drawing checks cannot establish exact terrain or in-game passage conditions. [Next steps](ROADMAP.md#en).

### Desktop captions, cliffs and landmarks · r26

[Pages deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51942975817) · [Changes](https://github.com/btwProjectStudio/tld-atlas/compare/6fe5ed55e0e6850176e03d2c354e43761f56d3c6...aeb12154ad23fe34571f2dc3b1220854a42a6554) · [Trapper’s Homestead](https://btwprojectstudio.github.io/tld-atlas/?region=mystery-lake&lang=en&view=detail&pins=none&point=l192) · [Anna Island](https://btwprojectstudio.github.io/tld-atlas/?region=port-remnant&lang=en&view=detail&pins=none&rail=0)

- The overview now labels Great Bear Island and Anna Island alongside Far Territory and the Pacific Ocean. Far Territory sits above the peaks. The four editorial captions have contrasting outlines and yield space to region titles and controls during rotation and zoom.
- Removed 28 unverified trail segments across six regions. All 26 local itineraries keep their numbered stops and text. Dashed overview connections indicate linked regions. Exact local paths remain unverified.
- Rock hatching uses its own mask. A 450 × 450 sample at Mystery Lake showed that only about 9% of the cliff mask overlapped the old land clip. The existing 445 outlines across 21 regions carry no measured elevation or slope access data.
- Updated symbols for 168 landmarks in 21 regions. Trapper’s Homestead now has a single marker at l192, shared by two walks and four equipment symbols. Old links to l196 and separate journal entries remain accessible.
- The Port Remnant toolbar opens a diagram with six sections. The rope between 5 and 6 is distinct from the rail links. Search and direct links support section numbers. The diagram is schematic.

**Chromium checks** covered both palettes in 22 regions, 44 region and label clicks, turns of 0°, 43° and 90°, 484 region pairs, journal persistence, 6,790 combinations of site views, languages and difficulties, and 70 rail diagram states. Positions of all 575 remaining ordinary landmarks matched the previous build. At 1920 × 1080 and 0° and 43°, each run of 96 synthetic pointer events gave 12 coordinate updates with no full map repaint. GPU acceleration was off. No physical display FPS measurements were made.

**Next steps** include surveying Clearcut and Lake Cabins, both sides of the dam, the homestead and nearby structures, and the Anna Island shoreline and tracks. See the [roadmap](ROADMAP.md#en). Restoring the development backup and rebuilding produced identical site files.

### Desktop world map · r25

[Pages deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51939022069) · [Changes](https://github.com/btwProjectStudio/tld-atlas/compare/80e8238fce7ee451a0a570f14ac1799c40f13754...6fe5ed55e0e6850176e03d2c354e43761f56d3c6)

- Hover over land, a label or a region in the list to outline the region on the sheet. Click land to open the region with the current pin visibility settings.
- Labels leave room near exits and along the selected route. Separate lines show the outbound door and return window at the dam. The cave and the foot crossing into Ash Canyon have separate endpoints. Sampling 100 segments per curve found no false intersections among 30 curves, down from three in the r24 model.
- Sixteen more equipment pins now open the matching floor in six buildings. This brings the total to 24 links across nine buildings. IDs are unchanged. The links use the existing cards and schematic map.

**Checks.** All 22 land clicks and 22 label clicks passed at 1366 × 810 in Chromium with pins hidden. Checks covered Russian and English labels, region selection and 0°, 43° and 90° rotations in four window sizes from 1024 × 768 to 1920 × 1080. The suite covered 484 ordered region pairs, 6,790 combinations of zone, language and preset, journal persistence and 257 catalogue entries including 22 wildlife entries. Synthetic observations stayed separate by preset.

**Hover workload.** At 1920 × 1080 the test sent 12 bursts of 8 mouse events at each of 0° and 43°. Coordinate updates fell from 96 to 12 for each 96-event sample. Neither version repainted the full map during hover. Headless Chromium ran with GPU acceleration disabled. Physical display FPS and input latency remain unmeasured.

**Follow-up.** Scale, terrain, passages and fixture positions need in-game checks. Dashed lines indicate connections between exits. This release adds no field measurements of item or animal spawn rates. The development backup includes the site sources, tests and reports. The restored site matched the published Git tree.

In a browser with cached r24, the update button loaded build 25. The live site outlined Mystery Lake on hover, opened it on a land click outside its label and returned to the world on Esc. Pins stayed hidden.

### Map pins, taps and floors · r24

[Pages deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51933054507) · [Angler’s Den workbench](https://btwprojectstudio.github.io/tld-atlas/?lang=en&region=ash-canyon&point=m13-213) · [Changes](https://github.com/btwProjectStudio/tld-atlas/compare/b21e37c6a7a58c019855e8122663caa1411cf5ce...80e8238fce7ee451a0a570f14ac1799c40f13754)

- Labels no longer displace whole groups. One tap opens a group with optional zoom and bilingual search for eight or more entries. The opening tap no longer selects a row under the finger.
- A shared link draws the chosen pin without enabling its category. Other pins stay hidden until requested. Turning preserves relative zoom.
- Eight fixtures share the schematic anchors of Angler’s Den, Camp Office and Lonely Lighthouse. Nine controls open the corresponding floor and stop. Camp Office has a stove option for each floor. The Den now uses the existing building symbol on dry land. Its yard card clarifies the approach to Broad Falls. The journal IDs are unchanged.
- The two hardest presets exclude 32 unconfirmed hammer pins from totals, map results, links and saved filters. Players can still record a hammer. The full index contains 6,669 pins. Each of the two hardest presets shows 6,321 after all exclusions.

| Chromium viewport | IDs reachable through pins and groups in r23 | In r24 | Ash Canyon |
|---|---:|---:|---:|
| 1366 × 810 | 4,306 | 6,669 | 283 → 400 |
| 390 × 844 | 2,876 | 6,669 | 245 → 400 |

The check covers all 22 regions fitted to the screen with All pins enabled and an empty journal. It counts unique IDs in hit targets. All target centres were accessible at six viewport sizes in r24. Separate scenarios exercised clicks, emulated taps, search and deep links. All 27 suites passed. They covered 6,790 card variants in two languages across five presets, a synthetic r6 journal import and local updates from r19, r21 and r23. Both test profiles, incomplete inspections and the floor-specific photo survived the r23 update.

The r24 backup includes sources, portable HTML, tests and reports/r24. The r23 backup is preserved. Open work includes field measurements, review of inherited data and permissions, preset-specific observations and physical device testing. The underlying index and terrain remain unchanged. Chromium with GPU disabled gives no physical phone or high-refresh display performance result.

### Project authorship and illustrations · r23

[GitHub Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51929068741) deployed r23. [Development and localization](CREDITS.md#en) and [map sources](https://github.com/btwProjectStudio/tld-atlas/blob/gh-pages/SOURCES.md) now have separate sections. The README replaces old beta previews with online search, personal finds and journal transfer demos. Previous release archives are unchanged.

- The only web changes are the source notes and build manifest. Application logic, pins, routes, contours and license files match r22.
- Seven checks passed. Chromium covered 22 offline regions, import from r6 and updates from r19, r21 and r22. Both test profiles, incomplete inspections and the personal photo on the correct floor survived the r22 update. The new source notes were available offline. The source ZIP, portable HTML and SHA-256 sums are backed up.
- Independent in-game verification of coordinates and contours and a review of permissions for inherited data remain open.

### Personal finds in search · r22

[GitHub Pages](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51926926077) deployed the update. A search could fail after a completed inspection on an unnamed site in r21. Reproduced with a hacksaw on m3-21 and fixed in both languages. Changing difficulty or reopening an inspection updates results without changing the journal. Verified the live update from r21 to r22, the build number in About, a search for lake and a return to the world with pins hidden.

- Region and type counts matched a full scan in 690 combinations.
- Twelve checks passed, including importing two r6 runs, upgrading from r19 and r21, offline access to personal photos by floor, journal export without photos, 22 regions offline, 1,407 inspection stops, mouse, touch emulation, keyboard and search return. Private backup, HTML and checksums saved.
- A separate paired r21 and r22 trial measured 77.45 and 71.10 ms for global search with 9 and 8 long tasks above 50 ms respectively. Median main-thread time per word was 435.4 and 437.75 ms. A consistent performance gain is unproven. Next, isolate layout and paint costs with large journals. Independent geographic measurements remain outstanding.

### Direct comparison with r6

Median milliseconds to the second animation callback in software Chromium 158. Russian UI, Mystery Lake, order r6, r19, r21, r21, r19, r6. Six samples per site action. For global search, median of the slowest of four input events over ten repetitions of lake. Width 1366 with 4× CPU throttling except the last row, which used an emulated 390-wide viewport without throttling.

| Action | r6 | r19 | r21 |
| --- | ---: | ---: | ---: |
| Open buildings | 238.65 | 91.65 | 77.70 |
| Enter l in buildings | 278.20 | 50.40 | 49.95 |
| Select Plans | 213.85 | 50.45 | 50.15 |
| Global search for lake | 279.80 | 67.85 | 90.00 |
| Open buildings at width 390 | 51.55 | 33.35 | 33.45 |

r6 created 323 rows on open. The first 24 are shown initially in r19 and r21. Results describe the first batch. Global search was slower in r21 than in r19. This test does not measure FPS or physical display latency. Raw data is in the reports directory of the private r22 backup.

Local walks went from 25 in r6 to 26 in r19. Files data.js, coverage.js, geography.js and model.js were byte-identical across the three builds.

### Changes from r19 to r21

- [GitHub Pages deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51925816953) succeeded. Both r20 variants were local. The live checks covered the workbench link, moving to the table without marking it checked, My photos, the build number and the terms link.
- Retired the 143-image external gallery and loader, 495 site and regional values, six area samples and additional bedroll estimates. Activation retires this site's old image cache. Prior standalone copies are unchanged.
- My photos stores player images locally by building and floor. Journal exports exclude photos. Search uses completed inspections. Frequencies are separated by floor and difficulty. Fewer than three inspections show counts only. Unmeasured and zero-hit results are distinct.
- Redrew 39 interface icons and 72 map symbols. System fonts replace the embedded fonts. Updated long-list navigation and local performance diagnostics. No frame rate cap.
- The 749 landmarks, 6,669 pins, 29 connection records and terrain remain unchanged. [Data provenance](https://github.com/btwProjectStudio/tld-atlas/blob/gh-pages/SOURCES.md) remains under review. The private backup includes a staging tool for independent measurements with stable IDs. No new in-game measurements in this cycle. Rights to the full earlier data set and exact diagram accuracy remain unconfirmed. The beta and Steam were unchanged.

### r21 verification

- All 18 test scripts passed. The private backup includes the logs. Coverage includes upgrading two r19 test profiles, a separate empty profile, cache isolation, export and import, spoiler controls, 43° camera rotation, Esc, search, filters, list navigation and all 22 regions offline.
- Both languages, 633 sites, 679 zones, 6,790 card openings across five presets, 1,407 stops, 484 region pairs and 257 categories. Synthetic photo tests covered persistence, deletion, denied storage and quota failures with no outgoing requests. These tests check software behavior and cannot verify in-game locations.
- Chromium 158, software rendering, eight viewport sizes from 320 × 568 through 1920 × 1080. For eight repeated catalogue actions in one run the median time to the second animation callback was 35.4 ms at 1366 with 4× CPU throttling and 33.75 ms at 390 without throttling. Physical devices, high-refresh panels and hardware GPU performance remain untested.
- Verified r19 backup before deployment. Saved a private r21 ZIP with code, tests and logs, standalone HTML and checksums. The public beta archive is unchanged.

### Changes from r6 through r19

The local r6 already included 22 regions, 679 zones, 257 categories, 1,407 inspection stops, deep links, journal and spoiler controls. [r19](https://github.com/btwProjectStudio/tld-atlas/commit/b6b58b50ddaea3e9faa06b2150c315958f4c9168) was deployed.

- r7–r8 retained floor and stop across preset changes and the visible row across languages. Fixed rotation of 168 symbols on 56 diagrams. Added a pair of landmarks from Angler’s Den to Broad Falls and a next-unchecked-stop control.
- r9–r12 improved search, preserved list position on return from a different region and skipped redundant redraws during rotation. Refined Ash Canyon locations.
- r13–r16 added a local smoothness check and improved zoom, filters, keyboard controls, route reversal and reopening search results.
- r17–r19 introduced groups of 24 sites, End and return to the selected row. Closing the list frees its rows. Repeating the same catalogue filter avoids rebuilding the rows. Corrected hangar and lighthouse hints and removed Angler’s Den layout-selection data.

Archived measurements in the r19 CHECKS.md cover separate changes. On a 4× throttled CPU, typing lake went from 348.9 to 79.2 ms in r9–r10. Over 20 zoom actions, intervals above 50 ms fell from 14 to 2 in r13–r14. In r17–r18, scrolling buildings with throttling reduced such intervals from 109 to 17 in 656. Without throttling the count increased from one to four. No unified r6 versus r19 physical-display FPS comparison was performed.

## SHA-256

```text
1eb9dc61069e72310f49650b5a90c5f4a6ca47ca95e767b320a1ecb99efb6623  BPS-Maps-web-r28.bundle
```

[r27 · SHA-256](https://github.com/btwProjectStudio/tld-atlas/blob/1e02bdfce7593a3ed8b76d15bc17cac32379108a/STATUS.md#sha-256) · [r26 · SHA-256](https://github.com/btwProjectStudio/tld-atlas/blob/6b7c0542350ec91a2437e539b800f6879bff3ce9/STATUS.md#sha-256) · [r25 · SHA-256](https://github.com/btwProjectStudio/tld-atlas/blob/5b8d41d5504009524eb654f419c3acedad82dbc7/STATUS.md#sha-256) · [r24 · SHA-256](https://github.com/btwProjectStudio/tld-atlas/blob/1d94343bc207f4a388e236ee7e64dfa99107ac56/STATUS.md#sha-256) · [r23 · SHA-256](https://github.com/btwProjectStudio/tld-atlas/blob/993f2450854bbfa38bb8faef81880d884f0b02b6/STATUS.md#sha-256) · [r22 · SHA-256](https://github.com/btwProjectStudio/tld-atlas/blob/a7cfce9e6e7e74f4fa0ffebc7b0a0b960472f5c4/STATUS.md#sha-256) · [r21 · SHA-256](https://github.com/btwProjectStudio/tld-atlas/blob/a87fbf12e3da3177fd9ec733fbe34ea9e290946a/STATUS.md#sha-256)
