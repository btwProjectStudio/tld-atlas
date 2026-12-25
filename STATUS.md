# BPS Maps · The Long Dark

[Русский](#ru) · [English](#en) · [SHA-256](#sha-256)

## RU

**26 декабря 2026 · [Открыть карту](https://btwprojectstudio.github.io/tld-atlas/?lang=ru) · [r12](https://github.com/btwProjectStudio/tld-atlas/commit/8bf279f2907577f2e1e33cc0d02ebaac16bc095b) · `1c63a6e4bfed15dd`**

[Золотая шахта](https://btwprojectstudio.github.io/tld-atlas/?lang=ru&region=ash-canyon&point=l292&site=l292&floor=0) · [Демонстрация](UPDATES.md#ru) · [Обратная связь](https://github.com/btwProjectStudio/tld-atlas/issues/1) · [Предыдущие проверки](https://github.com/btwProjectStudio/tld-atlas/blob/06e89d58b7f52aa37ffac86fafb166625ae2106b/STATUS.md)

- При повороте региона повторно используется готовая карта, если новый фрагмент имел бы такое же или меньшее разрешение. При дальнейшем приближении подробный слой загружается. Частота кадров не ограничена.
- Проверены 12 комбинаций масштаба, угла и размера экрана. На ±43° при масштабе 2,6 и окне 1920 × 1080 пиксели и точки нажатия совпали с полноразмерным региональным слоем при той же камере.
- Программный Chromium, DPR 1,5, три чистых профиля для r11 и для изменения отрисовки. Медиана ожидания полной детализации при первом повороте на 43° снизилась с 1188 до 124 мс. До первого кадра прошло 21 → 24 мс, при повторном повороте до полной детализации 89 → 102 мс. В финальной r12 первый поворот занял 118 мс, в серии из 20 поворотов зафиксирован интервал между кадрами 550 мс. Физические экраны и GPU пока не проверены.
- После выбора результата из другого региона и возврата в поиск сохраняются порядок и место строки. Проверены ширины 320, 390 и 1366, оба языка, ввод нового запроса и два журнала при обновлении с r11.
- Молот по [наблюдениям Kycko](https://images.steamusercontent.com/ugc/2348133277475265964/3FAC57ACF5C18AB77461B8E1A8B2B0641D5429EB/) относится к развалинам снаружи перед входом в Золотую шахту. Число 16/100 показано отдельно для «Незваного гостя» v2.27. Все пять сложностей проверены, точная постройка не выбрана.
- Дальше — выделить причину длинного кадра при повторных поворотах, проверить прокрутку длинной выдачи и получить замеры с реальных мобильных устройств и экранов высокой частоты.

## EN

**26 December 2026 · [Open map](https://btwprojectstudio.github.io/tld-atlas/?lang=en) · r12 · `1c63a6e4bfed15dd`**

[Gold Mine](https://btwprojectstudio.github.io/tld-atlas/?lang=en&region=ash-canyon&point=l292&site=l292&floor=0) · [Demo](UPDATES.md#en) · [Feedback](https://github.com/btwProjectStudio/tld-atlas/issues/1)

- Regional turns reuse the existing terrain when the replacement crop would have equal or lower resolution. Further zoom still requests detail. In software Chromium at 1920 × 1080, DPR 1.5, median first-turn readiness at 43° fell from 1188 to 124 ms across three fresh profiles per renderer. Repeat turns measured 89 → 102 ms. A 550 ms frame interval in the final 20-turn test needs investigation.
- Reopening search after jumping to a different region keeps the selected result in place. Tested at 320, 390 and 1366 px, in both languages, with a two-profile offline upgrade from r11.
- The Gold Mine card separates the outside hammer survey from interior loot. Tested all five presets. Exact ruin coordinates, real displays and mobile hardware remain unverified.

## SHA-256

```text
3391312a697b0b00b5f475a9b845a953e412f7b4c16e3c2fc774aa7d8c54e0e2  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r12.html
a5340664dbacfa3f7275228ba988ccedd5cb5f71169ef07546f2869ce0aa3f75  BPS-MAPS-TLD-v2.0.0-stable-RU-EN-r12.zip
```
