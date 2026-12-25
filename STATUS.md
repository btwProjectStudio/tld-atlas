# BPS MAPS · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · На [GitHub Pages](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) опубликована r7 · `aa9750f97f24adbc`.** [Верстак в Логове рыбака](https://btwprojectstudio.github.io/tld-atlas/?lang=ru&region=ash-canyon&point=l620&site=l620&floor=0&stop=28) · [Коммит 5a7042b](https://github.com/btwProjectStudio/tld-atlas/commit/5a7042bf157b6602c9a8bd55b12e49bc6353b22d) · [Сборка и развёртывание](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51856453594).

Ветка `gh-pages` содержит только 47 файлов из `dist/` проверенного архива r7. Контрольное дерево Git — `51094a70b0332fa695ddb02398235726e1f26740`. Относительно [r5](https://github.com/btwProjectStudio/tld-atlas/commit/0709a40f1d7c9071a535660da045a73e995821a2) изменены 16 файлов. Название версии на экране осталось `v2.0.0 stable`. Для точной сверки используйте [build.js](https://btwprojectstudio.github.io/tld-atlas/build.js). Бета [v1.0.0beta](https://github.com/btwProjectStudio/tld-atlas/releases/tag/v1.0.0beta) и руководство Steam не менялись.

### Проверка перед публикацией

- Chromium 158, программная отрисовка. В локальной копии с тем же путём сайта r5 предложила обновление. После перехода на r7 без сети сохранились оба тестовых прохождения, выбор активного профиля, журнал, личная метка, запасы, фильтры, находки, осмотры и нулевая проверка. В пустом профиле личных данных нет. Импорт и экспорт проверены.
- Все 22 региона открылись без автоматического раскрытия меток. Проверены явное раскрытие, сброс фильтра, старые ссылки, Esc, поворот на 43°, обе локализации и автономный запуск. На 8 размерах экрана в каждом языке проверены подписи регионов и границы окон. Эмуляция касаний не заменяет проверку на физических телефонах.
- Проверены 484 пары регионов, 56 направлений переходов, 633 объекта и 679 зон. В пяти режимах на двух языках открыты 6 790 карточек и 514 сравнений. Проверены 1 407 точек осмотра, 479 позиций галереи и 143 уникальных кадра из автономного набора.
- В локальных тестах уточнены селекторы для видимых строк добычи и пяти уровней сложности. Встроенные проверки архива могут также захватывать скрытые региональные строки и наблюдения без координат. При имитации обновления время файлов должно соответствовать новой выкладке. Оригинальные ZIP и файлы сайта сохранены без этих тестовых правок.

### Проверка сайта

GitHub Actions подтвердил успешное развёртывание. На сайте проверена метка `aa9750f97f24adbc`. В браузере с сохранённой r5 ссылка сначала открыла кровать и потеряла параметр `stop=28`. После закрытия карточки появилось предложение обновить карту. После обновления и повторного открытия исходной ссылки выбрана точка 6 «Верстак». Выбор сохранился при перезагрузке на обоих языках. Счётчик остался 0 из 9.

Если открылась r5, дождитесь кнопки «Новая версия готова · обновить» и нажмите её при подключении к сети. Затем заново откройте исходную ссылку. Не очищайте данные сайта с личным журналом.

### Следующий шаг

Для воспроизведения опубликованного поведения брать r7. [Внутренняя r8 и её контрольные суммы](https://github.com/btwProjectStudio/tld-atlas/blob/07da4e6e765e93c6291ecb97b4427b3a2bc0baa4/STATUS.md#sha-256) сохранены отдельно. Кнопка «Следующая» из r8 на сайте отсутствует. Изменения фильтра «Мои записи» остаются в черновике. В r7, как и в r5, этот фильтр может включать категории с других сложностей. Отдельно проверить Safari на iPhone и Chrome на Android, прокрутку длинных списков и первый поворот. Стабильные 60 FPS не подтверждены. Варианты дальнейшего развития записаны в ROADMAP.md из архива.

## EN

**26 December 2026 · [GitHub Pages](https://btwprojectstudio.github.io/tld-atlas/?lang=en) runs r7 · `aa9750f97f24adbc`.** [Angler’s Den workbench](https://btwprojectstudio.github.io/tld-atlas/?lang=en&region=ash-canyon&point=l620&site=l620&floor=0&stop=28) · [Commit 5a7042b](https://github.com/btwProjectStudio/tld-atlas/commit/5a7042bf157b6602c9a8bd55b12e49bc6353b22d) · [Deployment](https://github.com/btwProjectStudio/tld-atlas/actions/runs/51856453594).

The 47 files on `gh-pages` exactly match the r7 archive’s `dist/` tree. Sixteen changed since [r5](https://github.com/btwProjectStudio/tld-atlas/commit/0709a40f1d7c9071a535660da045a73e995821a2). The display version remains `v2.0.0 stable`. Check [build.js](https://btwprojectstudio.github.io/tld-atlas/build.js) to identify the build. The [v1.0.0beta release](https://github.com/btwProjectStudio/tld-atlas/releases/tag/v1.0.0beta) and Steam guide are unchanged.

### Before deployment

- Chromium 158 without GPU. A local r5 installation offered the update. The offline r7 reload preserved two synthetic runs, active profile, journal, personal pin, supplies, filter, finds, surveys and an explicit zero. A new profile was empty. Import and export passed.
- All 22 regions opened without spoilers. Deliberate reveal, filter reset, old links, Esc, a 43° turn, touch emulation and offline launch passed. Both languages passed layout checks at eight screen sizes.
- Coverage included 484 region pairs, 56 directed connections, 633 sites and 679 zones across five modes and two languages. Checked 6,790 cards, 514 comparison views, 1,407 inspection points, 479 gallery slots and 143 unique offline images.
- Local test selectors distinguished visible loot from hidden regional rows and difficulty rows from observations without coordinates. The upgrade harness used deployment timestamps. The original archive and published app were unchanged by these test adjustments.

### Live checks

GitHub Actions confirmed deployment. The live manifest returned `aa9750f97f24adbc`. A browser with cached r5 first selected the bed and dropped `stop=28`. Closing the dialog exposed the update prompt. Applying the update and reopening the original link selected stop 6, Workbench. Selection survived reloads in both languages and the count remained 0 of 9.

If r5 is still cached, use “Update ready · reload” while online, then reopen the original link. Do not clear site data containing your journal.

### Next steps

Reproduce the live site from r7. [Internal r8 and checksums](https://github.com/btwProjectStudio/tld-atlas/blob/07da4e6e765e93c6291ecb97b4427b3a2bc0baa4/STATUS.md#sha-256) are separate. The Next button and draft journal filter changes are outside this deployment. As in r5, My records may list categories from other difficulty settings. Test physical iPhone Safari and Android Chrome, long lists and first-turn latency. Sustained 60 FPS remains unverified. See ROADMAP.md in the development archive.

## SHA-256

```text
d8aab7222c0bdb28a73f31280adfc8509c3d5f8397deb94b654ef4481637ab93  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r7.html
003dfff2dd6bf0718b7f48262c5563ef72f57df88230cae48c9969e7cdcf7a0e  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r7.zip
```
