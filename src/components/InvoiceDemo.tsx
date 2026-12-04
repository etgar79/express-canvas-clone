import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Play, RotateCcw, ScanLine } from "lucide-react";

/** דמו "קליטת חשבונית": המחשה בלבד, על חשבונית לדוגמה שבנויה בקוד. שום קובץ של מבקר לא עולה ולא נשמר. */
const FIELDS = [
  { k: "ספק", v: "ציוד משרדי בע״מ" },
  { k: "מס׳ חשבונית", v: "10482" },
  { k: "תאריך", v: "03/12/2026" },
  { k: "סכום", v: "₪2,340", ltr: true },
  { k: "מלאי", v: "+24 פריטים" },
];
const RESULTS = ["נקלט ל-CRM", "המלאי עודכן", "הועבר להנהלת חשבונות"];
const STEP_MS = 420;

type Phase = "idle" | "running" | "done";

export const InvoiceDemo = () => {
  const [phase, setPhase] = useState<Phase>("idle");
  const [shown, setShown] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const timers = useRef<number[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const run = useCallback(() => {
    clear();
    started.current = true;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(FIELDS.length);
      setElapsed(0);
      setPhase("done");
      return;
    }
    const t0 = performance.now();
    setShown(0);
    setPhase("running");
    FIELDS.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setShown(i + 1), 500 + i * STEP_MS));
    });
    timers.current.push(
      window.setTimeout(() => {
        setElapsed((performance.now() - t0) / 1000);
        setPhase("done");
      }, 500 + FIELDS.length * STEP_MS + 300),
    );
  }, []);

  // מתחיל לבד פעם אחת כשהדמו נכנס למסך; כפתור ההירו מפעיל אותו שוב.
  useEffect(() => {
    const el = root.current;
    const onRun = () => {
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      run();
    };
    window.addEventListener("run-invoice-demo", onRun);
    let io: IntersectionObserver | undefined;
    if (el && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !started.current) {
          io?.disconnect();
          timers.current.push(window.setTimeout(run, 700));
        }
      }, { threshold: 0.5 });
      io.observe(el);
    }
    return () => {
      window.removeEventListener("run-invoice-demo", onRun);
      io?.disconnect();
      clear();
    };
  }, [run]);

  const status =
    phase === "running"
      ? "קורא את החשבונית…"
      : phase === "done"
        ? `החשבונית נקלטה: ${RESULTS.join(", ")}.`
        : "";

  return (
    <div ref={root} className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-orange-500/20 via-transparent to-blue-500/25 blur-2xl" aria-hidden="true" />
      <section aria-label="דמו: קליטת חשבונית אוטומטית" className="glass relative rounded-3xl p-5 md:p-6 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ScanLine className="h-4 w-4 text-orange-300" aria-hidden="true" />
            <span className="text-sm font-semibold text-white">דמו: קליטת חשבונית</span>
          </div>
          <span className="rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-white/70">המחשה · חשבונית לדוגמה</span>
        </div>

        <div className="mt-4 grid grid-cols-[1fr_1.05fr] gap-3">
          {/* החשבונית */}
          <div className="relative overflow-hidden rounded-xl bg-white px-3 py-3 text-[11.5px] leading-[1.7] text-slate-800 shadow-lg" aria-hidden="true">
            <div className="flex items-center justify-between">
              <b className="text-[12.5px]">חשבונית מס</b>
              <span className="tabular-nums text-slate-600">10482</span>
            </div>
            <div className="mt-1 h-px bg-slate-200" />
            <div className="mt-1.5">ציוד משרדי בע״מ</div>
            <div className="text-slate-600">03/12/2026</div>
            <div className="mt-1.5 space-y-0.5 text-slate-700">
              <div className="flex justify-between"><span>נייר A4</span><span>×20</span></div>
              <div className="flex justify-between"><span>טונר</span><span>×4</span></div>
            </div>
            <div className="mt-1.5 h-px bg-slate-200" />
            <div className="mt-1 flex justify-between font-bold"><span>סה״כ</span><span dir="ltr">₪2,340</span></div>
            {phase === "running" && <div className="demo-scan pointer-events-none absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-orange-400/35 to-transparent" />}
          </div>

          {/* השדות שחולצו */}
          <dl className="flex flex-col gap-1.5 text-[12.5px]">
            {FIELDS.map((f, i) => (
              <div
                key={f.k}
                className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 transition-all duration-300 ${
                  i < shown ? "bg-white/[0.09] opacity-100 translate-y-0" : "bg-white/[0.03] opacity-60"
                }`}
              >
                <dt className="text-white/70">{f.k}</dt>
                <dd className="font-bold text-white" dir={f.ltr ? "ltr" : undefined}>
                  {i < shown ? f.v : <span className="inline-block h-2 w-12 rounded bg-white/15 align-middle" aria-hidden="true" />}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-3 min-h-[52px]" aria-live="polite">
          {phase === "done" ? (
            <div className="status-in rounded-xl bg-emerald-400/10 border border-emerald-300/20 px-3 py-2.5 text-[13px] text-emerald-200">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {RESULTS.map((r) => (
                  <span key={r} className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> {r}
                  </span>
                ))}
                {elapsed > 0 && <span className="text-emerald-200/80 tabular-nums">· {elapsed.toFixed(1)} שניות</span>}
              </div>
            </div>
          ) : (
            <p className="px-1 py-2.5 text-[13px] text-white/70">{status || "האוטומציה קוראת את החשבונית ומעדכנת את המערכות לבד."}</p>
          )}
        </div>

        <button
          type="button"
          onClick={run}
          disabled={phase === "running"}
          className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-60"
        >
          {phase === "done" ? <RotateCcw className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          {phase === "done" ? "הפעילו שוב" : phase === "running" ? "רץ…" : "הפעילו את הדמו"}
        </button>
      </section>
    </div>
  );
};
