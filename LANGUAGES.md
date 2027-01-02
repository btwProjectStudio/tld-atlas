# BPS MAPS 2027 v4.0beta · Языки / Languages

[Русский](GitHub/RU.md) · [English](GitHub/EN.md)

На ПК в автономном HTML проверено переключение 37 вариантов языка, поиск по названиям регионов и типам предметов, верхняя панель и запись выбранного языка. Арабский, иврит и фарси используют направление справа налево. На перезагрузке проверено восстановление последнего выбора. Это функциональная проверка. Полную редактуру всех языков носителями не проводили.

In the standalone desktop build we checked 37 language options, searches for region names and item types, the top bar and saving the selected language. Arabic, Hebrew and Persian use right-to-left layout. Reloading restored the last selection. This is a functional check. Native speakers have not reviewed every string.

В основном каталоге 3757 уникальных контекстов. Первые четыре числовые колонки в сумме дают размер каталога. Учитываются исходные или прямые строки, строки из шаблонов, совпадения с английским для проверки и пропуски. Последняя колонка отдельно показывает записи для сверки среди 622 дополнительных английских терминов и фраз без исходной русской пары. Это не число видимых ошибок. Совпадения могут включать имена собственные. При отсутствии перевода в украинской, белорусской и казахской версиях используется русский текст, в остальных дополнительных словарях — английский.

The main catalogue contains 3757 contexts. The first four counts sum to that figure. They cover source or direct strings, generated phrases, English matches needing review and gaps. The last column flags entries for review among 622 additional English terms or phrases without a Russian source pair. These counts do not measure visible errors. Identical spellings may include proper names. Ukrainian, Belarusian and Kazakh use Russian when a translation is missing. Other added language options use English.

| Код / ID | Язык / Native name | English | Прямые / Direct | Шаблоны / Composed | Совпало / Same | Пробелы / Gaps | Доп. сверка / Extra |
|---|---|---|---:|---:|---:|---:|---:|
| ru | <bdi>Русский</bdi> | Russian | 3757 | 0 | 0 | 0 | 622 |
| en | <bdi>English</bdi> | English | 3757 | 0 | 0 | 0 | 0 |
| es | <bdi>Español</bdi> | Spanish | 3738 | 0 | 19 | 0 | 25 |
| de | <bdi>Deutsch</bdi> | German | 2395 | 41 | 31 | 1290 | 565 |
| fr | <bdi>Français</bdi> | French | 2375 | 41 | 49 | 1292 | 567 |
| it | <bdi>Italiano</bdi> | Italian | 2386 | 41 | 35 | 1295 | 562 |
| pl | <bdi>Polski</bdi> | Polish | 2408 | 41 | 14 | 1294 | 564 |
| uk | <bdi>Українська</bdi> | Ukrainian | 2422 | 41 | 1 | 1293 | 564 |
| tr | <bdi>Türkçe</bdi> | Turkish | 2414 | 41 | 8 | 1294 | 561 |
| pt-BR | <bdi>Português (Brasil)</bdi> | Brazilian Portuguese | 2401 | 41 | 21 | 1294 | 564 |
| pt-PT | <bdi>Português (Portugal)</bdi> | European Portuguese | 2405 | 41 | 19 | 1292 | 565 |
| nl | <bdi>Nederlands</bdi> | Dutch | 2349 | 41 | 75 | 1292 | 565 |
| sv | <bdi>Svenska</bdi> | Swedish | 2400 | 41 | 26 | 1290 | 564 |
| nb | <bdi>Norsk bokmål</bdi> | Norwegian Bokmål | 2395 | 41 | 27 | 1294 | 564 |
| fi | <bdi>Suomi</bdi> | Finnish | 2406 | 41 | 17 | 1293 | 564 |
| ja | <bdi>日本語</bdi> | Japanese | 2413 | 41 | 1 | 1302 | 565 |
| ko | <bdi>한국어</bdi> | Korean | 2414 | 41 | 4 | 1298 | 561 |
| zh-CN | <bdi>简体中文</bdi> | Simplified Chinese | 2411 | 41 | 3 | 1302 | 564 |
| zh-TW | <bdi>繁體中文</bdi> | Traditional Chinese | 2418 | 41 | 1 | 1297 | 564 |
| ar | <bdi>العربية</bdi> | Arabic | 2067 | 51 | 0 | 1639 | 554 |
| hi | <bdi>हिन्दी</bdi> | Hindi | 2067 | 51 | 0 | 1639 | 554 |
| id | <bdi>Bahasa Indonesia</bdi> | Indonesian | 2051 | 51 | 16 | 1639 | 554 |
| vi | <bdi>Tiếng Việt</bdi> | Vietnamese | 2066 | 51 | 1 | 1639 | 554 |
| th | <bdi>ไทย</bdi> | Thai | 2067 | 51 | 0 | 1639 | 554 |
| da | <bdi>Dansk</bdi> | Danish | 2034 | 51 | 33 | 1639 | 554 |
| cs | <bdi>Čeština</bdi> | Czech | 2060 | 51 | 7 | 1639 | 554 |
| sk | <bdi>Slovenčina</bdi> | Slovak | 2061 | 51 | 6 | 1639 | 554 |
| hu | <bdi>Magyar</bdi> | Hungarian | 2063 | 51 | 4 | 1639 | 554 |
| ro | <bdi>Română</bdi> | Romanian | 2052 | 51 | 15 | 1639 | 554 |
| bg | <bdi>Български</bdi> | Bulgarian | 2067 | 51 | 0 | 1639 | 554 |
| el | <bdi>Ελληνικά</bdi> | Greek | 2067 | 51 | 0 | 1639 | 554 |
| sr | <bdi>Српски</bdi> | Serbian | 2067 | 51 | 0 | 1639 | 554 |
| hr | <bdi>Hrvatski</bdi> | Croatian | 2059 | 51 | 8 | 1639 | 554 |
| kk | <bdi>Қазақша</bdi> | Kazakh | 2067 | 51 | 0 | 1639 | 554 |
| be | <bdi>Беларуская</bdi> | Belarusian | 2067 | 51 | 0 | 1639 | 554 |
| he | <bdi>עברית</bdi> | Hebrew | 2067 | 51 | 0 | 1639 | 554 |
| fa | <bdi>فارسی</bdi> | Persian Farsi | 2067 | 51 | 0 | 1639 | 554 |
