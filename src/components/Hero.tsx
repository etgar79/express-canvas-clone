import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles, Briefcase, AlertCircle, Play, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { useEffect, useRef, useState } from "react";
import { NeuralBackground } from "@/components/NeuralBackground";
import { InvoiceDemo } from "@/components/InvoiceDemo";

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


export const Hero = () => {
  return (
    <section className="section-dark relative overflow-hidden">
      <div className="absolute inset-0 grid-dark" aria-hidden="true" />
      <NeuralBackground />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[120px]" aria-hidden="true" />

      <div className="container relative z-10 px-4 pt-12 pb-16 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* טקסט */}
          <div className="text-center lg:text-right">

            <p className="animate-fade-in mb-4 text-sm font-semibold text-orange-200/90">תמיכת IT ו-AI לעסקים · אתגר אהרוני</p>
            <h1 className="animate-fade-in text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[4.25rem] font-extrabold tracking-tight text-white">
              שלחו חשבונית.
              <br />
              <span className="text-gradient-accent">תראו אותה נקלטת לבד.</span>
            </h1>

            <p className="animate-fade-in mx-auto lg:mx-0 mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-white/70" style={{ animationDelay: "0.15s" }}>
              אני בונה לעסקים אוטומציות שקוראות מסמכים, מעדכנות מלאי ופותחות רשומות ב-CRM, ודואג לכל ה-IT של העסק. נסו כאן עם חשבונית לדוגמה.
            </p>
            <p className="animate-fade-in mx-auto lg:mx-0 mt-4 max-w-xl text-base md:text-lg font-semibold text-orange-200" style={{ animationDelay: "0.22s" }}>
              אחרי הדמו, אני בונה את זה אצלכם. ישירות מולי, בלי מוקד.
            </p>

            <div className="animate-fade-in mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3" style={{ animationDelay: "0.3s" }}>
              <Button
                type="button"
                size="lg"
                onClick={() => window.dispatchEvent(new Event("run-invoice-demo"))}
                className="btn-shine min-h-14 rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-110"
                style={{ background: "var(--gradient-button)" }}
              >
                <Play className="ml-2 h-5 w-5" />
                הפעילו את הדמו
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="min-h-14 rounded-2xl px-6 text-base font-semibold text-white border border-white/20 hover:bg-white/10 hover:text-white"
              >
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="ml-2 h-5 w-5 text-orange-300" />
                  דברו איתי בוואטסאפ
                </a>
              </Button>
            </div>

            <div className="animate-fade-in mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm" style={{ animationDelay: "0.4s" }}>
              <a href={whatsappUrl("fault")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-white/70 hover:text-white">
                <AlertCircle className="h-4 w-4 text-orange-300" /> יש לי תקלה עכשיו
              </a>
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

          <InvoiceDemo />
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
