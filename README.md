# أبو حلب · Abo Halab

صفحة تواصل شخصية: تلغرام، إنستغرام، تيك توك، فيسبوك، والدفع عبر شام كاش.
موقع ثابت بدون بناء (HTML + CSS + JS)، يشتغل على GitHub Pages كما هو، وعلى أي دومين.

## التشغيل على GitHub Pages
1. Settings → Pages → Build and deployment → Source: **Deploy from a branch**.
2. Branch: **main**، المجلد: **/ (root)**، ثم Save.
3. بعد دقيقة تقريباً تصير الصفحة على `https://gh-zx.github.io/Abo-Halab/`.

## ربط دومين خاص لاحقاً
- Settings → Pages → Custom domain، واكتب الدومين (GitHub يضيف ملف `CNAME` تلقائياً).
- عند مزوّد الدومين: سجل `CNAME` لـ `www` يشير إلى `gh-zx.github.io`، أو سجلات `A` للدومين الأساسي حسب تعليمات GitHub.
- كل المسارات بالصفحة نسبية، فما في شي لازم يتعدّل غير `og:image` بـ `index.html` (رابط صورة المعاينة لازم يكون كامل).

## التعديل
- الروابط والمعرّفات: داخل `index.html`.
- النصوص بالعربي والإنكليزي: كائن `WORDS` بأول `app.js` (والنص العربي الافتراضي بـ `index.html`).
- الألوان: متغيرات `:root` و`[data-theme="dark"]` بأول `styles.css`.
- رمز شام كاش: `assets/shamcash-qr.svg` (للصفحة) و`assets/shamcash-qr.png` (لزر الحفظ).

الخطوط: Reem Kufi وIBM Plex Sans Arabic، مستضافة داخل المستودع، بترخيص SIL OFL 1.1 (`assets/fonts/`).
