import React from 'react';
import { Link } from 'react-router-dom';
import { BookCheck, Database, ShieldAlert, WifiOff } from 'lucide-react';
import { REFERENCES } from '@/src/data';
import { toPersianDigits } from '@/src/utils/persian';
import { BrandLogo } from '@/src/components/common/BrandLogo';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8 max-w-3xl">
      <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 sm:p-8 space-y-4">
        <BrandLogo size="lg" />
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          درباره فانتوم‌یار، حریم خصوصی و ایمنی آموزشی
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          «فانتوم‌یار» با هدف ارائه یک همراه منظم، مستند و کاربردی برای دانشجویان دندانپزشکی در دوره آزمایشگاه پره‌کلینیک طراحی شده است؛ به‌طوری که در محیط آزمایشگاه (حتی در صورت محدودیت دسترسی به اینترنت) سریع، خوانا و قابل اتکا باشد.
        </p>
      </header>

      {/* Privacy & Local Storage */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 space-y-3">
        <div className="flex items-center gap-2.5">
          <Database className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            حریم خصوصی و نگهداری محلی داده‌ها
          </h2>
        </div>
        <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc list-inside">
          <li>برای استفاده از فانتوم‌یار به ایجاد حساب کاربری یا ورود نیاز نیست.</li>
          <li>هیچ پایگاه‌داده خارجی یا سرور ردیابی (Analytics / Tracking) در این برنامه وجود ندارد.</li>
          <li>
            تمامی ترجیحات دانشجو (موضوعات ذخیره‌شده، پیشرفت مراحل، یادداشت‌ها، تم و اندازه قلم) منحصراً در حافظه محلی همین دستگاه ذخیره می‌شوند.
          </li>
          <li>
            از وارد کردن هرگونه اطلاعات هویتی یا محرمانه بیماران در بخش یادداشت‌ها اکیداً خودداری کنید.
          </li>
        </ul>
      </section>

      {/* Educational Safety & Supervision */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 space-y-3">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            ایمنی آموزشی و حدود کاربرد
          </h2>
        </div>
        <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc list-inside">
          <li>
            تمامی محتوای این سامانه مربوط به تمرین‌های شبیه‌سازی‌شده فانتوم است و جایگزین آموزش درمان روی بیمار واقعی نیست.
          </li>
          <li>
            انجام تمرین‌های آزمایشگاهی همواره نیازمند حضور و نظارت مستقیم استاد راهنما و رعایت مقررات دانشکده است.
          </li>
          <li>
            فانتوم‌یار به‌صورت خودکار یا مستقل صحت بالینی و کیفیت کار عملی شما را تأیید نمی‌کند.
          </li>
        </ul>
      </section>

      {/* Content Integrity */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 space-y-3">
        <div className="flex items-center gap-2.5">
          <BookCheck className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            اصالت و شفافیت منابع علمی
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          ساختار داده‌های فانتوم‌یار به‌گونه‌ای طراحی شده است که هر مبحث و هر گام آموزشی بتواند به کتب مرجع معتبر دندانپزشکی، منابع دانشگاهی رسمی و تصاویر دارای مجوز مشخص متصل شود. هیچ شماره صفحه، ویرایش کتاب یا تصویر علمی بدون بررسی و ثبت منبع معتبر در برنامه قرار نمی‌گیرد.
        </p>
      </section>

      {/* Offline PWA Behavior */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 space-y-3">
        <div className="flex items-center gap-2.5">
          <WifiOff className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            کارکرد آفلاین و نصب برنامه (PWA)
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          پس از بارگذاری اولیه برنامه و ذخیره فایل‌های اصلی در حافظه مرورگر (Service Worker)، می‌توانید بدون اتصال به اینترنت نیز به پوسته برنامه و محتواهای کش‌شده دسترسی داشته باشید. توجه داشته باشید که پیش از نخستین بارگذاری یا کش شدن منابع، امکان دسترسی آفلاین وجود ندارد.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          to="/modules"
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-sm font-medium hover:bg-[#17345E] dark:hover:bg-teal-500 inline-flex items-center"
        >
          مشاهده فهرست فانتوم‌ها
        </Link>
        <Link
          to="/library?tab=audit"
          className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center"
        >
          گزارش ممیزی محتوا و {toPersianDigits(REFERENCES.length)} منبع علمی
        </Link>
        <Link
          to="/settings"
          className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center"
        >
          تنظیمات و پشتیبان‌گیری
        </Link>
      </div>
    </div>
  );
};
