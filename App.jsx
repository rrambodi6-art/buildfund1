import React, { useState, useEffect, useMemo } from "react";
import {
  Building2, Landmark, Users, TrendingUp, Wallet, ShieldCheck, FileText,
  Image as ImageIcon, MapPin, ChevronLeft, ChevronRight, Sun, Moon, Search,
  Bell, Menu, X, CheckCircle2, Clock, AlertTriangle, Download, MessageSquare,
  Package, Hammer, Sparkles, ArrowUpRight, ArrowDownRight, Percent, Camera,
  ClipboardList, BarChart3, Coins, FileSignature, Star, Filter, Calculator,
  Repeat, Video, Layers, ShieldAlert, UserCog, Boxes
} from "lucide-react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

/* ============================= THEME TOKENS ============================= */
const palette = {
  dark: {
    bg: "#0B1220", bgElev: "#121B2E", bgCard: "#16213A", border: "#243350",
    ink: "#E9E7DF", inkMuted: "#8E96AC", gold: "#C8A768", goldSoft: "#3A3320",
    green: "#4FA37A", greenSoft: "#123326", red: "#C1666B", redSoft: "#331A1C",
    blue: "#5B8DEF",
  },
  light: {
    bg: "#F6F3EC", bgElev: "#FFFFFF", bgCard: "#FFFFFF", border: "#E4DFD1",
    ink: "#1B1F2A", inkMuted: "#6B7280", gold: "#B08A3E", goldSoft: "#F1E6C9",
    green: "#2F8F63", greenSoft: "#E1F3E9", red: "#B4494F", redSoft: "#F8E4E4",
    blue: "#3B6FD6",
  },
};

const fmt = (n) => new Intl.NumberFormat("en-US").format(Math.round(n));
const toman = (n) => `${fmt(n)} تومان`;
const rialsShort = (n) => {
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)} میلیارد تومان`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(0)} میلیون تومان`;
  return toman(n);
};

/* ============================= MOCK DATA ============================= */
const PHASES = ["فونداسیون", "اسکلت", "دیوارچینی", "تأسیسات", "نما", "نازک‌کاری", "تحویل"];

const PROJECTS = [
  {
    id: 1, title: "برج مسکونی النور", city: "تهران، سعادت‌آباد", category: "مسکونی",
    budget: 42_000_000_000, raised: 31_500_000_000, progress: 62, irr: 24, roi: 38,
    risk: "کم", riskScore: 18, builder: "شرکت آبادگران پارس", builderRating: 4.8,
    landowner: "مهدی رضایی", currentPhase: 3, seed: "elnoor", duration: "18 ماه",
    investors: 214, area: "4,200 متر",
  },
  {
    id: 2, title: "مجتمع تجاری پارسیان", city: "اصفهان، چهارباغ", category: "تجاری",
    budget: 68_000_000_000, raised: 52_000_000_000, progress: 78, irr: 27, roi: 41,
    risk: "متوسط", riskScore: 34, builder: "گروه ساختمانی سپهر", builderRating: 4.6,
    landowner: "شرکت پارسیان توسعه", currentPhase: 5, seed: "parsian", duration: "24 ماه",
    investors: 341, area: "6,800 متر",
  },
  {
    id: 3, title: "مسکونی باغ‌ویلا شمیران", city: "تهران، لواسان", category: "ویلایی",
    budget: 24_000_000_000, raised: 9_800_000_000, progress: 21, irr: 22, roi: 33,
    risk: "کم", riskScore: 15, builder: "آژند سازه", builderRating: 4.9,
    landowner: "فرزانه احمدی", currentPhase: 1, seed: "shemiran", duration: "14 ماه",
    investors: 88, area: "2,100 متر",
  },
  {
    id: 4, title: "برج اداری کیان", city: "شیراز، معالی‌آباد", category: "اداری",
    budget: 55_000_000_000, raised: 55_000_000_000, progress: 100, irr: 31, roi: 47,
    risk: "کم", riskScore: 12, builder: "توسعه بنای کیان", builderRating: 4.7,
    landowner: "شرکت کیان زمین", currentPhase: 7, seed: "kian", duration: "20 ماه",
    investors: 402, area: "5,300 متر",
  },
  {
    id: 5, title: "مجتمع مسکونی آفتاب", city: "مشهد، احمدآباد", category: "مسکونی",
    budget: 33_000_000_000, raised: 14_000_000_000, progress: 34, irr: 21, roi: 30,
    risk: "متوسط", riskScore: 41, builder: "بنا گستر رضوی", builderRating: 4.3,
    landowner: "حمید نوروزی", currentPhase: 2, seed: "aftab", duration: "16 ماه",
    investors: 130, area: "3,600 متر",
  },
  {
    id: 6, title: "پلاز خرده‌فروشی نگین", city: "کرج، گوهردشت", category: "تجاری",
    budget: 19_500_000_000, raised: 6_000_000_000, progress: 12, irr: 19, roi: 27,
    risk: "بالا", riskScore: 58, builder: "سازه‌گران البرز", builderRating: 4.1,
    landowner: "شرکت نگین البرز", currentPhase: 1, seed: "negin", duration: "12 ماه",
    investors: 47, area: "2,900 متر",
  },
];

const growthData = [
  { m: "فروردین", v: 100 }, { m: "اردیبهشت", v: 108 }, { m: "خرداد", v: 121 },
  { m: "تیر", v: 134 }, { m: "مرداد", v: 149 }, { m: "شهریور", v: 163 },
  { m: "مهر", v: 178 }, { m: "آبان", v: 191 }, { m: "آذر", v: 205 },
];

const paymentHistory = [
  { id: 1, date: "1404/09/12", project: "برج مسکونی النور", type: "سود دوره‌ای", amount: 84_000_000, status: "واریز شد" },
  { id: 2, date: "1404/08/10", project: "مجتمع تجاری پارسیان", type: "سود دوره‌ای", amount: 132_000_000, status: "واریز شد" },
  { id: 3, date: "1404/07/09", project: "برج اداری کیان", type: "تسویه نهایی", amount: 610_000_000, status: "واریز شد" },
  { id: 4, date: "1404/06/11", project: "مسکونی باغ‌ویلا شمیران", type: "سود دوره‌ای", amount: 41_000_000, status: "در انتظار" },
];

const materialsCatalog = [
  { name: "میلگرد", supplier: "فولاد مبارکه", price: 32_500_000, unit: "تن", qty: 84, date: "1404/07/02", status: "تحویل شد" },
  { name: "سیمان تیپ ۲", supplier: "سیمان تهران", price: 2_100_000, unit: "تن", qty: 220, date: "1404/07/14", status: "تحویل شد" },
  { name: "بتن آماده", supplier: "بتن پارس", price: 1_450_000, unit: "متر مکعب", qty: 340, date: "1404/08/01", status: "در حال ارسال" },
  { name: "آجر نسوز", supplier: "آجر یزد", price: 3_200_000, unit: "هزار عدد", qty: 60, date: "1404/08/09", status: "تحویل شد" },
  { name: "کاشی و سرامیک", supplier: "سرام کاشان", price: 850_000, unit: "متر مربع", qty: 1200, date: "—", status: "ثبت سفارش" },
  { name: "آسانسور", supplier: "آسانبر ایران", price: 1_800_000_000, unit: "دستگاه", qty: 2, date: "1404/09/01", status: "در انتظار تأیید" },
];

const insurances = [
  { type: "بیمه مسئولیت مدنی", number: "IR-4471-RS", company: "بیمه ایران", date: "1404/03/01", status: "فعال" },
  { type: "بیمه تمام خطر پیمانکاران (CAR)", number: "IR-8820-CAR", company: "بیمه البرز", date: "1404/03/01", status: "فعال" },
  { type: "بیمه حوادث کارگاه", number: "IR-1153-AC", company: "بیمه دانا", date: "1404/03/01", status: "فعال" },
  { type: "بیمه کیفیت ساختمان", number: "IR-6690-QB", company: "بیمه پاسارگاد", date: "—", status: "در حال صدور" },
];

const phaseDetail = (p) => PHASES.map((name, i) => ({
  name,
  done: i < p.currentPhase - 1,
  active: i === p.currentPhase - 1,
  budget: Math.round(p.budget / PHASES.length),
  spent: i < p.currentPhase - 1 ? Math.round(p.budget / PHASES.length * 0.97) : i === p.currentPhase - 1 ? Math.round(p.budget / PHASES.length * 0.5) : 0,
}));

/* ============================= SMALL UI PRIMITIVES ============================= */
function Card({ c, children, style, className = "" }) {
  return (
    <div
      className={`rounded-2xl p-5 ${className}`}
      style={{ background: c.bgCard, border: `1px solid ${c.border}`, ...style }}
    >
      {children}
    </div>
  );
}

function Badge({ c, tone = "neutral", children }) {
  const map = {
    green: { bg: c.greenSoft, fg: c.green },
    red: { bg: c.redSoft, fg: c.red },
    gold: { bg: c.goldSoft, fg: c.gold },
    neutral: { bg: c.bgElev, fg: c.inkMuted },
  };
  const s = map[tone];
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium"
      style={{ background: s.bg, color: s.fg }}
    >
      {children}
    </span>
  );
}

function Button({ c, variant = "primary", className = "", children, ...props }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95";
  const styles = {
    primary: { background: c.gold, color: c.bg },
    outline: { background: "transparent", color: c.ink, border: `1px solid ${c.border}` },
    ghost: { background: c.bgElev, color: c.ink },
    green: { background: c.green, color: "#fff" },
  };
  return (
    <button className={`${base} ${className}`} style={styles[variant]} {...props}>
      {children}
    </button>
  );
}

/* Signature element: vertical building riser that lights up floor by floor */
function BuildingRiser({ c, currentPhase, total = PHASES.length, height = 140 }) {
  const floors = Array.from({ length: total });
  return (
    <div className="flex flex-col-reverse gap-1" style={{ height }}>
      {floors.map((_, i) => {
        const lit = i < currentPhase;
        const active = i === currentPhase - 1;
        return (
          <div
            key={i}
            className="rounded-sm"
            style={{
              height: `${100 / total}%`,
              background: lit ? (active ? c.gold : c.green) : c.bgElev,
              border: `1px solid ${lit ? "transparent" : c.border}`,
              opacity: lit ? 1 : 0.5,
              transition: "all 0.4s ease",
            }}
          />
        );
      })}
    </div>
  );
}

function StatCard({ c, icon: Icon, label, value, delta, deltaUp = true }) {
  return (
    <Card c={c}>
      <div className="flex items-center justify-between mb-3">
        <div className="rounded-xl p-2" style={{ background: c.goldSoft }}>
          <Icon size={18} color={c.gold} />
        </div>
        {delta && (
          <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: deltaUp ? c.green : c.red }}>
            {deltaUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {delta}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold" style={{ color: c.ink, fontFamily: "'JetBrains Mono', monospace" }}>{value}</div>
      <div className="text-xs mt-1" style={{ color: c.inkMuted }}>{label}</div>
    </Card>
  );
}

function SectionTitle({ c, eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        {eyebrow && <div className="text-xs font-semibold mb-1 tracking-wide" style={{ color: c.gold }}>{eyebrow}</div>}
        <h2 className="text-xl font-bold" style={{ color: c.ink }}>{title}</h2>
      </div>
      {action}
    </div>
  );
}

function Tabs({ c, tabs, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6 p-1 rounded-xl w-fit" style={{ background: c.bgElev, border: `1px solid ${c.border}` }}>
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all"
          style={{
            background: active === t.key ? c.gold : "transparent",
            color: active === t.key ? c.bg : c.inkMuted,
          }}
        >
          {t.icon && <t.icon size={15} />}
          {t.label}
        </button>
      ))}
    </div>
  );
}

function ProgressBar({ c, value, color }) {
  return (
    <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: c.bgElev }}>
      <div className="h-full rounded-full" style={{ width: `${value}%`, background: color || c.gold, transition: "width .6s ease" }} />
    </div>
  );
}

/* ============================= PROJECT CARD ============================= */
function ProjectCard({ c, p, onOpen }) {
  return (
    <Card c={c} className="cursor-pointer hover:-translate-y-1 transition-transform duration-300" style={{}}>
      <div onClick={() => onOpen(p.id)}>
        <div className="flex gap-4">
          <img
            src={`https://picsum.photos/seed/${p.seed}/160/160`}
            alt={p.title}
            className="rounded-xl object-cover"
            style={{ width: 72, height: 72 }}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold truncate" style={{ color: c.ink }}>{p.title}</h3>
              <Badge c={c} tone={p.risk === "کم" ? "green" : p.risk === "متوسط" ? "gold" : "red"}>ریسک {p.risk}</Badge>
            </div>
            <div className="flex items-center gap-1 text-xs mt-1" style={{ color: c.inkMuted }}>
              <MapPin size={12} /> {p.city}
            </div>
            <div className="flex gap-4 mt-2 text-xs" style={{ color: c.inkMuted }}>
              <span>IRR <b style={{ color: c.green }}>{p.irr}%</b></span>
              <span>ROI <b style={{ color: c.green }}>{p.roi}%</b></span>
              <span>{p.investors} سرمایه‌گذار</span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between text-xs mb-1" style={{ color: c.inkMuted }}>
              <span>پیشرفت ساخت</span>
              <span style={{ color: c.ink }}>{p.progress}%</span>
            </div>
            <ProgressBar c={c} value={p.progress} color={c.green} />
            <div className="flex justify-between text-xs mt-1" style={{ color: c.inkMuted }}>
              <span>{rialsShort(p.raised)} جذب‌شده</span>
              <span>از {rialsShort(p.budget)}</span>
            </div>
          </div>
          <BuildingRiser c={c} currentPhase={p.currentPhase} height={56} />
        </div>
      </div>
    </Card>
  );
}

/* ============================= HOME PAGE ============================= */
function StatCounter({ c, icon: Icon, value, label }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf, start;
    const dur = 1200;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <div className="text-center">
      <Icon size={20} color={c.gold} className="mx-auto mb-2" />
      <div className="text-2xl font-bold" style={{ color: c.ink, fontFamily: "'JetBrains Mono', monospace" }}>{fmt(n)}</div>
      <div className="text-xs mt-1" style={{ color: c.inkMuted }}>{label}</div>
    </div>
  );
}

function Home({ c, go, openProject }) {
  return (
    <div>
      {/* HERO */}
      <div className="relative overflow-hidden rounded-3xl p-8 md:p-14 mb-10" style={{ background: `linear-gradient(135deg, ${c.bgElev}, ${c.bgCard})`, border: `1px solid ${c.border}` }}>
        <div className="absolute -left-10 -top-10 opacity-20" style={{ transform: "rotate(12deg)" }}>
          <BuildingRiser c={c} currentPhase={5} height={260} />
        </div>
        <div className="relative max-w-2xl">
          <Badge c={c} tone="gold"><Sparkles size={12}/> اولین مارکت‌پلیس تأمین مالی ساخت‌وساز ایران</Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-5 leading-tight" style={{ color: c.ink }}>
            سرمایه‌های خرد،<br />سازنده آینده شهر
          </h1>
          <p className="mt-4 text-base md:text-lg" style={{ color: c.inkMuted }}>
            اولین مارکت‌پلیس هوشمند سرمایه‌گذاری و تأمین مالی ساخت‌وساز؛ زمین، سازه و سرمایه را در یک بستر شفاف کنار هم می‌گذاریم.
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Button c={c} variant="primary" onClick={() => go("investor")}><TrendingUp size={16}/> شروع سرمایه‌گذاری</Button>
            <Button c={c} variant="outline" onClick={() => go("builder")}><Hammer size={16}/> ثبت پروژه</Button>
            <Button c={c} variant="outline" onClick={() => go("landowner")}><Landmark size={16}/> ثبت زمین</Button>
            <Button c={c} variant="ghost" onClick={() => go("projects")}><Building2 size={16}/> مشاهده پروژه‌ها</Button>
          </div>
        </div>
        <div className="relative grid grid-cols-2 md:grid-cols-5 gap-6 mt-12 pt-8" style={{ borderTop: `1px solid ${c.border}` }}>
          <StatCounter c={c} icon={Building2} value={128} label="پروژه فعال" />
          <StatCounter c={c} icon={Coins} value={840} label="میلیارد تومان جذب‌شده" />
          <StatCounter c={c} icon={Layers} value={214000} label="متر مربع در حال ساخت" />
          <StatCounter c={c} icon={Users} value={5230} label="سرمایه‌گذار" />
          <StatCounter c={c} icon={Percent} value={27} label="میانگین بازده سالانه" />
        </div>
      </div>

      {/* HOW IT WORKS */}
      <SectionTitle c={c} eyebrow="جریان کار" title="چطور کار می‌کند" />
      <div className="grid md:grid-cols-3 gap-5 mb-12">
        {[
          { icon: Landmark, title: "مالک زمین", text: "زمین خود را ثبت می‌کند و بدون نیاز به سرمایه ساخت، سهم‌دار پروژه می‌شود." },
          { icon: Hammer, title: "سازنده", text: "طرح فنی و برنامه اجرا را ارائه می‌دهد؛ منابع بر اساس پیشرفت واقعی آزاد می‌شود." },
          { icon: TrendingUp, title: "سرمایه‌گذار", text: "با هر مبلغ، مالک درصدی از پروژه می‌شود و از رشد ارزش آن سود می‌برد." },
        ].map((s, i) => (
          <Card c={c} key={i}>
            <div className="rounded-xl p-3 w-fit mb-4" style={{ background: c.goldSoft }}><s.icon size={22} color={c.gold} /></div>
            <h3 className="font-bold mb-2" style={{ color: c.ink }}>{s.title}</h3>
            <p className="text-sm" style={{ color: c.inkMuted }}>{s.text}</p>
          </Card>
        ))}
      </div>

      {/* FEATURED PROJECTS */}
      <SectionTitle c={c} eyebrow="فرصت‌های سرمایه‌گذاری" title="پروژه‌های برجسته" action={<Button c={c} variant="ghost" onClick={() => go("projects")}>مشاهده همه <ChevronLeft size={14}/></Button>} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.slice(0, 6).map((p) => <ProjectCard key={p.id} c={c} p={p} onOpen={openProject} />)}
      </div>
    </div>
  );
}

/* ============================= PROJECTS LISTING ============================= */
function Projects({ c, openProject }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("همه");
  const cats = ["همه", "مسکونی", "تجاری", "اداری", "ویلایی"];
  const filtered = PROJECTS.filter(
    (p) => (cat === "همه" || p.category === cat) && (p.title.includes(q) || p.city.includes(q))
  );
  return (
    <div>
      <SectionTitle c={c} eyebrow="مارکت‌پلیس" title="همه پروژه‌ها" />
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-2 rounded-xl px-3 py-2 flex-1 min-w-[220px]" style={{ background: c.bgCard, border: `1px solid ${c.border}` }}>
          <Search size={16} color={c.inkMuted} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجوی پروژه یا شهر..."
            className="bg-transparent outline-none flex-1 text-sm"
            style={{ color: c.ink }}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {cats.map((cc) => (
            <button
              key={cc}
              onClick={() => setCat(cc)}
              className="rounded-xl px-3 py-2 text-xs font-medium"
              style={{ background: cat === cc ? c.gold : c.bgCard, color: cat === cc ? c.bg : c.inkMuted, border: `1px solid ${c.border}` }}
            >
              {cc}
            </button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((p) => <ProjectCard key={p.id} c={c} p={p} onOpen={openProject} />)}
        {filtered.length === 0 && <p style={{ color: c.inkMuted }}>پروژه‌ای با این مشخصات پیدا نشد.</p>}
      </div>
    </div>
  );
}

/* ============================= PROJECT DETAIL ============================= */
function ProjectDetail({ c, id, back }) {
  const p = PROJECTS.find((x) => x.id === id) || PROJECTS[0];
  const [tab, setTab] = useState("overview");
  const phases = phaseDetail(p);
  const tabs = [
    { key: "overview", label: "نمای کلی", icon: Building2 },
    { key: "timeline", label: "آزادسازی سرمایه", icon: Layers },
    { key: "materials", label: "مصالح", icon: Package },
    { key: "insurance", label: "بیمه", icon: ShieldCheck },
    { key: "docs", label: "مدارک و گزارش", icon: FileText },
    { key: "ai", label: "تحلیل هوش مصنوعی", icon: Sparkles },
  ];

  return (
    <div>
      <button onClick={back} className="flex items-center gap-1 text-sm mb-4" style={{ color: c.inkMuted }}>
        <ChevronRight size={16} /> بازگشت به پروژه‌ها
      </button>

      <Card c={c} className="mb-6">
        <div className="flex flex-col md:flex-row gap-6">
          <img src={`https://picsum.photos/seed/${p.seed}/400/280`} alt={p.title} className="rounded-2xl object-cover w-full md:w-64 h-44" />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge c={c} tone="gold">{p.category}</Badge>
              <Badge c={c} tone={p.risk === "کم" ? "green" : p.risk === "متوسط" ? "gold" : "red"}>ریسک {p.risk}</Badge>
              <span className="flex items-center gap-1 text-xs" style={{ color: c.inkMuted }}><MapPin size={12} />{p.city}</span>
            </div>
            <h1 className="text-2xl font-bold mb-3" style={{ color: c.ink }}>{p.title}</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {[
                { l: "بودجه کل", v: rialsShort(p.budget) },
                { l: "سرمایه جذب‌شده", v: rialsShort(p.raised) },
                { l: "IRR", v: `${p.irr}%` },
                { l: "ROI", v: `${p.roi}%` },
              ].map((x, i) => (
                <div key={i}>
                  <div className="text-xs" style={{ color: c.inkMuted }}>{x.l}</div>
                  <div className="font-bold" style={{ color: c.ink, fontFamily: "'JetBrains Mono', monospace" }}>{x.v}</div>
                </div>
              ))}
            </div>
            <ProgressBar c={c} value={p.progress} color={c.green} />
            <div className="flex justify-between text-xs mt-1 mb-4" style={{ color: c.inkMuted }}>
              <span>پیشرفت فیزیکی: {p.progress}%</span>
              <span>مدت اجرا: {p.duration}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button c={c} variant="primary"><Wallet size={16}/> سرمایه‌گذاری در این پروژه</Button>
              <Button c={c} variant="outline"><Calculator size={16}/> محاسبه بازده</Button>
              <Button c={c} variant="ghost"><Repeat size={16}/> بازار ثانویه سهم</Button>
            </div>
          </div>
          <div className="hidden md:flex flex-col items-center justify-center gap-2">
            <BuildingRiser c={c} currentPhase={p.currentPhase} height={160} />
            <span className="text-xs" style={{ color: c.inkMuted }}>فاز {p.currentPhase} از {PHASES.length}</span>
          </div>
        </div>
      </Card>

      <Tabs c={c} tabs={tabs} active={tab} onChange={setTab} />

      {tab === "overview" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card c={c}>
            <h3 className="font-bold mb-3" style={{ color: c.ink }}>سازنده پروژه</h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="rounded-full p-2" style={{ background: c.goldSoft }}><Hammer size={18} color={c.gold} /></div>
              <div>
                <div className="font-semibold" style={{ color: c.ink }}>{p.builder}</div>
                <div className="flex items-center gap-1 text-xs" style={{ color: c.inkMuted }}><Star size={12} fill={c.gold} color={c.gold} /> {p.builderRating} از ۵ ({p.investors} پروژه ارزیابی‌شده)</div>
              </div>
            </div>
            <p className="text-xs" style={{ color: c.inkMuted }}>سابقه اجرای بیش از ۱۲ پروژه مسکونی و تجاری با میانگین تأخیر کمتر از ۴٪ نسبت به زمان‌بندی اولیه.</p>
          </Card>
          <Card c={c}>
            <h3 className="font-bold mb-3" style={{ color: c.ink }}>مالک زمین و مشاور</h3>
            <div className="text-sm mb-2" style={{ color: c.ink }}>مالک: <b>{p.landowner}</b></div>
            <div className="text-sm mb-2" style={{ color: c.ink }}>مشاور پروژه: <b>مهندسین مشاور بنیان طرح</b></div>
            <div className="text-sm" style={{ color: c.ink }}>متراژ زمین: <b>{p.area}</b></div>
          </Card>
          <Card c={c}>
            <h3 className="font-bold mb-3" style={{ color: c.ink }}>موقعیت پروژه</h3>
            <div className="rounded-xl h-32 flex items-center justify-center" style={{ background: c.bgElev }}>
              <div className="text-center">
                <MapPin className="mx-auto mb-1" color={c.gold} />
                <span className="text-xs" style={{ color: c.inkMuted }}>{p.city} — نقشه تعاملی (نمونه)</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {tab === "timeline" && (
        <div className="space-y-4">
          {phases.map((ph, i) => (
            <Card c={c} key={i}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold" style={{ background: ph.done ? c.greenSoft : ph.active ? c.goldSoft : c.bgElev, color: ph.done ? c.green : ph.active ? c.gold : c.inkMuted }}>
                    {ph.done ? <CheckCircle2 size={16} /> : i + 1}
                  </div>
                  <div>
                    <div className="font-semibold" style={{ color: c.ink }}>{ph.name}</div>
                    <div className="text-xs" style={{ color: c.inkMuted }}>{ph.done ? "تکمیل و تأییدشده" : ph.active ? "در حال اجرا" : "در انتظار شروع"}</div>
                  </div>
                </div>
                <Badge c={c} tone={ph.done ? "green" : ph.active ? "gold" : "neutral"}>
                  {ph.done ? "پرداخت‌شده" : ph.active ? "در بررسی ناظر" : "قفل"}
                </Badge>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs" style={{ color: c.inkMuted }}>
                <div>بودجه فاز: <b style={{ color: c.ink }}>{rialsShort(ph.budget)}</b></div>
                <div>مصالح خریداری‌شده: <b style={{ color: c.ink }}>{rialsShort(ph.spent)}</b></div>
                <div>گزارش ناظر: <b style={{ color: ph.done || ph.active ? c.green : c.inkMuted }}>{ph.done ? "تأیید شد" : ph.active ? "در حال بررسی" : "—"}</b></div>
                <div>فاکتور: <b style={{ color: c.ink }}>{ph.done || ph.active ? "3 سند" : "—"}</b></div>
              </div>
              {(ph.done || ph.active) && <div className="mt-3"><ProgressBar c={c} value={ph.done ? 100 : 50} color={ph.done ? c.green : c.gold} /></div>}
            </Card>
          ))}
        </div>
      )}

      {tab === "materials" && (
        <Card c={c}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ color: c.inkMuted }} className="text-right">
                  <th className="pb-3 font-medium">کالا</th>
                  <th className="pb-3 font-medium">تأمین‌کننده</th>
                  <th className="pb-3 font-medium">قیمت واحد</th>
                  <th className="pb-3 font-medium">تعداد</th>
                  <th className="pb-3 font-medium">تاریخ خرید</th>
                  <th className="pb-3 font-medium">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {materialsCatalog.map((m, i) => (
                  <tr key={i} style={{ borderTop: `1px solid ${c.border}` }}>
                    <td className="py-3" style={{ color: c.ink }}>{m.name}</td>
                    <td className="py-3" style={{ color: c.inkMuted }}>{m.supplier}</td>
                    <td className="py-3" style={{ color: c.ink, fontFamily: "'JetBrains Mono', monospace" }}>{toman(m.price)}</td>
                    <td className="py-3" style={{ color: c.ink }}>{m.qty} {m.unit}</td>
                    <td className="py-3" style={{ color: c.inkMuted }}>{m.date}</td>
                    <td className="py-3">
                      <Badge c={c} tone={m.status === "تحویل شد" ? "green" : m.status === "در حال ارسال" ? "gold" : "neutral"}>{m.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "insurance" && (
        <div className="grid md:grid-cols-2 gap-5">
          {insurances.map((ins, i) => (
            <Card c={c} key={i}>
              <div className="flex items-start justify-between mb-3">
                <div className="rounded-xl p-2" style={{ background: c.greenSoft }}><ShieldCheck size={18} color={c.green} /></div>
                <Badge c={c} tone={ins.status === "فعال" ? "green" : "gold"}>{ins.status}</Badge>
              </div>
              <h3 className="font-bold mb-1" style={{ color: c.ink }}>{ins.type}</h3>
              <div className="text-xs space-y-1 mt-2" style={{ color: c.inkMuted }}>
                <div>شماره بیمه‌نامه: {ins.number}</div>
                <div>شرکت بیمه: {ins.company}</div>
                <div>تاریخ صدور: {ins.date}</div>
              </div>
              <Button c={c} variant="ghost" className="mt-4 w-full"><Download size={14} /> دانلود بیمه‌نامه</Button>
            </Card>
          ))}
        </div>
      )}

      {tab === "docs" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card c={c} className="md:col-span-2">
            <h3 className="font-bold mb-3" style={{ color: c.ink }}>گالری تصاویر و گزارش ماهانه</h3>
            <div className="grid grid-cols-3 gap-3">
              {["a","b","c","d","e","f"].map((s, i) => (
                <img key={i} src={`https://picsum.photos/seed/${p.seed}${s}/200/150`} className="rounded-lg object-cover w-full h-24" />
              ))}
            </div>
          </Card>
          <Card c={c}>
            <div className="flex items-center gap-2 mb-3"><Video size={18} color={c.gold} /><h3 className="font-bold" style={{ color: c.ink }}>وبکم آنلاین کارگاه</h3></div>
            <div className="rounded-xl h-32 flex items-center justify-center mb-3" style={{ background: c.bgElev }}>
              <span className="text-xs" style={{ color: c.inkMuted }}>پخش زنده (نمونه) — LIVE</span>
            </div>
            <h3 className="font-bold mb-2 mt-4" style={{ color: c.ink }}>مدارک قابل دانلود</h3>
            {["قرارداد مشارکت در ساخت", "مجوز ساخت شهرداری", "گزارش مهندس ناظر - مهر", "صورت‌وضعیت مالی فاز ۳"].map((d, i) => (
              <div key={i} className="flex items-center justify-between py-2 text-xs" style={{ borderTop: i ? `1px solid ${c.border}` : "none", color: c.ink }}>
                <span className="flex items-center gap-2"><FileText size={13} color={c.inkMuted} />{d}</span>
                <Download size={13} color={c.gold} className="cursor-pointer" />
              </div>
            ))}
          </Card>
        </div>
      )}

      {tab === "ai" && <AIInsights c={c} p={p} />}
    </div>
  );
}

function AIInsights({ c, p }) {
  const cards = [
    { icon: TrendingUp, title: "پیش‌بینی سود", value: `${p.roi + 3}%`, desc: "با فرض تداوم روند فروش منطقه، بازده نهایی پروژه بالاتر از میانگین بازار برآورد می‌شود." },
    { icon: Clock, title: "پیش‌بینی تأخیر", value: "۶٪ احتمال", desc: "احتمال تأخیر در فاز نازک‌کاری به دلیل زمان تحویل کاشی و سرامیک وجود دارد." },
    { icon: ShieldAlert, title: "تحلیل ریسک", value: p.risk, desc: "ریسک اصلی پروژه مربوط به نوسان قیمت میلگرد و سیمان در سه ماه آینده است." },
    { icon: Coins, title: "پیشنهاد قیمت فروش", value: rialsShort(p.budget * 1.4), desc: "بر اساس تحلیل بازار مسکن منطقه، قیمت فروش پیشنهادی واحدها پس از تکمیل." },
  ];
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {cards.map((cd, i) => (
        <Card c={c} key={i}>
          <div className="flex items-center gap-3 mb-3">
            <div className="rounded-xl p-2" style={{ background: c.goldSoft }}><cd.icon size={18} color={c.gold} /></div>
            <div>
              <div className="text-xs" style={{ color: c.inkMuted }}>{cd.title}</div>
              <div className="font-bold" style={{ color: c.ink }}>{cd.value}</div>
            </div>
          </div>
          <p className="text-xs" style={{ color: c.inkMuted }}>{cd.desc}</p>
        </Card>
      ))}
    </div>
  );
}

/* ============================= INVESTOR DASHBOARD ============================= */
function InvestorDashboard({ c }) {
  const [tab, setTab] = useState("overview");
  const [amount, setAmount] = useState(50_000_000);
  const [months, setMonths] = useState(12);
  const estReturn = Math.round(amount * (1 + 0.27 * (months / 12)));

  const pieData = [
    { name: "مسکونی", value: 45, color: c.gold },
    { name: "تجاری", value: 30, color: c.green },
    { name: "اداری", value: 15, color: c.blue },
    { name: "ویلایی", value: 10, color: c.red },
  ];

  const tabs = [
    { key: "overview", label: "نمای کلی", icon: BarChart3 },
    { key: "reports", label: "گزارش و قراردادها", icon: FileSignature },
    { key: "payments", label: "تاریخچه پرداخت‌ها", icon: Wallet },
    { key: "calculator", label: "ماشین‌حساب سرمایه‌گذاری", icon: Calculator },
    { key: "secondary", label: "بازار ثانویه", icon: Repeat },
  ];

  return (
    <div>
      <SectionTitle c={c} eyebrow="داشبورد شما" title="داشبورد سرمایه‌گذار" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard c={c} icon={Wallet} label="کل دارایی" value={rialsShort(1_240_000_000)} delta="8.2%" />
        <StatCard c={c} icon={CheckCircle2} label="سود تحقق‌یافته" value={rialsShort(186_000_000)} delta="4.1%" />
        <StatCard c={c} icon={TrendingUp} label="سود پیش‌بینی‌شده" value={rialsShort(310_000_000)} delta="12%" />
        <StatCard c={c} icon={Building2} label="پروژه‌های فعال" value="۵ پروژه" />
      </div>

      <Tabs c={c} tabs={tabs} active={tab} onChange={setTab} />

      {tab === "overview" && (
        <div className="grid lg:grid-cols-3 gap-5">
          <Card c={c} className="lg:col-span-2">
            <h3 className="font-bold mb-4" style={{ color: c.ink }}>روند رشد سرمایه (۹ ماه اخیر)</h3>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={c.gold} stopOpacity={0.5} />
                    <stop offset="95%" stopColor={c.gold} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={c.border} />
                <XAxis dataKey="m" stroke={c.inkMuted} fontSize={11} />
                <YAxis stroke={c.inkMuted} fontSize={11} />
                <Tooltip contentStyle={{ background: c.bgElev, border: `1px solid ${c.border}`, borderRadius: 12, color: c.ink }} />
                <Area type="monotone" dataKey="v" stroke={c.gold} fill="url(#g1)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
          <Card c={c}>
            <h3 className="font-bold mb-4" style={{ color: c.ink }}>ترکیب سبد سرمایه</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
                  {pieData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: c.bgElev, border: `1px solid ${c.border}`, borderRadius: 12, color: c.ink }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {pieData.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-xs" style={{ color: c.inkMuted }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: d.color }} /> {d.name} {d.value}%
                </div>
              ))}
            </div>
          </Card>
          <Card c={c} className="lg:col-span-3">
            <h3 className="font-bold mb-4" style={{ color: c.ink }}>پروژه‌های فعال شما</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {PROJECTS.slice(0, 3).map((p) => (
                <div key={p.id} className="rounded-xl p-4" style={{ background: c.bgElev }}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-sm" style={{ color: c.ink }}>{p.title}</span>
                    <Badge c={c} tone="green">{p.progress}%</Badge>
                  </div>
                  <ProgressBar c={c} value={p.progress} color={c.green} />
                  <div className="text-xs mt-2" style={{ color: c.inkMuted }}>ارزش روز سهم شما: {rialsShort(p.budget * 0.02)}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "reports" && (
        <div className="grid md:grid-cols-2 gap-5">
          <Card c={c}>
            <h3 className="font-bold mb-3" style={{ color: c.ink }}>قراردادها</h3>
            {PROJECTS.slice(0, 4).map((p, i) => (
              <div key={i} className="flex items-center justify-between py-2 text-sm" style={{ borderTop: i ? `1px solid ${c.border}` : "none" }}>
                <span style={{ color: c.ink }}>قرارداد مشارکت — {p.title}</span>
                <Download size={14} color={c.gold} className="cursor-pointer" />
              </div>
            ))}
          </Card>
          <Card c={c}>
            <h3 className="font-bold mb-3" style={{ color: c.ink }}>بیمه‌های مرتبط با سرمایه شما</h3>
            {insurances.map((ins, i) => (
              <div key={i} className="flex items-center justify-between py-2 text-sm" style={{ borderTop: i ? `1px solid ${c.border}` : "none" }}>
                <span style={{ color: c.ink }}>{ins.type}</span>
                <Badge c={c} tone={ins.status === "فعال" ? "green" : "gold"}>{ins.status}</Badge>
              </div>
            ))}
          </Card>
          <Card c={c} className="md:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold" style={{ color: c.ink }}>گزارش مالی کامل</h3>
                <p className="text-xs mt-1" style={{ color: c.inkMuted }}>خلاصه عملکرد سبد سرمایه‌گذاری شما در سال جاری</p>
              </div>
              <Button c={c} variant="primary"><Download size={15} /> دانلود گزارش PDF</Button>
            </div>
          </Card>
        </div>
      )}

      {tab === "payments" && (
        <Card c={c}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ color: c.inkMuted }} className="text-right">
                  <th className="pb-3 font-medium">تاریخ</th>
                  <th className="pb-3 font-medium">پروژه</th>
                  <th className="pb-3 font-medium">نوع</th>
                  <th className="pb-3 font-medium">مبلغ</th>
                  <th className="pb-3 font-medium">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {paymentHistory.map((ph) => (
                  <tr key={ph.id} style={{ borderTop: `1px solid ${c.border}` }}>
                    <td className="py-3" style={{ color: c.inkMuted }}>{ph.date}</td>
                    <td className="py-3" style={{ color: c.ink }}>{ph.project}</td>
                    <td className="py-3" style={{ color: c.inkMuted }}>{ph.type}</td>
                    <td className="py-3" style={{ color: c.ink, fontFamily: "'JetBrains Mono', monospace" }}>{toman(ph.amount)}</td>
                    <td className="py-3"><Badge c={c} tone={ph.status === "واریز شد" ? "green" : "gold"}>{ph.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "calculator" && (
        <Card c={c} className="max-w-xl">
          <h3 className="font-bold mb-4" style={{ color: c.ink }}>ماشین‌حساب سرمایه‌گذاری</h3>
          <label className="text-xs" style={{ color: c.inkMuted }}>مبلغ سرمایه‌گذاری (تومان)</label>
          <input type="range" min="5000000" max="1000000000" step="5000000" value={amount} onChange={(e) => setAmount(+e.target.value)} className="w-full mt-2 mb-4" />
          <div className="font-bold mb-4" style={{ color: c.ink, fontFamily: "'JetBrains Mono', monospace" }}>{toman(amount)}</div>
          <label className="text-xs" style={{ color: c.inkMuted }}>مدت زمان (ماه)</label>
          <input type="range" min="3" max="36" step="1" value={months} onChange={(e) => setMonths(+e.target.value)} className="w-full mt-2 mb-4" />
          <div className="font-bold mb-4" style={{ color: c.ink }}>{months} ماه</div>
          <div className="rounded-xl p-4" style={{ background: c.greenSoft }}>
            <div className="text-xs" style={{ color: c.inkMuted }}>ارزش تخمینی سرمایه در پایان دوره (بازده ۲۷٪ سالانه)</div>
            <div className="text-2xl font-bold mt-1" style={{ color: c.green, fontFamily: "'JetBrains Mono', monospace" }}>{toman(estReturn)}</div>
          </div>
        </Card>
      )}

      {tab === "secondary" && (
        <div>
          <SectionTitle c={c} title="بازار ثانویه خرید و فروش سهم" />
          <div className="grid md:grid-cols-2 gap-4">
            {PROJECTS.slice(0, 4).map((p) => (
              <Card c={c} key={p.id}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-sm" style={{ color: c.ink }}>{p.title}</span>
                  <Badge c={c} tone="gold">{p.progress}% پیشرفت</Badge>
                </div>
                <div className="text-xs mb-3" style={{ color: c.inkMuted }}>عرضه‌شده توسط ۳ سرمایه‌گذار دیگر — ۲٪ از کل سهم</div>
                <div className="flex gap-2">
                  <Button c={c} variant="green" className="flex-1">خرید سهم</Button>
                  <Button c={c} variant="outline" className="flex-1">فروش سهم</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================= BUILDER DASHBOARD ============================= */
function BuilderDashboard({ c }) {
  const [tab, setTab] = useState("projects");
  const [checklist, setChecklist] = useState([
    { t: "بازرسی فونداسیون", done: true }, { t: "تست بتن فاز ۲", done: true },
    { t: "تأیید نقشه تأسیسات مکانیکی", done: false }, { t: "هماهنگی تحویل آسانسور", done: false },
    { t: "بازرسی نمای پروژه", done: false },
  ]);
  const tabs = [
    { key: "projects", label: "پروژه‌های من", icon: Building2 },
    { key: "materials", label: "درخواست خرید مصالح", icon: Boxes },
    { key: "schedule", label: "برنامه زمان‌بندی", icon: ClipboardList },
    { key: "progress", label: "گزارش پیشرفت", icon: Camera },
    { key: "chat", label: "پیام با ناظر", icon: MessageSquare },
    { key: "checklist", label: "چک‌لیست اجرا", icon: CheckCircle2 },
  ];
  return (
    <div>
      <SectionTitle c={c} eyebrow="پنل سازنده" title="داشبورد سازنده" />
      <Tabs c={c} tabs={tabs} active={tab} onChange={setTab} />

      {tab === "projects" && (
        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.slice(0, 4).map((p) => (
            <Card c={c} key={p.id}>
              <div className="flex justify-between mb-2">
                <span className="font-semibold" style={{ color: c.ink }}>{p.title}</span>
                <Badge c={c} tone="gold">فاز {p.currentPhase}: {PHASES[p.currentPhase - 1]}</Badge>
              </div>
              <ProgressBar c={c} value={p.progress} color={c.green} />
              <div className="flex justify-between mt-2 text-xs" style={{ color: c.inkMuted }}>
                <span>باقیمانده بودجه فاز: {rialsShort(p.budget / 7 * 0.5)}</span>
                <Button c={c} variant="ghost">درخواست تأیید مرحله</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === "materials" && (
        <Card c={c} className="max-w-xl">
          <h3 className="font-bold mb-4" style={{ color: c.ink }}>ثبت درخواست خرید مصالح</h3>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <select className="rounded-xl px-3 py-2 text-sm" style={{ background: c.bgElev, color: c.ink, border: `1px solid ${c.border}` }}>
              <option>میلگرد</option><option>سیمان</option><option>بتن آماده</option><option>کاشی و سرامیک</option>
            </select>
            <input placeholder="مقدار موردنیاز" className="rounded-xl px-3 py-2 text-sm" style={{ background: c.bgElev, color: c.ink, border: `1px solid ${c.border}` }} />
          </div>
          <textarea placeholder="توضیحات فنی درخواست..." rows={3} className="w-full rounded-xl px-3 py-2 text-sm mb-3" style={{ background: c.bgElev, color: c.ink, border: `1px solid ${c.border}` }} />
          <Button c={c} variant="primary" className="w-full">ثبت و ارسال به پلتفرم</Button>
        </Card>
      )}

      {tab === "schedule" && (
        <Card c={c}>
          <h3 className="font-bold mb-4" style={{ color: c.ink }}>برنامه زمان‌بندی اجرا</h3>
          <div className="space-y-3">
            {PHASES.map((ph, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs w-6" style={{ color: c.inkMuted }}>{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1"><span style={{ color: c.ink }}>{ph}</span><span style={{ color: c.inkMuted }}>هفته {i * 4 + 1} تا {i * 4 + 4}</span></div>
                  <ProgressBar c={c} value={i < 3 ? 100 : i === 3 ? 50 : 0} color={i < 3 ? c.green : c.gold} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "progress" && (
        <Card c={c} className="max-w-xl">
          <h3 className="font-bold mb-4" style={{ color: c.ink }}>ثبت گزارش پیشرفت</h3>
          <div className="rounded-xl border-2 border-dashed p-8 text-center mb-4" style={{ borderColor: c.border }}>
            <ImageIcon className="mx-auto mb-2" color={c.inkMuted} />
            <p className="text-xs" style={{ color: c.inkMuted }}>تصاویر کارگاه را اینجا بکشید یا کلیک کنید</p>
          </div>
          <textarea placeholder="شرح پیشرفت این هفته..." rows={3} className="w-full rounded-xl px-3 py-2 text-sm mb-3" style={{ background: c.bgElev, color: c.ink, border: `1px solid ${c.border}` }} />
          <Button c={c} variant="primary" className="w-full">ارسال گزارش برای تأیید ناظر</Button>
        </Card>
      )}

      {tab === "chat" && (
        <Card c={c} className="max-w-xl">
          <h3 className="font-bold mb-4" style={{ color: c.ink }}>گفتگو با مهندس ناظر</h3>
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
            <div className="rounded-xl p-3 max-w-[75%]" style={{ background: c.bgElev }}>
              <p className="text-sm" style={{ color: c.ink }}>گزارش فاز اسکلت را بررسی کردم، لطفاً تست بتن ستون شماره ۴ را دوباره ارسال کنید.</p>
              <span className="text-[10px]" style={{ color: c.inkMuted }}>مهندس ناظر — دیروز</span>
            </div>
            <div className="rounded-xl p-3 max-w-[75%] mr-auto" style={{ background: c.goldSoft }}>
              <p className="text-sm" style={{ color: c.ink }}>حتماً، تا فردا نتیجه آزمایشگاه ارسال می‌شود.</p>
              <span className="text-[10px]" style={{ color: c.inkMuted }}>شما — دیروز</span>
            </div>
          </div>
          <div className="flex gap-2">
            <input placeholder="پیام خود را بنویسید..." className="flex-1 rounded-xl px-3 py-2 text-sm" style={{ background: c.bgElev, color: c.ink, border: `1px solid ${c.border}` }} />
            <Button c={c} variant="primary">ارسال</Button>
          </div>
        </Card>
      )}

      {tab === "checklist" && (
        <Card c={c} className="max-w-xl">
          <h3 className="font-bold mb-4" style={{ color: c.ink }}>چک‌لیست اجرا</h3>
          {checklist.map((item, i) => (
            <label key={i} className="flex items-center gap-3 py-2 cursor-pointer" style={{ borderTop: i ? `1px solid ${c.border}` : "none" }}>
              <input type="checkbox" checked={item.done} onChange={() => setChecklist((cs) => cs.map((x, idx) => idx === i ? { ...x, done: !x.done } : x))} />
              <span className={item.done ? "line-through" : ""} style={{ color: item.done ? c.inkMuted : c.ink }}>{item.t}</span>
            </label>
          ))}
        </Card>
      )}
    </div>
  );
}

/* ============================= LANDOWNER DASHBOARD ============================= */
function LandownerDashboard({ c }) {
  const p = PROJECTS[0];
  return (
    <div>
      <SectionTitle c={c} eyebrow="پنل مالک زمین" title="داشبورد مالک زمین" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard c={c} icon={Landmark} label="ارزش فعلی زمین" value={rialsShort(18_500_000_000)} delta="6%" />
        <StatCard c={c} icon={Percent} label="سهم شما از پروژه" value="۲۲٪" />
        <StatCard c={c} icon={TrendingUp} label="سود پیش‌بینی‌شده" value={rialsShort(9_200_000_000)} delta="14%" />
        <StatCard c={c} icon={Building2} label="پیشرفت پروژه" value={`${p.progress}%`} />
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <Card c={c}>
          <h3 className="font-bold mb-3" style={{ color: c.ink }}>پروژه: {p.title}</h3>
          <ProgressBar c={c} value={p.progress} color={c.green} />
          <div className="mt-4"><BuildingRiser c={c} currentPhase={p.currentPhase} height={90} /></div>
        </Card>
        <Card c={c}>
          <h3 className="font-bold mb-3" style={{ color: c.ink }}>قرارداد مشارکت در ساخت</h3>
          <p className="text-xs mb-3" style={{ color: c.inkMuted }}>قرارداد مشارکت میان مالک زمین، سازنده و پلتفرم، شامل نحوه تقسیم سود پس از فروش.</p>
          <Button c={c} variant="outline" className="w-full mb-2"><Download size={14}/> دانلود قرارداد</Button>
          <Button c={c} variant="ghost" className="w-full"><FileText size={14}/> مشاهده اسناد مالکیت</Button>
        </Card>
      </div>
    </div>
  );
}

/* ============================= ADMIN DASHBOARD ============================= */
function AdminDashboard({ c }) {
  const [tab, setTab] = useState("overview");
  const tabs = [
    { key: "overview", label: "نمای کلی", icon: BarChart3 },
    { key: "users", label: "کاربران", icon: Users },
    { key: "projects", label: "پروژه‌ها", icon: Building2 },
    { key: "risk", label: "گزارش ریسک و هشدارها", icon: AlertTriangle },
  ];
  const barData = PROJECTS.map((p) => ({ name: p.title.split(" ")[1] || p.title, raised: p.raised / 1e9 }));
  return (
    <div>
      <SectionTitle c={c} eyebrow="پنل مدیریت" title="داشبورد مدیر سیستم" />
      <Tabs c={c} tabs={tabs} active={tab} onChange={setTab} />

      {tab === "overview" && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <StatCard c={c} icon={Users} label="کل کاربران" value="۵,۸۴۲" delta="3.4%" />
            <StatCard c={c} icon={Building2} label="پروژه‌های فعال" value="۱۲۸" delta="5%" />
            <StatCard c={c} icon={Coins} label="کل سرمایه مدیریت‌شده" value={rialsShort(840_000_000_000)} delta="9%" />
            <StatCard c={c} icon={AlertTriangle} label="هشدارهای باز" value="۷" deltaUp={false} delta="2 مورد جدید" />
          </div>
          <Card c={c}>
            <h3 className="font-bold mb-4" style={{ color: c.ink }}>سرمایه جذب‌شده به تفکیک پروژه (میلیارد تومان)</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke={c.border} />
                <XAxis dataKey="name" stroke={c.inkMuted} fontSize={11} />
                <YAxis stroke={c.inkMuted} fontSize={11} />
                <Tooltip contentStyle={{ background: c.bgElev, border: `1px solid ${c.border}`, borderRadius: 12, color: c.ink }} />
                <Bar dataKey="raised" fill={c.gold} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </>
      )}

      {tab === "users" && (
        <Card c={c}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr style={{ color: c.inkMuted }} className="text-right"><th className="pb-3">نام</th><th className="pb-3">نقش</th><th className="pb-3">وضعیت احراز هویت</th><th className="pb-3">تاریخ عضویت</th></tr></thead>
              <tbody>
                {[
                  { n: "علی محمدی", r: "سرمایه‌گذار", s: "تأیید شده", d: "1403/11/02" },
                  { n: "شرکت آبادگران پارس", r: "سازنده", s: "تأیید شده", d: "1403/08/14" },
                  { n: "مهدی رضایی", r: "مالک زمین", s: "در انتظار بررسی", d: "1404/02/09" },
                  { n: "سارا کریمی", r: "سرمایه‌گذار", s: "تأیید شده", d: "1404/04/22" },
                ].map((u, i) => (
                  <tr key={i} style={{ borderTop: `1px solid ${c.border}` }}>
                    <td className="py-3" style={{ color: c.ink }}>{u.n}</td>
                    <td className="py-3" style={{ color: c.inkMuted }}>{u.r}</td>
                    <td className="py-3"><Badge c={c} tone={u.s === "تأیید شده" ? "green" : "gold"}>{u.s}</Badge></td>
                    <td className="py-3" style={{ color: c.inkMuted }}>{u.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "projects" && (
        <Card c={c}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr style={{ color: c.inkMuted }} className="text-right"><th className="pb-3">پروژه</th><th className="pb-3">سازنده</th><th className="pb-3">پیشرفت</th><th className="pb-3">ریسک</th></tr></thead>
              <tbody>
                {PROJECTS.map((p) => (
                  <tr key={p.id} style={{ borderTop: `1px solid ${c.border}` }}>
                    <td className="py-3" style={{ color: c.ink }}>{p.title}</td>
                    <td className="py-3" style={{ color: c.inkMuted }}>{p.builder}</td>
                    <td className="py-3" style={{ color: c.ink }}>{p.progress}%</td>
                    <td className="py-3"><Badge c={c} tone={p.risk === "کم" ? "green" : p.risk === "متوسط" ? "gold" : "red"}>{p.risk}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "risk" && (
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { t: "نوسان قیمت میلگرد", p: "پلاز خرده‌فروشی نگین", lvl: "بالا" },
            { t: "تأخیر احتمالی تحویل آسانسور", p: "برج مسکونی النور", lvl: "متوسط" },
            { t: "تمدید بیمه CAR در حال انقضا", p: "مجتمع مسکونی آفتاب", lvl: "متوسط" },
            { t: "کمبود نقدینگی فاز بعدی", p: "پلاز خرده‌فروشی نگین", lvl: "بالا" },
          ].map((a, i) => (
            <Card c={c} key={i}>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-xl p-2" style={{ background: c.redSoft }}><AlertTriangle size={16} color={c.red} /></div>
                <Badge c={c} tone={a.lvl === "بالا" ? "red" : "gold"}>ریسک {a.lvl}</Badge>
              </div>
              <div className="font-semibold text-sm" style={{ color: c.ink }}>{a.t}</div>
              <div className="text-xs mt-1" style={{ color: c.inkMuted }}>پروژه: {a.p}</div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================= APP SHELL ============================= */
const NAV_ITEMS = [
  { key: "home", label: "خانه", icon: Building2 },
  { key: "projects", label: "پروژه‌ها", icon: Layers },
  { key: "investor", label: "سرمایه‌گذار", icon: TrendingUp },
  { key: "builder", label: "سازنده", icon: Hammer },
  { key: "landowner", label: "مالک زمین", icon: Landmark },
  { key: "admin", label: "مدیر سیستم", icon: UserCog },
];

export default function App() {
  const [dark, setDark] = useState(true);
  const [view, setView] = useState("home");
  const [projectId, setProjectId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const c = dark ? palette.dark : palette.light;

  const openProject = (id) => { setProjectId(id); setView("projectDetail"); window.scrollTo(0, 0); };
  const go = (v) => { setView(v); setMenuOpen(false); window.scrollTo(0, 0); };

  return (
    <div dir="rtl" style={{ background: c.bg, minHeight: "100vh", fontFamily: "'Vazirmatn', sans-serif", transition: "background .3s ease" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap');
        * { box-sizing: border-box; }
        input[type=range] { accent-color: ${c.gold}; }
        table { border-collapse: collapse; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-thumb { background: ${c.border}; border-radius: 10px; }
      `}</style>

      {/* TOP BAR */}
      <header className="sticky top-0 z-30 backdrop-blur" style={{ background: `${c.bg}CC`, borderBottom: `1px solid ${c.border}` }}>
        <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => go("home")}>
            <div className="rounded-lg p-1.5" style={{ background: c.gold }}><Building2 size={18} color={c.bg} /></div>
            <span className="font-extrabold text-lg" style={{ color: c.ink }}>BuildFund</span>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((n) => (
              <button
                key={n.key}
                onClick={() => go(n.key)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                style={{ background: view === n.key ? c.bgCard : "transparent", color: view === n.key ? c.gold : c.inkMuted }}
              >
                <n.icon size={15} />{n.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setDark((d) => !d)} className="rounded-lg p-2" style={{ background: c.bgCard, border: `1px solid ${c.border}` }}>
              {dark ? <Sun size={16} color={c.gold} /> : <Moon size={16} color={c.gold} />}
            </button>
            <button className="rounded-lg p-2 hidden sm:block" style={{ background: c.bgCard, border: `1px solid ${c.border}` }}>
              <Bell size={16} color={c.inkMuted} />
            </button>
            <button className="lg:hidden rounded-lg p-2" style={{ background: c.bgCard, border: `1px solid ${c.border}` }} onClick={() => setMenuOpen((m) => !m)}>
              {menuOpen ? <X size={16} color={c.ink} /> : <Menu size={16} color={c.ink} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="lg:hidden flex flex-col gap-1 px-5 pb-3">
            {NAV_ITEMS.map((n) => (
              <button key={n.key} onClick={() => go(n.key)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-right" style={{ background: view === n.key ? c.bgCard : "transparent", color: view === n.key ? c.gold : c.inkMuted }}>
                <n.icon size={15} />{n.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-5 py-8">
        {view === "home" && <Home c={c} go={go} openProject={openProject} />}
        {view === "projects" && <Projects c={c} openProject={openProject} />}
        {view === "projectDetail" && <ProjectDetail c={c} id={projectId} back={() => go("projects")} />}
        {view === "investor" && <InvestorDashboard c={c} />}
        {view === "builder" && <BuilderDashboard c={c} />}
        {view === "landowner" && <LandownerDashboard c={c} />}
        {view === "admin" && <AdminDashboard c={c} />}
      </main>

      <footer className="py-8 text-center text-xs" style={{ color: c.inkMuted, borderTop: `1px solid ${c.border}` }}>
        BuildFund — نمونه اولیه قابل کلیک · تمام داده‌ها فرضی هستند و صرفاً برای نمایش جریان محصول ارائه شده‌اند.
      </footer>
    </div>
  );
}
