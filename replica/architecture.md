# Architecture — سَند

## القرار التقني
- Web app: Vite + JavaScript ES modules، لأن المشروع الحالي ثابت وخفيف ولا يحتاج خادمًا في النسخة التجريبية.
- Styling: CSS tokens and component classes، مع مسارات مستقرة تناسب GitHub Pages.
- Data: localStorage تحت مفتاح واحد، مع طبقة state قابلة لاستبدالها بقاعدة بيانات لاحقًا.
- Auth/backend: خارج النسخة الحالية؛ لا توجد مفاتيح أو بيانات حقيقية.
- Hosting: GitHub Pages عبر GitHub Actions.

## الجداول/الكيانات المستقبلية
- users: id, display_name, locale, reminder_time, created_at.
- circles: id, owner_id, invite_code, status, created_at.
- circle_members: circle_id, user_id, role, joined_at.
- daily_portions: id, date, start_page, end_page, surah_label.
- completions: portion_id, user_id, completed_at.
- reminders: user_id, enabled, local_time, timezone.

في النسخة الحالية تُحاكى هذه الكيانات داخل `src/data.js` و`src/state.js` ولا تُرسل إلى شبكة.

## المسارات
| method | path | purpose | flow |
|---|---|---|---|
| GET | `/` | الصفحة الرئيسية والبدء | F01 |
| GET | `/reader` | القارئ التجريبي | F03 |
| GET | `/circle` | أعضاء الرفقة ورمز الدعوة | F01/F02/F03 |
| GET | `/adhkar` | الأذكار والعداد والتذكير | F04 |
| GET | `/settings` | اللغة والوضع وإعادة الضبط | عام |

## ترتيب البناء
1. Shell والصفحة العامة S01.
2. الحلقة الأساسية: ورد اليوم → القارئ → إتمام الورد.
3. الرفقة ورمز الدعوة.
4. الأذكار والتذكير والإعدادات.
5. الحالات المحلية والتجاوب وإمكانية الوصول.

## المخاطر
- المزامنة الفورية بين سبعة مستخدمين تحتاج backend وصلاحيات.
- محتوى المصحف يحتاج مصدرًا مرخصًا وواجهة قراءة حقيقية.
- الإشعارات تحتاج خدمة دفع وصلاحيات الجهاز.

## المرحلة التالية
بناء tokens ومواصفات المكونات ثم توصيلها بالصفحات الحالية.
