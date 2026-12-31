"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft, BookOpen, Check, ChevronDown, GraduationCap, Languages,
  Menu, Search, ShoppingCart, Sparkles, Star, Users, UserRound, X
} from "lucide-react";

const languages = [
  { value: "english", label: "انگلیسی", flag: "🇬🇧", hint: "از پایه تا پیشرفته" },
  { value: "german", label: "آلمانی", flag: "🇩🇪", hint: "برای زندگی و تحصیل" },
  { value: "spanish", label: "اسپانیایی", flag: "🇪🇸", hint: "با ریتم و مکالمه" },
  { value: "japanese", label: "ژاپنی", flag: "🇯🇵", hint: "قدم‌به‌قدم تا تسلط" },
];

const courseTypes = ["همه کلاس‌ها", "خصوصی", "گروهی", "آنلاین"];
const levels = ["همه سطوح", "مبتدی", "متوسط", "پیشرفته"];
const ages = ["همه سنین", "کودکان", "نوجوانان", "بزرگسالان"];

const basePath = process.env.NODE_ENV === "production" ? "/pandalingo-ir" : "";

const courses = [
  { title: "انگلیسی مکالمه", level: "مبتدی تا متوسط", meta: "۱۲ جلسه · آنلاین", icon: "🇬🇧", tone: "bg-[#e9f3ff]", tag: "محبوب" },
  { title: "آلمانی برای شروع", level: "از صفر تا A2", meta: "۱۶ جلسه · گروهی", icon: "🇩🇪", tone: "bg-[#fff2e6]", tag: "مسیر یادگیری" },
  { title: "اسپانیایی روزمره", level: "مبتدی", meta: "۱۰ جلسه · آنلاین", icon: "🇪🇸", tone: "bg-[#fff0ee]", tag: "جدید" },
];

function Brand() {
  return (
    <a href="#home" className="flex shrink-0 items-center" aria-label="پاندا لینگو">
      <img src={`${basePath}/images/logo-header.png`} alt="Pandalingo" className="h-auto w-[150px] object-contain sm:w-[180px]" width={180} height={52} />
    </a>
  );
}

function HeroLetter({ letter, className }: { letter: string; className: string }) {
  const clipId = `hero-letter-clip-${letter.toLowerCase()}`;
  const orbId = `hero-letter-orb-${letter.toLowerCase()}`;
  const shineId = `hero-letter-shine-${letter.toLowerCase()}`;
  return (
    <svg className={`hero-letter ${className}`} viewBox="0 0 150 170" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <text x="75" y="137" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="148" fontWeight="900">{letter}</text>
        </clipPath>
        <radialGradient id={orbId} cx="28%" cy="35%" r="78%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".28" stopColor="#f1fff8" />
          <stop offset=".58" stopColor="#a9e8cf" />
          <stop offset=".82" stopColor="#42b98b" />
          <stop offset="1" stopColor="#087b59" />
        </radialGradient>
        <linearGradient id={shineId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".48" stopColor="#ffffff" stopOpacity=".15" />
          <stop offset="1" stopColor="#087b59" stopOpacity=".4" />
        </linearGradient>
      </defs>
      <text x="75" y="137" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="148" fontWeight="900" fill="#fff">{letter}</text>
      <g clipPath={`url(#${clipId})`}>
        <g className="hero-fluid-orb">
          <ellipse cx="0" cy="0" rx="48" ry="31" fill={`url(#${orbId})`} />
          <ellipse cx="-8" cy="-1" rx="36" ry="27" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="5" />
          <ellipse cx="-14" cy="-2" rx="25" ry="21" fill="none" stroke="#d8f7e9" strokeOpacity=".8" strokeWidth="3" />
          <path d="M-34 -13 C-17 -34 13 -34 33 -13" fill="none" stroke={`url(#${shineId})`} strokeWidth="7" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState("english");
  const [courseType, setCourseType] = useState("همه کلاس‌ها");
  const [age, setAge] = useState("همه سنین");
  const [level, setLevel] = useState("همه سطوح");
  const [searchDone, setSearchDone] = useState(false);
  const selectedLanguage = useMemo(() => languages.find((item) => item.value === language), [language]);

  const navItems = [
    ["مدرسان", "#teachers"],
    ["دوره‌های آموزشی", "#courses"],
    ["کلاس‌ها", "#classes"],
    ["تعیین سطح", "#level"],
    ["وبلاگ", "#blog"],
    ["درباره ما", "#about"],
  ];

  return (
    <main id="home" className="mx-auto w-full max-w-[1600px] p-3 sm:p-4">
      <section className="hero-shell text-white">
        <HeroLetter letter="K" className="hero-letter-k" />
        <HeroLetter letter="C" className="hero-letter-c" />
        <HeroLetter letter="J" className="hero-letter-j" />
        <HeroLetter letter="P" className="hero-letter-p" />
        <img src={`${basePath}/images/hero-background.png`} alt="" aria-hidden="true" className="hero-art" />
        <header dir="rtl" className="relative z-20 mx-auto flex max-w-[1450px] flex-row items-center justify-between gap-4 px-5 py-7 sm:px-10 lg:px-14">
          <div className="flex shrink-0 items-center gap-3">
            <Brand />
            <button className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 lg:hidden" onClick={() => setMobileOpen((v) => !v)} aria-label="باز کردن منو">
              {mobileOpen ? <X/> : <Menu/>}
            </button>
          </div>
          <nav className="hidden items-center justify-center gap-7 lg:flex">
            {navItems.map(([label, href]) => <a key={label} href={href} className="text-sm font-semibold text-white/90 transition hover:text-white hover:-translate-y-0.5">{label}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-5">
            <a href="#cart" className="grid h-11 w-10 place-items-center text-white transition hover:scale-110" aria-label="سبد خرید"><ShoppingCart size={21}/></a>
            <a href="#account" className="grid h-11 w-16 place-items-center rounded-2xl bg-white text-[#246e54] transition hover:-translate-y-0.5" aria-label="ورود به حساب"><UserRound size={21}/></a>
          </div>
          {mobileOpen && <nav className="absolute left-4 right-4 top-20 z-30 grid gap-1 rounded-2xl bg-white p-3 text-[#1b4c3b] shadow-xl lg:hidden">{navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMobileOpen(false)} className="rounded-xl px-4 py-3 text-sm hover:bg-emerald-50">{label}</a>)}</nav>}
        </header>

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-16 text-center sm:pt-24 lg:pt-24">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold backdrop-blur-md"><Sparkles size={15}/> یادگیری، این‌بار شبیه یک ماجراجویی</span>
          <h1 className="max-w-3xl text-3xl leading-[1.65] font-black sm:text-4xl lg:text-[46px]">
            زبان جدید یاد بگیر
            <br className="hidden sm:block"/>
            دنیای جدید کشف کن!
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-white/90 sm:text-base">
            با بهترین مدرس‌ها، کلاس‌های تعاملی و دوره‌های جذاب،
            یادگیری زبان رو به یک ماجراجویی شیرین تبدیل کن.
          </p>
        </div>

        <div className="relative z-10 mx-auto mt-9 w-[calc(100%-32px)] max-w-[910px] rounded-[26px] bg-white p-5 text-[#25352e] glass-card sm:mt-10 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-3">
            <h2 className="text-base font-extrabold sm:text-lg">جست‌وجو در میان دوره‌ها</h2>
            <span className="hidden items-center gap-1.5 text-xs font-semibold text-[#36a77f] sm:flex"><Search size={15}/> مسیر مناسب خودت رو پیدا کن</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="relative">
              <span className="sr-only">نوع کلاس</span>
              <select className="select-field" value={courseType} onChange={(e) => setCourseType(e.target.value)}>{courseTypes.map((v) => <option key={v}>{v}</option>)}</select>
              <ChevronDown className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#438366]" size={17}/>
            </label>
            <label className="relative">
              <span className="sr-only">سن</span>
              <select className="select-field" value={age} onChange={(e) => setAge(e.target.value)}>{ages.map((v) => <option key={v}>{v}</option>)}</select>
              <ChevronDown className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#438366]" size={17}/>
            </label>
            <label className="relative">
              <span className="sr-only">زبان</span>
              <select className="select-field" value={language} onChange={(e) => setLanguage(e.target.value)}>{languages.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}</select>
              <ChevronDown className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#438366]" size={17}/>
            </label>
            <label className="relative">
              <span className="sr-only">سطح</span>
              <select className="select-field" value={level} onChange={(e) => setLevel(e.target.value)}>{levels.map((v) => <option key={v}>{v}</option>)}</select>
              <ChevronDown className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#438366]" size={17}/>
            </label>
          </div>
          <div className="mt-5 flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
            <button onClick={() => setSearchDone(true)} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#0d5945] to-[#268866] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:shadow-xl">
              <Search size={18}/> جست‌وجو و مشاهده
            </button>
            <div className="flex flex-wrap items-center gap-2">
              {languages.map((item) => <button key={item.value} onClick={() => { setLanguage(item.value); setSearchDone(false); }} className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${language === item.value ? "border border-[#b5d0a6] bg-[#eff5e9] text-[#203c2e]" : "text-[#777e79] hover:bg-gray-50"}`}>{item.label}</button>)}
            </div>
          </div>
          {searchDone && <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">جست‌وجوی شما آماده است: {selectedLanguage?.label}، {courseType}، {age}، {level}. به بخش دوره‌ها بروید و مسیر پیشنهادی را ببینید.</p>}
        </div>

        <div className="relative z-10 mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 pb-14 text-sm text-white/90">
          <span className="flex items-center gap-2"><Users size={17}/> همراه هزاران زبان‌آموز</span>
          <span className="flex items-center gap-2"><GraduationCap size={18}/> مدرس‌های حرفه‌ای</span>
          <span className="flex items-center gap-2"><Star size={16} fill="currentColor"/> مسیر یادگیری شخصی</span>
        </div>
        <svg className="hero-bottom-wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 48 C120 92 210 15 340 42 C465 68 515 103 660 70 C790 40 850 18 980 48 C1110 78 1200 94 1320 55 C1370 40 1405 38 1440 50 L1440 110 L0 110 Z" fill="#fbfcfa" />
        </svg>
      </section>

      <section id="languages" className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-20">
        <span className="text-sm font-bold text-[#29936d]">دنیای زبان‌ها منتظرته</span>
        <h2 className="mt-3 text-3xl font-black sm:text-4xl">زبان‌های قابل آموزش</h2>
        <p className="mt-3 text-sm leading-7 text-[#858e88]">زبان موردعلاقه‌ات رو انتخاب کن و قدم اول رو بردار</p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {languages.map((item) => <button key={item.value} onClick={() => { setLanguage(item.value); document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }); }} className="group rounded-3xl border border-[#edf0ec] bg-white p-6 text-right transition hover:-translate-y-1 hover:border-[#b9dfca] hover:shadow-xl">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#f0f7f1] text-3xl">{item.flag}</span>
            <h3 className="mt-5 text-lg font-extrabold">{item.label}</h3>
            <p className="mt-1 text-sm text-[#8a938d]">{item.hint}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#278965]">مشاهده مسیر <ArrowLeft size={16} className="transition group-hover:-translate-x-1"/></span>
          </button>)}
        </div>
      </section>

      <section id="courses" className="mx-auto max-w-6xl px-4 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><span className="text-sm font-bold text-[#29936d]">شروع یک مسیر تازه</span><h2 className="mt-2 text-3xl font-black">دوره‌های پیشنهادی</h2></div>
          <a href="#classes" className="inline-flex items-center gap-2 text-sm font-bold text-[#278965]">همه دوره‌ها <ArrowLeft size={16}/></a>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {courses.map((course) => <article key={course.title} className="overflow-hidden rounded-3xl border border-[#edf0ec] bg-white transition hover:-translate-y-1 hover:shadow-xl">
            <div className={`relative grid h-44 place-items-center ${course.tone}`}><span className="text-7xl">{course.icon}</span><span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#31775a]">{course.tag}</span></div>
            <div className="p-6"><p className="text-xs font-semibold text-[#2c986f]">{course.level}</p><h3 className="mt-2 text-xl font-extrabold">{course.title}</h3><p className="mt-2 text-sm text-[#858e88]">{course.meta}</p><div className="mt-6 flex items-center justify-between border-t border-[#eef1ed] pt-4"><span className="text-sm font-bold text-[#647169]">مشاهده جزئیات</span><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eaf5ee] text-[#21815f]"><ArrowLeft size={17}/></span></div></div>
          </article>)}
        </div>
      </section>

      <section id="teachers" className="mx-4 mb-16 rounded-[32px] bg-[#eaf5ed] px-6 py-14 text-center sm:mx-10 sm:px-10">
        <div className="mx-auto max-w-2xl"><span className="text-4xl">🌱</span><h2 className="mt-4 text-3xl font-black">با یک مدرس خوب، سریع‌تر رشد کن</h2><p className="mt-3 text-sm leading-8 text-[#68766e]">یادگیری زبان با راهنمایی یک همراه حرفه‌ای، ساده‌تر و لذت‌بخش‌تر می‌شه.</p><a href="#about" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#17664d] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0e503d]">آشنایی با پاندا لینگو <ArrowLeft size={16}/></a></div>
      </section>

      <footer id="about" className="flex flex-col items-center justify-between gap-5 border-t border-[#e9eeea] px-5 py-8 text-center sm:flex-row sm:text-right">
        <div><span className="text-lg font-black text-[#23825f]">🐼 pandalingo</span><p className="mt-1 text-xs text-[#89938d]">یادگیری زبان، شروع ماجراجویی‌های تازه</p></div>
        <div className="flex flex-wrap justify-center gap-5 text-sm text-[#69766f]"><a href="#courses">دوره‌ها</a><a href="#teachers">مدرسان</a><a href="#languages">زبان‌ها</a><a href="#about">درباره ما</a></div>
        <p className="text-xs text-[#9aa39d]">© {new Date().getFullYear()} Pandalingo</p>
      </footer>
    </main>
  );
}
