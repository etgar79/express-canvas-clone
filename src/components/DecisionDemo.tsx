import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, MessageCircle, ArrowLeft, Check, PenLine, X } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp.mjs";

// המחשה בלבד: נתוני דמה קבועים בקוד. אין AI אמיתי, אין קריאות רשת ואין שמירה של שום דבר.

type LessonId = "short" | "formal" | "noDiscount" | "onlyMissing" | "callFirst" | `ok-${number}` | `no-${number}`;
type Flags = Record<string, boolean>;
type Line = { text: string; by?: LessonId };
type Fix = { label: string; lesson: LessonId };
type Task = {
  tab: string;
  /** המצב האנושי שממנו המשימה מתחילה, ומה בעל העסק מרוויח כשהוא מאשר. */
  scene: string;
  gain: string;
  ask: string;
  wait: string;
  steps: string[];
  title: string;
  build: (f: Flags) => Line[];
  fixes: Fix[];
  sent: string;
};

const LESSON_TEXT: Record<string, string> = {
  short: "לקוחות אוהבים הודעות קצרות",
  formal: "פונים בטון רשמי",
  noDiscount: "לא נותנים הנחה מעל 10%",
  onlyMissing: "מזמינים מספק רק מה שחסר",
  callFirst: "לקוח כועס? קודם מתקשרים אליו",
};

const TASKS: Task[] = [
  {
    tab: "הצעת מחיר",
    scene: "לקוח ביקש במייל הצעת מחיר לחמש עמדות עבודה, ואתה באמצע יום עמוס.",
    gain: "ההצעה מוכנה ללקוח, ולך זה לקח לחיצה אחת.",
    ask: "ביקשת הצעת מחיר ללקוח",
    wait: "לקוח",
    steps: ["קרא את המייל מהלקוח", "בדק מחירון ומלאי", "הכין הצעת מחיר"],
    title: "הצעת מחיר · משרד לדוגמה",
    build: (f) => [
      { text: f.formal ? "לכבוד משרד לדוגמה, מצורפת הצעת המחיר המבוקשת." : "היי! הנה ההצעה שביקשתם 🙂", by: f.formal ? "formal" : undefined },
      { text: "5 עמדות עבודה כולל התקנה: ₪4,200" },
      f.noDiscount
        ? { text: "בלי הנחה. המחיר כולל חודש תמיכה", by: "noDiscount" }
        : { text: "הנחה של 15% אם סוגרים השבוע" },
      ...(f.short ? [] : [{ text: "תוקף ההצעה 14 יום. אפשר לתאם התקנה כבר בשבוע הבא." }]),
    ],
    fixes: [
      { label: "בלי הנחה", lesson: "noDiscount" },
      { label: "קצר יותר", lesson: "short" },
      { label: "טון רשמי", lesson: "formal" },
    ],
    sent: "נשלח ללקוח",
  },
  {
    tab: "פוסט לפייסבוק",
    scene: "עבר שבוע בלי פוסט בעמוד העסק, ואין לך זמן לשבת ולכתוב.",
    gain: "הפוסט מוכן לעמוד, בלי שישבת לכתוב אותו.",
    ask: "ביקשת פוסט לעמוד העסק",
    wait: "פייסבוק",
    steps: ["אסף תמונות מהשבוע", "בדק מה עבד בפוסטים קודמים", "כתב טיוטה"],
    title: "פוסט לפייסבוק · טיוטה",
    build: (f) => [
      { text: f.formal ? "השבוע השלמנו פרויקט במשרד לדוגמה." : "איזה שבוע היה לנו! 🎉 סיימנו פרויקט במשרד מקסים", by: f.formal ? "formal" : undefined },
      ...(f.short ? [{ text: "רוצים גם? שלחו הודעה.", by: "short" as LessonId }] : [{ text: "5 עמדות חדשות, רשת מסודרת וגיבוי שרץ לבד כל לילה. הצוות כבר עובד בלי תקלות." }]),
      f.noDiscount
        ? { text: "בלי מבצעים: מספרים מה עשינו, וזהו", by: "noDiscount" }
        : { text: "🔥 מבצע: 20% הנחה לנרשמים החודש!" },
    ],
    fixes: [
      { label: "קצר יותר", lesson: "short" },
      { label: "בלי הנחה", lesson: "noDiscount" },
      { label: "טון רשמי", lesson: "formal" },
    ],
    sent: "פורסם",
  },
  {
    tab: "הזמנה מספק",
    scene: "הטונר נגמר שוב, והמלאי במשרד הולך ואוזל.",
    gain: "ההזמנה מוכנה לספק, ואתה רק אישרת.",
    ask: "ביקשת לחדש מלאי",
    wait: "ספק",
    steps: ["בדק מה חסר במלאי", "השווה מחירים", "הכין הזמנה"],
    title: "הזמנה לספק · ציוד משרדי",
    build: (f) => [
      { text: f.formal ? "לכבוד הספק, נבקש לספק את הפריטים הבאים:" : "היי, נשמח להזמין:", by: f.formal ? "formal" : undefined },
      f.onlyMissing
        ? { text: "4 טונרים ו-10 חבילות נייר. רק מה שחסר", by: "onlyMissing" }
        : { text: "6 טונרים, 40 חבילות נייר ו-20 קלסרים" },
      { text: f.onlyMissing ? "סה״כ: ₪980" : "סה״כ: ₪1,860" },
      ...(f.short ? [] : [{ text: "אספקה עד יום חמישי, לכתובת המשרד." }]),
    ],
    fixes: [
      { label: "רק מה שחסר", lesson: "onlyMissing" },
      { label: "קצר יותר", lesson: "short" },
      { label: "טון רשמי", lesson: "formal" },
    ],
    sent: "נשלח לספק",
  },
  {
    tab: "לקוח כועס",
    scene: "לקוח כתב בכעס שהמדפסת שוב תקועה, וחשוב לענות לו נכון.",
    gain: "התשובה מוכנה ללקוח, בנוסח שאתה עומד מאחוריו.",
    ask: "לקוח כתב שהמדפסת שוב תקועה",
    wait: "לקוח",
    steps: ["קרא את ההודעה", "בדק את היסטוריית הלקוח", "ניסח תשובה"],
    title: "תשובה ללקוח · טיוטה",
    build: (f) => [
      { text: f.formal ? "שלום רב, אנו מצטערים על התקלה החוזרת." : "וואו, ממש מצטערים! 🙏", by: f.formal ? "formal" : undefined },
      f.callFirst
        ? { text: "נתקשר אליך עוד היום כדי להבין מה קרה", by: "callFirst" }
        : { text: "טכנאי יגיע מחר בבוקר" },
      f.noDiscount
        ? { text: "התיקון עלינו, בלי עלות", by: "noDiscount" }
        : { text: "ובתור פיצוי: 30% הנחה על השירות הבא" },
      ...(f.short ? [] : [{ text: "תודה על הסבלנות, ואנחנו כאן לכל שאלה." }]),
    ],
    fixes: [
      { label: "להתקשר אליו קודם", lesson: "callFirst" },
      { label: "בלי הנחה", lesson: "noDiscount" },
      { label: "טון רשמי", lesson: "formal" },
    ],
    sent: "נשלח ללקוח",
  },
];

const APPROVE_LESSON = ["הצעות מחיר במבנה הזה: מאושר", "פוסטים בסגנון הזה: מאושר", "הזמנות מהספק הזה: מאושר", "תשובות ללקוחות בסגנון הזה: מאושר"];
const REJECT_LESSON = ["הצעת מחיר כזו לא יוצאת", "פוסט כזה לא עולה", "הזמנה כזו לא נשלחת", "תשובה כזו לא נשלחת"];

type Phase = "work" | "decide" | "fix" | "done";
type Lesson = { id: LessonId; text: string };

const STEP_MS = 900;

const COLORS = {
  you: "border-blue-300 bg-blue-50 text-blue-900 dark:border-blue-400/40 dark:bg-blue-500/15 dark:text-blue-100",
  agent: "border-green-300 bg-green-50 text-green-900 dark:border-green-400/40 dark:bg-green-500/15 dark:text-green-100",
  decide: "border-orange-300 bg-orange-50 text-orange-900 dark:border-orange-400/40 dark:bg-orange-500/15 dark:text-orange-100",
  wait: "border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-400/40 dark:bg-slate-500/15 dark:text-slate-200",
};

type Status = "todo" | "on" | "done";
const Dot = ({ s }: { s: Status }) => (
  <span
    aria-hidden="true"
    className={`inline-block h-2.5 w-2.5 flex-none rounded-full ${
      s === "done" ? "bg-green-600" : s === "on" ? "bg-orange-500 motion-safe:animate-pulse" : "border border-current opacity-50"
    }`}
  />
);
const STATUS_TEXT: Record<Status, string> = { todo: "עוד לא", on: "עכשיו", done: "הושלם" };

export const DecisionDemo = () => {
  const [task, setTask] = useState(0);
  const [phase, setPhase] = useState<Phase>("work");
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fixing, setFixing] = useState(false);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [readCount, setReadCount] = useState(0);
  const [decisions, setDecisions] = useState(0);
  const [outcome, setOutcome] = useState<"ok" | "no" | null>(null);
  const [finished, setFinished] = useState(false);
  const reduce = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const focusCard = useRef(false);

  useEffect(() => {
    reduce.current = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const t = TASKS[task];
  const flags: Flags = Object.fromEntries(lessons.map((l) => [l.id, true]));

  // הסוכן "עובד": השלבים מתמלאים אחד אחרי השני, עד שהמשימה נעצרת להחלטה שלך.
  useEffect(() => {
    if (phase !== "work" || paused) return;
    const total = fixing ? 1 : t.steps.length;
    if (reduce.current) {
      setStep(total);
      setPhase("decide");
      setFixing(false);
      return;
    }
    const id = window.setTimeout(() => {
      if (step + 1 >= total) {
        setStep(total);
        setPhase("decide");
        setFixing(false);
      } else setStep(step + 1);
    }, STEP_MS);
    return () => clearTimeout(id);
  }, [phase, paused, step, fixing, t.steps.length]);

  useEffect(() => {
    if (phase === "decide" && focusCard.current) {
      focusCard.current = false;
      cardRef.current?.focus();
    }
    if (phase === "done") nextRef.current?.focus();
  }, [phase]);

  const addLesson = (id: LessonId, text: string) =>
    setLessons((ls) => (ls.some((l) => l.id === id) ? ls : [...ls, { id, text }]));

  const decide = (kind: "ok" | "no") => {
    setDecisions((d) => d + 1);
    if (kind === "ok") addLesson(`ok-${task}`, APPROVE_LESSON[task]);
    else addLesson(`no-${task}`, REJECT_LESSON[task]);
    setOutcome(kind);
    setPhase("done");
  };

  const applyFix = (fix: Fix) => {
    setDecisions((d) => d + 1);
    addLesson(fix.lesson, LESSON_TEXT[fix.lesson]);
    setFixing(true);
    setStep(0);
    focusCard.current = true;
    setPhase("work");
  };

  const next = () => {
    if (task + 1 >= TASKS.length) {
      setFinished(true);
      return;
    }
    setReadCount(lessons.length);
    setTask(task + 1);
    setStep(0);
    setOutcome(null);
    setPhase("work");
  };

  const restart = () => {
    setTask(0);
    setStep(0);
    setPhase("work");
    setFixing(false);
    setLessons([]);
    setReadCount(0);
    setDecisions(0);
    setOutcome(null);
    setFinished(false);
    setPaused(false);
  };

  const lines = t.build(flags);
  const agentStatus: Status = phase === "work" ? "on" : "done";
  const decideStatus: Status = phase === "decide" || phase === "fix" ? "on" : phase === "done" ? "done" : "todo";
  const waitStatus: Status = outcome === "ok" ? "done" : "todo";
  const flow = [
    { key: "you", who: "אתה", label: t.ask, s: "done" as Status },
    { key: "agent", who: "הסוכן", label: fixing ? "מתקן לפי ההערה שלך" : "עובד על זה", s: agentStatus },
    { key: "decide", who: "ההחלטה שלך", label: "אשר · תקן · דחה", s: decideStatus },
    { key: "wait", who: "ממתין ל" + t.wait, label: outcome === "no" ? "לא נשלח" : outcome === "ok" ? "קיבל" : "רק אחרי אישורך", s: waitStatus },
  ] as const;

  const live =
    phase === "work"
      ? fixing
        ? "הסוכן מתקן לפי ההחלטה שלך"
        : `הסוכן: ${t.steps[Math.min(step, t.steps.length - 1)]}`
      : phase === "decide"
        ? "המשימה מחכה להחלטה שלך"
        : phase === "fix"
          ? "בחר מה לתקן"
          : outcome === "ok"
            ? `${t.sent} (בהמחשה בלבד)`
            : "נסגר. לא נעשה כלום בלי אישורך";

  return (
    <section
      className={`agent-demo !mt-0 text-right ${paused ? "paused" : ""}`}
      aria-labelledby="decision-demo-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="decision-demo-title" className="font-display text-2xl md:text-3xl font-bold text-foreground">
          אתה מחליט, <span className="text-accent-text">הסוכן לומד</span>
        </h2>
        <span className="rounded-full border border-dashed border-border px-3 py-1 text-xs font-semibold text-muted-foreground">
          המחשה: נתוני דמה, שום דבר לא נשלח
        </span>
      </div>

      {/* מקרא */}
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="מקרא צבעים">
        {[
          ["bg-blue-500", "אתה"],
          ["bg-green-600", "הסוכן (אוטומטי)"],
          ["bg-orange-500", "ההחלטה שלך"],
          ["bg-slate-400", "ממתין לגורם חיצוני"],
        ].map(([c, l]) => (
          <li key={l} className="inline-flex items-center gap-1.5">
            <i className={`inline-block h-3 w-3 rounded-sm ${c}`} aria-hidden="true" />
            {l}
          </li>
        ))}
      </ul>

      {/* משימות */}
      <ol className="mt-4 flex flex-wrap gap-1.5 text-xs" aria-label="משימות בדמו">
        {TASKS.map((x, i) => (
          <li
            key={x.tab}
            aria-current={i === task && !finished ? "step" : undefined}
            className={`rounded-full px-2.5 py-1 font-semibold ${
              i === task && !finished
                ? "bg-primary text-primary-foreground"
                : i < task || finished
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground"
            }`}
          >
            {i < task || finished ? <Check className="me-1 inline h-3 w-3" aria-label="הושלם" /> : `${i + 1}. `}
            {x.tab}
          </li>
        ))}
      </ol>

      {finished ? (
        <div className="mt-6 rounded-2xl border border-border bg-[hsl(var(--surface-2))] p-6 text-center">
          <p className="text-lg font-bold text-foreground">ככה זה עובד: הסוכן עושה, אתה מחליט, והוא לומד ממך.</p>
          <p className="mt-1 text-sm text-muted-foreground">שום דבר לא יצא בלי האישור שלך.</p>
          <h3 className="font-display mt-5 text-2xl md:text-3xl font-bold text-foreground">רוצה מערכת כזו לעסק שלך?</h3>
          <div className="mt-4 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl("ai")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 text-base font-bold text-navy-950 hover:brightness-105"
              style={{ background: "var(--gradient-button)" }}
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              דברו איתי בוואטסאפ
            </a>
            <button type="button" onClick={restart} className="agent-pause justify-center !min-h-12 !px-5 !text-sm">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              התחל מחדש
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* המצב */}
          <div className="mt-5 border-s-4 border-accent ps-4">
            <p className="text-xs font-bold text-muted-foreground">המצב</p>
            <p className="font-display mt-1 text-xl md:text-2xl font-medium leading-snug text-foreground">{t.scene}</p>
          </div>

          {/* תרשים זרימה */}
          <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="שלבי המשימה">
            {flow.map((n) => (
              <li key={n.key} className={`flex min-w-0 flex-col gap-1 rounded-xl border p-2.5 ${COLORS[n.key]}`}>
                <span className="flex items-center gap-1.5 text-xs font-bold">
                  <Dot s={n.s} />
                  {n.who}
                  <span className="sr-only"> ({STATUS_TEXT[n.s]})</span>
                </span>
                <span className="text-xs leading-snug opacity-90">{n.label}</span>
              </li>
            ))}
          </ol>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-muted-foreground">
              {readCount > 0 ? `הסוכן קרא ${readCount} לקחים לפני שהתחיל` : "משימה ראשונה: עוד אין לקחים"}
            </span>
            <button type="button" className="agent-pause" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
              {paused ? <><Play className="h-3.5 w-3.5" aria-hidden="true" />הפעלה</> : <><Pause className="h-3.5 w-3.5" aria-hidden="true" />עצירה</>}
            </button>
          </div>

          {/* שלבי הסוכן */}
          <ul className="mt-3 space-y-1.5 text-sm">
            {t.steps.map((s, i) => {
              const done = fixing || phase !== "work" || i < step;
              const on = !fixing && phase === "work" && i === step;
              return (
                <li key={s} className={`flex items-center gap-2 ${done || on ? "text-foreground" : "text-muted-foreground"}`}>
                  <span
                    aria-hidden="true"
                    className={`grid h-5 w-5 flex-none place-items-center rounded-full text-[0.7rem] font-bold ${
                      done ? "bg-green-600 text-white" : on ? "bg-green-100 text-green-800 ring-2 ring-green-500 motion-safe:animate-pulse dark:bg-green-500/20 dark:text-green-100" : "border border-border"
                    }`}
                  >
                    {done ? <Check className="h-3 w-3" /> : ""}
                  </span>
                  {s}
                  <span className="sr-only"> ({done ? "הושלם" : on ? "עכשיו" : "עוד לא"})</span>
                </li>
              );
            })}
          </ul>

          <p className="sr-only" aria-live="polite" role="status">{live}</p>

          {/* כרטיס תוצאה + החלטה */}
          {phase !== "work" && (
            <div
              ref={cardRef}
              tabIndex={-1}
              className="mt-4 rounded-2xl border-2 border-accent/60 bg-background p-5 outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`${t.title}: ההחלטה שלך`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-foreground">{t.title}</h3>
                <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-bold text-foreground">
                  {phase === "done" ? (outcome === "ok" ? "אושר על ידך" : "נדחה על ידך") : "טיוטה · ממתינה להחלטה שלך"}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-foreground">
                {lines.map((l) => (
                  <li key={l.text} className="break-words">
                    {l.text}
                    {l.by && (
                      <span className="ms-1.5 inline-block rounded-full bg-green-100 px-2 py-0.5 text-[0.7rem] font-semibold text-green-900 dark:bg-green-500/20 dark:text-green-100">
                        לפי לקח
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              {phase === "decide" && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <button type="button" onClick={() => decide("ok")} className="min-h-12 rounded-xl bg-green-700 px-2 text-sm font-bold text-white hover:bg-green-800">
                    <Check className="me-1 inline h-4 w-4" aria-hidden="true" />אשר
                  </button>
                  <button type="button" onClick={() => setPhase("fix")} className="min-h-12 rounded-xl border-2 border-accent px-2 text-sm font-bold text-foreground hover:bg-accent/10">
                    <PenLine className="me-1 inline h-4 w-4" aria-hidden="true" />תקן
                  </button>
                  <button type="button" onClick={() => decide("no")} className="min-h-12 rounded-xl border border-border px-2 text-sm font-bold text-foreground hover:bg-muted">
                    <X className="me-1 inline h-4 w-4" aria-hidden="true" />דחה
                  </button>
                </div>
              )}

              {phase === "fix" && (
                <div className="mt-4" role="group" aria-label="מה לתקן?">
                  <p className="text-sm font-semibold text-foreground">מה לתקן?</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {t.fixes.map((f) => (
                      <button key={f.label} type="button" onClick={() => applyFix(f)} className="agent-pill !min-h-11 !text-sm">
                        {f.label}
                      </button>
                    ))}
                    <button type="button" onClick={() => setPhase("decide")} className="min-h-11 px-3 text-sm text-muted-foreground underline">
                      ביטול
                    </button>
                  </div>
                </div>
              )}

              {phase === "done" && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className={`text-sm font-bold ${outcome === "ok" ? "text-green-800 dark:text-green-200" : "text-foreground"}`}>
                    {outcome === "ok" ? `${t.sent} (בהמחשה בלבד)` : "נסגר. לא נעשה כלום בלי אישורך"}
                    {outcome === "ok" && <span className="mt-0.5 block font-medium text-muted-foreground">{t.gain}</span>}
                  </p>
                  <button
                    ref={nextRef}
                    type="button"
                    onClick={next}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary/90"
                  >
                    {task + 1 >= TASKS.length ? "לסיכום" : "למשימה הבאה"}
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* המוח של העסק */}
      <div className="mt-5 rounded-2xl border border-border bg-[hsl(var(--surface-2))] p-4">
        <h3 className="text-sm font-bold text-foreground">המוח של העסק</h3>
        {lessons.length === 0 ? (
          <p className="mt-1 text-xs text-muted-foreground">כל החלטה שלך תהפוך כאן ללקח, והסוכן יקרא אותו לפני המשימה הבאה.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2" aria-label="לקחים שהסוכן למד">
            {lessons.map((l) => (
              <li key={l.id} className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-semibold text-foreground">
                {l.text}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          החלטות: {decisions} · לקחים: {lessons.length} · דברים שיצאו בלי אישורך: 0
        </span>
        {!finished && (decisions > 0 || task > 0) && (
          <button type="button" onClick={restart} className="inline-flex min-h-11 items-center gap-1 font-semibold underline hover:text-foreground">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            התחל מחדש
          </button>
        )}
      </div>
    </section>
  );
};
