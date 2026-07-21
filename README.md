# BuildFund — نمونه اولیه قابل کلیک

مارکت‌پلیس تأمین مالی ساخت‌وساز. این یک پروژه مستقل React + Vite است — هیچ وابستگی‌ای به claude.ai ندارد و می‌توانید آن را روی دامنه خودتان دیپلوی کنید.

## اجرای لوکال (برای ارائه)

```bash
npm install
npm run dev
```

سپس آدرس نمایش‌داده‌شده (معمولاً `http://localhost:5173`) را در مرورگر باز کن. برای ارائه، مرورگر را با کلید `F11` تمام‌صفحه کن.

## ساخت نسخه نهایی (Production Build)

```bash
npm run build
npm run preview
```

خروجی نهایی در پوشه `dist/` قرار می‌گیرد و آماده آپلود روی هر هاستی است.

## دیپلوی روی دامنه اختصاصی (پیشنهادی)

### گزینه ۱: Vercel
1. این پوشه را به یک ریپوی گیت‌هاب پوش کن.
2. در [vercel.com](https://vercel.com) وارد شو و ریپو را وصل کن.
3. Vercel به‌صورت خودکار `npm run build` را اجرا و سایت را منتشر می‌کند.
4. در تنظیمات پروژه، دامنه اختصاصی خودت (مثلاً `buildfund.ir`) را اضافه کن.

### گزینه ۲: Netlify
1. همان مراحل بالا؛ Build command: `npm run build`، Publish directory: `dist`.

### گزینه ۳: هاست شخصی
فقط محتوای پوشه `dist/` را بعد از `npm run build` روی هر هاست استاتیکی (cPanel، Nginx و ...) آپلود کن.

## ساختار پروژه

```
buildfund/
├── index.html          ← عنوان تب و متادیتا (برند BuildFund)
├── public/favicon.svg   ← آیکون سایت
├── src/
│   ├── App.jsx          ← کل اپلیکیشن (تمام صفحات و داشبوردها)
│   ├── main.jsx         ← نقطه ورود React
│   └── index.css        ← استایل پایه + Tailwind
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## نکات

- تمام داده‌ها فرضی هستند (`src/App.jsx`، آرایه‌های `PROJECTS`, `paymentHistory`, `materialsCatalog` و...) — برای اتصال به داده واقعی، این بخش‌ها را با فراخوانی API جایگزین کن.
- فونت از Google Fonts بارگذاری می‌شود (نیاز به اینترنت در زمان اجرا دارد). برای استفاده آفلاین کامل، فونت Vazirmatn و JetBrains Mono را دانلود و به‌صورت لوکال در `public/fonts` قرار بده و در `src/index.css` با `@font-face` جایگزین کن.
