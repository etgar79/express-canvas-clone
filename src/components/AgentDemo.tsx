import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// המחשה בלבד: נתוני דמה, בלי AI אמיתי ובלי נתוני לקוחות.
type Task = { tab: string; who: string; steps: [string, string][]; result: [string, string] };

const TASKS: Task[] = [
  { tab: "📄 הצעת מחיר", who: "מכירות", steps: [["✉", "מייל נקרא"], ["◉", "לקוח נמצא"], ["▤", "מלאי נבדק"], ["▦", "PDF הופק"], ["✓", "מחכה לאישורך"]], result: ["הצעת מחיר מוכנה · ", "₪14,870"] },
  { tab: "🎯 ליד מפייסבוק", who: "שיווק", steps: [["◎", "ליד נכנס"], ["◉", "נשמר ב-CRM"], ["💬", "וואטסאפ נשלח"], ["📅", "פגישה נקבעה"], ["🔔", "תזכורת ביומן"]], result: ["פגישה נקבעה ", "ליום ג׳ 10:00"] },
  { tab: "💬 תורים בוואטסאפ", who: "שירות לקוחות", steps: [["💬", "הודעה נכנסה"], ["📅", "יומן נבדק"], ["🕘", "תור הוצע"], ["✓", "הלקוח אישר"], ["🔔", "תזכורת יום קודם"]], result: ["תור נקבע ", "בלי להרים טלפון"] },
  { tab: "🎙 סיכום פגישה", who: "ניהול", steps: [["🎙", "הקלטה נקלטה"], ["≡", "תומללה"], ["✎", "סוכמה"], ["☑", "3 משימות נפתחו"], ["👥", "נשלח לצוות"]], result: ["כל אחד יודע ", "מה עליו לעשות"] },
  { tab: "📦 הזמנת מלאי", who: "רכש", steps: [["▤", "מלאי נבדק"], ["!", "4 פריטים חסרים"], ["⚖", "מחירים הושוו"], ["▦", "הזמנה הוכנה"], ["✓", "מחכה לאישורך"]], result: ["הזמנה לספק מוכנה · ", "₪3,420"] },
  { tab: "💰 גבייה", who: "כספים", steps: [["▦", "חשבוניות פתוחות"], ["⏰", "6 באיחור"], ["💬", "תזכורת נשלחה"], ["₪", "4 שילמו"], ["≡", "דוח אליך"]], result: ["", "4 מתוך 6 שילמו השבוע"] },
  { tab: "☀️ דוח בוקר", who: "ניהול", steps: [["₪", "מכירות אתמול"], ["✉", "פניות פתוחות"], ["▤", "מלאי קריטי"], ["☑", "משימות היום"], ["💬", "נשלח 07:30"]], result: ["כל העסק ", "בהודעה אחת"] },
  { tab: "📑 חידוש חוזים", who: "משרד", steps: [["▦", "חוזים נסרקו"], ["📅", "תאריכים זוהו"], ["!", "2 בחודש הבא"], ["✎", "טיוטה הוכנה"], ["🔔", "תזכורת אליך"]], result: ["אף חידוש ", "לא מתפספס"] },
  { tab: "🖥 השרת מתמלא", who: "IT", steps: [["▣", "דיסק 91%"], ["▧", "112GB ישנים"], ["☁", "עברו לארכיון"], ["⟲", "גיבוי נבדק"], ["≡", "דוח נשלח"]], result: ["השרת ירד ל-", "58%"] },
  { tab: "📊 סגירת חודש", who: "הנהלת חשבונות", steps: [["✉", "47 חשבוניות"], ["⌁", "נקלטו"], ["₪", "הותאמו לבנק"], ["!", "3 חסרות"], ["▲", "תיקייה מוכנה"]], result: ["נובמבר ", "מוכן לרואה החשבון"] },
];

const STEP_MS = 800;

export const AgentDemo = () => {
  const [task, setTask] = useState(0);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) setStep(5);
  }, []);

  useEffect(() => {
    if (reduce.current || paused) { setStep(5); return; }
    setStep(0);
    const timers: number[] = [];
    for (let k = 1; k <= 5; k++) timers.push(window.setTimeout(() => setStep(k), 250 + k * STEP_MS));
    if (auto) timers.push(window.setTimeout(() => setTask((t) => (t + 1) % TASKS.length), 250 + 6 * STEP_MS + 2200));
    return () => timers.forEach(clearTimeout);
  }, [task, auto, paused]);

  const t = TASKS[task];
  return (
    <section className={`agent-demo ${paused ? "paused" : ""}`} aria-label="המחשה: מה סוכן AI יכול לעשות בעסק">
      <h2 className="text-xl md:text-2xl font-extrabold text-foreground">
        מה הייתם רוצים <span className="text-accent-text">שיקרה לבד?</span>
      </h2>
      <p className="mt-1 text-sm md:text-base text-muted-foreground">לחצו על משימה ותראו סוכן AI עושה אותה</p>
      <div className="agent-pills" role="tablist" aria-label="משימות לדוגמה">
        {TASKS.map((x, i) => (
          <button key={x.tab} type="button" role="tab" aria-selected={i === task} className="agent-pill" onClick={() => { setAuto(false); setPaused(false); setTask(i); }}>
            {x.tab}
          </button>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <span className="agent-who !mt-0">סוכן {t.who}</span>
        <button type="button" className="agent-pause" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? <><Play className="h-3.5 w-3.5" aria-hidden="true" />הפעלה</> : <><Pause className="h-3.5 w-3.5" aria-hidden="true" />עצירה</>}
        </button>
      </div>
      <ol className="agent-track" aria-live={auto ? "off" : "polite"}>
        <i className="agent-fill" style={{ width: `${(Math.min(step, 4) / 4) * 80}%` }} aria-hidden="true" />
        {t.steps.map(([icon, label], j) => (
          <li key={label} className={`agent-node ${j < step ? "done" : j === step ? "on" : ""}`}>
            <span className="agent-ic" aria-hidden="true">{icon}</span>
            <span className="agent-lb">{label}</span>
          </li>
        ))}
      </ol>
      <div className={`agent-res ${step >= 5 ? "on" : ""}`}>✓ {t.result[0]}<b>{t.result[1]}</b></div>
      <span className="mt-3 block text-xs text-muted-foreground">המחשה · אצלכם הסוכן נבנה על הכלים של העסק ועוצר לאישור שלכם</span>
    </section>
  );
};
