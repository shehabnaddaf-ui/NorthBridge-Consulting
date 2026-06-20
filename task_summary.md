## 📌 ملخص المهمة

تم تحويل الموقع من عرض ثنائي اللغة (عربي + إنجليزي معاً) إلى نظام لغة واحدة في كل مرة مع مبدّل لغة في شريط التنقل.

## 📂 الملفات المعدلة

- `src/constants/translations.ts` — جميع الترجمات (en / ar)
- `src/hooks/useLanguage.ts` — Hook مخصص + Context
- `src/hooks/LanguageProvider.tsx` — Provider يحدّث lang/dir والخط
- `components/ui/LanguageSwitcher.tsx` — مبدّل EN | AR
- `components/layout/Navbar.tsx` — دمج المبدّل
- `components/layout/Footer.tsx` — محتوى بلغة واحدة
- `components/pages/*` — صفحات داخلية محدّثة
- `components/sections/**/*` — أقسام محدّثة
- `components/ui/ContactForm.tsx` — نموذج بلغة واحدة
- `app/layout.tsx` — افتراضي en/ltr
- `app/globals.css` — خط حسب data-language

## 🔧 التعديلات

1. **لغة واحدة فقط** — لا يُعرض العربي والإنجليزي معاً
2. **الافتراضي: English** — `lang="en"`, `dir="ltr"`, Inter
3. **عند AR** — `lang="ar"`, `dir="rtl"`, Tajawal
4. **مبدّل premium** — EN | AR في Navbar (desktop + mobile)
5. **تخزين التفضيل** — localStorage (`northbridge-language`)
6. **بدون مكتبات i18n** — Hook مخصص فقط

## ⚠️ ملاحظات

- حُذف `lib/content.ts` و `BilingualText.tsx`
- Provider في `LanguageProvider.tsx`، Hook في `useLanguage.ts`
- SEO metadata تبقى بالإنجليزية (server-side)

## 💡 تحسينات مستقبلية (اختياري)

- metadata ديناميكية حسب اللغة
- ترجمة مسارات URL (`/ar/about`)
