import { MessageCircle, Search, Wrench, LineChart, Lock, Eye, UserRound, FileCheck2 } from "lucide-react";

const STEPS = [
  { icon: MessageCircle, title: "שולחים הודעה", text: "וואטסאפ, טלפון או מייל. מספרים לי מה קורה, בלי מונחים טכניים." },
  { icon: Search, title: "אבחון מהיר", text: "מתחבר מרחוק או מגיע אליכם, ומבין בדיוק מה הבעיה ומה הפתרון." },
  { icon: Wrench, title: "פתרון", text: "מתקן, מקים או מטמיע – ומסביר מה עשיתי ולמה, בשפה פשוטה." },
  { icon: LineChart, title: "ליווי שוטף", text: "ניטור, עדכונים וגיבויים שרצים ברקע, כדי שהתקלה הבאה לא תגיע." },
];

const TRUST = [
  { icon: UserRound, title: "אדם אחד, אחריות אחת", text: "אתם עובדים ישירות מולי – לא מוקד, לא כרטיס, לא העברות." },
  { icon: Eye, title: "שקיפות מלאה", text: "בתמיכה מרחוק אתם רואים כל מה שאני עושה ויכולים לנתק בכל רגע." },
  { icon: Lock, title: "חיבור מוצפן", text: "חיבור מוצפן, רק באישורכם, וכל פעולה מתועדת." },
  { icon: FileCheck2, title: "פרטיות ונגישות", text: "מדיניות פרטיות והצהרת נגישות מלאות – כי אמון מתחיל בפרטים הקטנים." },
];

export const Process = () => (
  <section id="process" className="section-dark relative overflow-hidden py-20 md:py-28">
    <div className="absolute inset-0 grid-dark opacity-60" aria-hidden="true" />
    <div className="container relative z-10 px-4">
      <div className="reveal max-w-3xl mx-auto text-center mb-14 md:mb-16">
        <span className="eyebrow mb-5">איך זה עובד</span>
        <h2 className="text-4xl md:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-white">
          מהודעה אחת <span className="text-gradient-accent">לראש שקט</span>
        </h2>
        <p className="mt-5 text-lg text-white/65">ארבעה צעדים פשוטים, ואתם חוזרים לעבוד.</p>
      </div>

      <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="hidden lg:block absolute top-9 right-[12%] left-[12%] h-px bg-gradient-to-l from-orange-400/0 via-orange-400/50 to-orange-400/0" aria-hidden="true" />
        {STEPS.map((s, i) => (
          <li key={s.title} className="reveal relative glass rounded-3xl p-6" style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}>
            <div className="flex items-center gap-3">
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl text-navy-950 shadow-lg shadow-orange-500/30" style={{ background: "var(--gradient-button)" }}>
                <s.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold text-orange-300 tabular-nums" dir="ltr">0{i + 1}</span>
            </div>
            <h3 className="mt-5 text-xl font-bold text-white">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 md:mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map((t, i) => (
          <div key={t.title} className="reveal flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5" style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
            <t.icon className="h-6 w-6 shrink-0 text-orange-300 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-white">{t.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">{t.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
