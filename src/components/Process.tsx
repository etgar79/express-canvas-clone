const STEPS = [
  { title: "שולחים הודעה", text: "וואטסאפ, טלפון או מייל. מספרים לי מה קורה, בלי מונחים טכניים." },
  { title: "אבחון מהיר", text: "מתחבר מרחוק או מגיע אליכם, ומבין בדיוק מה הבעיה ומה הפתרון." },
  { title: "פתרון", text: "מתקן, מקים או מטמיע – ומסביר מה עשיתי ולמה, בשפה פשוטה." },
  { title: "ליווי שוטף", text: "ניטור, עדכונים וגיבויים שרצים ברקע, כדי שהתקלה הבאה לא תגיע." },
];

const TRUST = [
  { title: "אדם אחד, אחריות אחת", text: "אתם עובדים ישירות מולי – לא מוקד, לא כרטיס, לא העברות." },
  { title: "שקיפות מלאה", text: "בתמיכה מרחוק אתם רואים כל מה שאני עושה ויכולים לנתק בכל רגע." },
  { title: "חיבור מוצפן", text: "חיבור מוצפן, רק באישורכם, וכל פעולה מתועדת." },
  { title: "פרטיות ונגישות", text: "מדיניות פרטיות והצהרת נגישות מלאות – כי אמון מתחיל בפרטים הקטנים." },
];

export const Process = () => (
  <section id="process" className="bg-[hsl(var(--surface-2))] py-16 md:py-24">
    <div className="container px-4">
      <div className="reveal max-w-3xl mb-10 md:mb-14">
        <p className="eyebrow">איך זה עובד</p>
        <h2 className="font-display mt-4 text-4xl md:text-[3.25rem] font-bold leading-[1.1] text-foreground">
          מהודעה אחת <span className="text-accent-text">לראש שקט</span>
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">ארבעה צעדים פשוטים, ואתם חוזרים לעבוד.</p>
      </div>

      <ol className="grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="reveal border-t-2 border-primary/25 pt-5" style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}>
            <span className="font-display text-4xl font-medium text-accent-text tabular-nums" dir="ltr" aria-hidden="true">0{i + 1}</span>
            <h3 className="mt-3 text-xl font-bold text-foreground">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>

      <ul className="mt-14 md:mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map((t, i) => (
          <li key={t.title} className="reveal rounded-2xl border border-border bg-card p-5" style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
            <h3 className="font-bold text-foreground">{t.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
