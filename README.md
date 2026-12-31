# Pandalingo

وب‌سایت فارسی پاندا لینگو با Next.js، React و Tailwind CSS.

## اجرا در توسعه

```bash
npm install
npm run dev
```

## ساخت نسخه استاتیک

```bash
npm run build
```

خروجی در پوشه `out/` قرار می‌گیرد.

## انتشار روی GitHub Pages

Workflow موجود در `.github/workflows/deploy.yml` با هر push به شاخه `main` پروژه را build و روی GitHub Pages منتشر می‌کند.

در تنظیمات مخزن به مسیر **Settings → Pages → Build and deployment** بروید و **GitHub Actions** را انتخاب کنید.

آدرس پیش‌فرض پروژه:
`https://lucifer-ir.github.io/pandalingo-ir/`

## نکته فنی

این پروژه با `output: "export"` ساخته می‌شود؛ در نتیجه routeها و قابلیت‌هایی که نیازمند سرور Node.js هستند (مانند API Route و Server Actions) روی GitHub Pages اجرا نمی‌شوند. برای قابلیت‌های داینامیک باید API جداگانه استفاده شود.
