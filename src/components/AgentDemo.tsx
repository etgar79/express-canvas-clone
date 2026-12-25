import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, Pause, Play } from "lucide-react";
import { LikeOnce } from "@/components/LogoMark";
import { useStill } from "@/lib/motion";
import { DrawCheck } from "@/components/DrawCheck";

// המחשה בלבד: נתוני דמה, בלי AI אמיתי, בלי קריאות רשת ובלי נתוני לקוחות. שום דבר לא נשלח באמת.
type Task = { tab: string; who: string; scene: string; steps: string[]; result: [string, string]; approval?: boolean };

const TASKS: Task[] = [
  { tab: "הצעת מחיר", who: "מכירות", scene: "אתם בפגישה אצל לקוח. בינתיים נכנס מייל עם בקשה להצעת מחיר.", steps: ["המייל נקרא", "הלקוח נמצא", "המלאי נבדק", "קובץ PDF הופק", "מחכה לאישורכם"], result: ["הצעת מחיר מוכנה · ", "₪14,870"], approval: true },
  { tab: "ליד מפייסבוק", who: "שיווק", scene: "מישהו השאיר פרטים במודעה בשמונה בערב, כשהמשרד כבר סגור.", steps: ["הליד נכנס", "נשמר ב-CRM", "וואטסאפ נשלח", "פגישה נקבעה", "תזכורת ביומן"], result: ["פגישה נקבעה ", "ליום ג׳ 10:00"] },
  { tab: "תורים בוואטסאפ", who: "שירות לקוחות", scene: "לקוחה כותבת בוואטסאפ ומבקשת תור, בזמן שאתם עם לקוח אחר.", steps: ["ההודעה נכנסה", "היומן נבדק", "תור הוצע", "הלקוחה אישרה", "תזכורת יום קודם"], result: ["תור נקבע ", "בלי להרים טלפון"] },
  { tab: "סיכום פגישה", who: "ניהול", scene: "ישיבת צוות של שעה הסתיימה, ואף אחד לא רשם מה סוכם.", steps: ["ההקלטה נקלטה", "תומללה", "סוכמה", "3 משימות נפתחו", "נשלח לצוות"], result: ["כל אחד יודע ", "מה עליו לעשות"] },
  { tab: "הזמנת מלאי", who: "רכש", scene: "סוף השבוע מתקרב, והמדפים מתרוקנים בלי שמישהו שם לב.", steps: ["המלאי נבדק", "4 פריטים חסרים", "מחירים הושוו", "הזמנה הוכנה", "מחכה לאישורכם"], result: ["הזמנה לספק מוכנה · ", "₪3,420"], approval: true },
  { tab: "גבייה", who: "כספים", scene: "שש חשבוניות פתוחות, ולא נעים להתקשר ולהזכיר.", steps: ["חשבוניות פתוחות", "6 באיחור", "תזכורת נשלחה", "4 שילמו", "דוח אליכם"], result: ["", "4 מתוך 6 שילמו השבוע"] },
  { tab: "דוח בוקר", who: "ניהול", scene: "שבע וחצי בבוקר, קפה ראשון, עוד לפני שפותחים את המחשב.", steps: ["מכירות אתמול", "פניות פתוחות", "מלאי קריטי", "משימות היום", "נשלח ב-07:30"], result: ["כל העסק ", "בהודעה אחת"] },
  { tab: "חידוש חוזים", who: "משרד", scene: "חוזה שירות מתחדש בחודש הבא, והתאריך קבור בקובץ ישן.", steps: ["החוזים נסרקו", "התאריכים זוהו", "2 בחודש הבא", "טיוטה הוכנה", "תזכורת אליכם"], result: ["אף חידוש ", "לא מתפספס"] },
  { tab: "השרת מתמלא", who: "IT", scene: "הדיסק בשרת כמעט מלא, ואתם באמצע יום עבודה רגיל.", steps: ["דיסק 91%", "112GB ישנים", "עברו לארכיון", "הגיבוי נבדק", "דוח נשלח"], result: ["השרת ירד ל-", "58%"] },
  { tab: "סגירת חודש", who: "הנהלת חשבונות", scene: "סוף החודש, ורואה החשבון מחכה לחשבוניות.", steps: ["47 חשבוניות", "נקלטו", "הותאמו לבנק", "3 חסרות", "התיקייה מוכנה"], result: ["נובמבר ", "מוכן לרואה החשבון"] },
];

const STEP_MS = 800;

export const AgentDemo = () => {
  const [task, setTask] = useState(0);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [approved, setApproved] = useState(false);
  const still = useStill();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (still || paused || approved) { setStep(5); return; }
    setStep(0);
    const timers: number[] = [];
    for (let k = 1; k <= 5; k++) timers.push(window.setTimeout(() => setStep(k), 250 + k * STEP_MS));
    if (auto) timers.push(window.setTimeout(() => setTask((t) => (t + 1) % TASKS.length), 250 + 6 * STEP_MS + 2200));
    return () => timers.forEach(clearTimeout);
  }, [task, auto, paused, approved, still]);

  const pick = (i: number) => { setAuto(false); setPaused(false); setApproved(false); setTask(i); };
  // הדגמה בלבד: שום דבר לא נשלח. האישור גם עוצר את ההחלפה האוטומטית.
  const approve = () => { setAuto(false); setApproved(true); };
  // בעברית (RTL) חץ שמאלה מתקדם ללשונית הבאה.
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = TASKS.length;
    const to = e.key === "ArrowLeft" ? (i + 1) % n : e.key === "ArrowRight" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    pick(to);
    tabs.current[to]?.focus();
  };

  const t = TASKS[task];
  const done = step >= 5;
  return (
    <section className={`agent-demo !mt-0 !max-w-none text-right ${paused ? "paused" : ""}`} aria-labelledby="agent-demo-title">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="agent-demo-title" className="font-display text-2xl md:text-4xl font-bold text-foreground">
            מה הייתם רוצים <span className="text-accent-text">שיקרה לבד?</span>
          </h2>
          <p className="mt-2 text-base text-muted-foreground">בחרו מצב מוכר מהעסק, וראו מה מחכה לכם בסופו.</p>
        </div>
        <span className="rounded-full border border-dashed border-border px-3 py-1 text-xs font-semibold text-muted-foreground">המחשה · נתוני דמה</span>
      </div>

      <div className="agent-pills !justify-start" role="tablist" aria-label="מצבים לדוגמה">
        {TASKS.map((x, i) => (
          <button
            key={x.tab}
            ref={(el) => { tabs.current[i] = el; }}
            id={`agent-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === task}
            aria-controls="agent-demo-panel"
            tabIndex={i === task ? 0 : -1}
            className="agent-pill"
            onClick={() => pick(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {x.tab}
          </button>
        ))}
      </div>

      <div id="agent-demo-panel" role="tabpanel" aria-labelledby={`agent-tab-${task}`} className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr_1.05fr] lg:gap-8">
        <div>
          <h3 className="text-sm font-bold text-muted-foreground">המצב</h3>
          <p className="font-display mt-2 text-xl md:text-2xl font-medium leading-snug text-foreground">{t.scene}</p>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-muted-foreground">מה הסוכן עושה · סוכן {t.who}</h3>
            <button type="button" className="agent-pause" aria-pressed={paused} onClick={() => { setApproved(false); setPaused((p) => !p); }}>
              {paused ? <><Play className="h-3.5 w-3.5" aria-hidden="true" />הפעלה</> : <><Pause className="h-3.5 w-3.5" aria-hidden="true" />עצירה</>}
            </button>
          </div>
          <ol className="mt-3 space-y-2 text-[15px] font-medium">
            {t.steps.map((label, j) => (
              <li key={label} className={`demo-step ${j < step ? "done" : j === step ? "on" : ""}`}>
                <span className="demo-step-mark" aria-hidden="true">{j < step ? <Check className="h-3.5 w-3.5" /> : j + 1}</span>
                <span>{label}<span className="sr-only">{j < step ? " (הושלם)" : j === step ? " (עכשיו)" : ""}</span></span>
              </li>
            ))}
          </ol>
        </div>

        <div className={`demo-result rounded-2xl border-2 border-border bg-background p-5 ${done ? "on" : ""}`} aria-live={auto || approved ? "off" : "polite"} aria-atomic="true">
          <h3 className="text-sm font-bold text-muted-foreground">מה מחכה לכם</h3>
          {done ? (
            <>
              <p className="mt-2 text-xl md:text-2xl font-bold leading-snug text-foreground">{t.result[0]}<span className="text-accent-text">{t.result[1]}</span></p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t.approval ? "שום דבר לא יוצא לפני שאתם מאשרים. פותחים, עוברים, ומחליטים." : "אתם מקבלים עדכון קצר, וממשיכים במה שחשוב לכם."}
              </p>
              {t.approval && (
                <div className="mt-4 flex min-h-[4.5rem] items-center gap-4">
                  <button type="button" className={`demo-approve ${approved ? "is-ok" : ""}`} aria-disabled={approved} onClick={approved ? undefined : approve}>
                    {approved && <DrawCheck className="h-5 w-5" />}
                    {approved ? "אושר (הדגמה)" : "אישור (הדגמה)"}
                  </button>
                  {approved && <LikeOnce className="w-[4.5rem]" />}
                </div>
              )}
            </>
          ) : (
            <p className="mt-2 text-base text-muted-foreground">הסוכן עובד על זה…</p>
          )}
        </div>
      </div>

      <p className="sr-only" role="status">{approved ? "אושר, בהדגמה בלבד. שום דבר לא נשלח." : ""}</p>
      <p className="mt-5 text-xs text-muted-foreground">
        המחשה בלבד, עם נתוני דמה: שום הודעה לא נשלחת ושום מערכת לא מופעלת כאן. אצלכם הסוכן נבנה על הכלים של העסק ועוצר לאישור שלכם.
      </p>
    </section>
  );
};
