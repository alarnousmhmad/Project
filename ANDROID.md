# تطبيق سَند Android

يستخدم تطبيق Android غلاف Capacitor فوق حزمة Vite نفسها، لذلك تبقى المصادقة والمزامنة مع Supabase والواجهة مشتركة مع نسخة الويب.

## المتطلبات

يتطلب البناء Node.js 18 أو أحدث، Java JDK 21، وAndroid SDK. يحتاج المشروع إلى منصة Android API 34 على الأقل. لا يحتاج APK إلى service-role key؛ يستخدم مفتاح Supabase publishable الموجود في إعدادات الواجهة.

## البناء

من جذر المشروع:

```bash
npm install
npm run android:apk
```

ينتج الملف في:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

نسخة `debug` موقعة بمفتاح debug ومناسبة للتجربة والتثبيت اليدوي، وليست إصدار متجر. لإصدار متجر يجب إنشاء keystore خاص، وضبط توقيع release، ثم بناء AAB أو APK release.

## التثبيت على جهاز موصول

بعد تفعيل USB debugging:

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

## ملاحظات

تعمل الروابط الداخلية داخل WebView. يتطلب تسجيل الحساب تأكيد البريد وفق إعدادات Supabase. لم يتم تفعيل Push notifications أو deep links الأصلية؛ التذكير الحالي واجهة محلية كما في نسخة الويب.
