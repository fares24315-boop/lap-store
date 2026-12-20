# LabPro - موقع + برنامج إدارة معامل التحاليل

## محتويات المجلد
| الملف | وظيفته |
|---|---|
| `index.html` | صفحة الهبوط (هي اللي تظهر في جوجل) |
| `app/index.html` | البرنامج نفسه (مستبعد من جوجل بـ noindex) |
| `robots.txt` و `sitemap.xml` | لمحركات البحث |
| `_headers` | رؤوس الأمان لـ Cloudflare Pages |
| `404.html` | صفحة الخطأ |
| `manifest.webmanifest` و `favicon.svg` | الأيقونة وإعدادات التثبيت |
| `set-domain.js` | يضع دومينك الحقيقي في الملفات |

## 1) ضع الدومين الحقيقي
قبل الرفع، لو عندك دومين جاهز (أو عرفت اسم موقعك على Cloudflare):
```
node set-domain.js https://your-domain.com
```
ولو لسه معندكش، ارفع الأول وخد الرابط من Cloudflare (شكله `اسم-مشروعك.pages.dev`) ثم نفّذ الأمر ده بالرابط وارفع التعديل.

## 2) الرفع على GitHub
1. اعمل حساب على github.com ثم New repository، سمّه مثلاً `labpro-site`.
2. الطريقة الأسهل: اضغط "uploading an existing file" واسحب كل محتويات المجلد (مش المجلد نفسه) ثم Commit changes.
3. أو بالأوامر داخل المجلد:
```
git init
git add .
git commit -m "LabPro site"
git branch -M main
git remote add origin https://github.com/USERNAME/labpro-site.git
git push -u origin main
```
> تأكد إن ملف `_headers` و `.gitignore` اترفعوا (ملفات تبدأ بنقطة أو شرطة قد تختفي في بعض الأدوات).

## 3) النشر على Cloudflare Pages
1. ادخل dash.cloudflare.com ثم Workers & Pages ثم Create ثم Pages ثم Connect to Git، واختر الريبو.
2. الإعدادات: Framework preset = None، Build command = اتركه فارغاً، Build output directory = `/` (أو اتركه فارغاً).
3. Save and Deploy، وبعد دقيقة هتاخد رابط `xxxx.pages.dev`. ممكن تختلف أسماء القوائم قليلاً بحسب تحديثات Cloudflare.
4. دومين خاص: من تبويب Custom domains أضف دومينك واتبع الخطوات.
5. بديل بدون GitHub: من الطرفية داخل المجلد `npx wrangler pages deploy .`

## 4) جوجل سيرش كونسول
1. ادخل search.google.com/search-console ثم Add property.
2. لو عندك دومين خاص على Cloudflare: اختر Domain واتبع التوثيق بسجل TXT في DNS (الأسهل ولو الدومين على Cloudflare بيتضاف بضغطة).
3. لو بتستخدم رابط `pages.dev` فقط: اختر URL prefix ووثّق بوسم HTML. الصق الوسم في `index.html` مكان السطر المعلّق `google-site-verification`، وارفع التعديل، ثم Verify.
4. من قائمة Sitemaps أضف `sitemap.xml` وSubmit.
5. من URL Inspection اكتب رابط موقعك واضغط Request indexing.
6. الظهور في جوجل ياخد أيام لأسابيع، وده طبيعي.

## تنبيهات مهمة
- **كلمات المرور في البرنامج على مستوى المتصفح فقط.** أي حد يفتح `/app/` يقدر يستخدم البرنامج على جهازه، وبيانات كل جهاز منفصلة. لا تعتبرها حماية قوية. ولو عايز تقصر الوصول على موظفيك، فعّل **Cloudflare Access** (Zero Trust) على المسار `/app/*`.
- بيانات المرضى لا تُرفع لأي خادم، وكل نسخة احتياطية تحتوي بيانات حساسة، فاحتفظ بها في مكان آمن وفضّل النسخ المشفرة.
- تأكد من متطلبات قانون حماية البيانات الشخصية قبل تشغيل البرنامج على مرضى حقيقيين.
