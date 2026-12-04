import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles, Briefcase, AlertCircle, ShieldCheck, HardDriveDownload, Bot, Zap, MapPin, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { useEffect, useRef, useState } from "react";
import { NeuralBackground } from "@/components/NeuralBackground";
import emblem from "@/assets/logo-emblem-192.webp";

const CountUp = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const [n, setN] = useState(to);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1400);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
};

const STATUS = [
  { icon: ShieldCheck, text: "עדכוני אבטחה הותקנו", meta: "✓", tone: "text-emerald-300" },
  { icon: HardDriveDownload, text: "גיבוי לילי הושלם", meta: "03:30", tone: "text-emerald-300" },
  { icon: Bot, text: "סוכן AI ענה ללקוח בוואטסאפ", meta: "לפני 2 דק׳", tone: "text-orange-300" },
  { icon: Zap, text: "תקלה נפתרה מרחוק", meta: "7 דק׳", tone: "text-sky-300" },
];

export const Hero = () => {
  return (
    <section className="section-dark relative overflow-hidden">
      <div className="absolute inset-0 grid-dark" aria-hidden="true" />
      <NeuralBackground />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[120px]" aria-hidden="true" />

      <div className="container relative z-10 px-4 pt-14 pb-16 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* טקסט */}
          <div className="text-center lg:text-right">
            <div className="eyebrow mb-6 animate-fade-in">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              פרדס חנה-כרכור · חדרה · בנימינה · זכרון · קיסריה
            </div>

            <h1 className="animate-fade-in text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[4.25rem] font-extrabold tracking-tight text-white">
              תמיכת IT ו-AI לעסקים.
              <br />
              <span className="text-gradient-accent">ישירות מול המומחה,</span>
              <br className="hidden sm:block" /> בלי מוקד.
            </h1>

            <p className="animate-fade-in mx-auto lg:mx-0 mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-white/70" style={{ animationDelay: "0.15s" }}>
              תחזוקת IT שוטפת, הטמעת AI ואוטומציות שחוסכות לכם שעות כל שבוע. כי טכנולוגיה צריכה לשרת אתכם, לא להפך.
            </p>
            <p className="animate-fade-in mx-auto lg:mx-0 mt-4 max-w-xl text-base md:text-lg font-semibold text-orange-200" style={{ animationDelay: "0.22s" }}>
              אני אתגר אהרוני. כשאתם כותבים – אני עונה. לא מוקד, לא נציג.
            </p>

            <div className="animate-fade-in mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3" style={{ animationDelay: "0.3s" }}>
              <Button
                asChild
                size="lg"
                className="btn-shine min-h-14 rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-110"
                style={{ background: "var(--gradient-button)" }}
              >
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="ml-2 h-5 w-5" />
                  דברו איתי בוואטסאפ
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="min-h-14 rounded-2xl px-6 text-base font-semibold text-white border border-white/20 hover:bg-white/10 hover:text-white"
              >
                <a href={whatsappUrl("fault")} target="_blank" rel="noopener noreferrer">
                  <AlertCircle className="ml-2 h-5 w-5 text-orange-300" />
                  יש לי תקלה עכשיו
                </a>
              </Button>
            </div>

            <div className="animate-fade-in mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm" style={{ animationDelay: "0.4s" }}>
              <Link to="/ai-services/" className="inline-flex min-h-11 items-center gap-1.5 text-white/70 hover:text-white">
                <Sparkles className="h-4 w-4 text-orange-300" /> AI לעסק
              </Link>
              <Link to="/it-maintenance/" className="inline-flex min-h-11 items-center gap-1.5 text-white/70 hover:text-white">
                <Briefcase className="h-4 w-4 text-orange-300" /> תחזוקת IT
              </Link>
              <Link to="/diagnostics/" className="inline-flex min-h-11 items-center gap-1.5 text-white/70 hover:text-white underline-offset-4 hover:underline">
                מאבחן תקלות חינמי <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* לוח "יום שקט בעסק" */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-orange-500/20 via-transparent to-blue-500/25 blur-2xl" />
            <div className="glass float-y relative rounded-3xl p-5 md:p-6 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-sm font-semibold text-white">כך נראה יום שקט בעסק</span>
                </div>
                <span className="rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-white/55">המחשה</span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {STATUS.map((s, i) => (
                  <li key={s.text} className="status-in flex items-center gap-3 rounded-2xl bg-white/[0.04] border border-white/[0.06] px-3.5 py-3" style={{ animationDelay: `${0.5 + i * 0.25}s` }}>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] ${s.tone}`}>
                      <s.icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="flex-1 text-sm text-white/85">{s.text}</span>
                    <span className="text-xs text-white/45 tabular-nums">{s.meta}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gradient-to-l from-orange-500/20 to-orange-500/5 border border-orange-400/20 px-4 py-3">
                <img src={emblem} alt="" width={40} height={40} className="h-10 w-10 shrink-0" />
                <span className="text-sm text-white/85">ואם משהו נתקע – אתם מדברים איתי, לא עם מוקד.</span>
              </div>
            </div>
          </div>
        </div>

        {/* מספרים */}
        <div className="mt-16 md:mt-20 grid grid-cols-3 gap-3 md:gap-6 max-w-4xl mx-auto lg:mx-0">
          {[
            { n: 10, suffix: "+", label: "שנות ניסיון" },
            { n: 50, suffix: "+", label: "לקוחות מרוצים" },
            { n: 30, suffix: "", label: "דקות לתגובה בשעות הפעילות", prefix: "<" },
          ].map((s) => (
            <div key={s.label} className="text-center lg:text-right border-white/10 lg:border-r lg:pr-6 first:border-r-0 first:pr-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white" dir="ltr">
                {s.prefix && <span className="text-orange-400">{s.prefix}</span>}
                <CountUp to={s.n} />
                {s.suffix && <span className="text-orange-400">{s.suffix}</span>}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm text-white/55">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
