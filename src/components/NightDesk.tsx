import { Moon, Sun } from "lucide-react";
import { DrawCheck } from "@/components/DrawCheck";
import { useScene } from "@/hooks/use-scene";

type Card = { tag: string; title: string; chips: string[]; hot?: boolean };

/** הלילה עובר מימין לשמאל, ובכל שעה עוד משימה מסומנת. בבוקר הכול מוכן. */
export const NightDesk = ({ cards }: { cards: Card[] }) => {
  const { ref, cls } = useScene<HTMLDivElement>({ ms: 5000, threshold: 0.45 });
  return (
    <div ref={ref} className={`ai-desk night-desk mx-auto mt-14 max-w-[1060px] text-right ${cls}`} role="img" aria-label="המחשה: מה קורה במערכות העסק בלילה, עד הבוקר – גיבוי הושלם, עדכוני אבטחה הותקנו, מדפסת תוקנה מרחוק">
      <div className="flex items-center gap-5 px-1.5 pb-4 text-sm text-muted-foreground" aria-hidden="true">
        <b className="whitespace-nowrap font-semibold text-foreground">מצב המערכות הבוקר</b>
        <span className="ms-auto inline-flex items-center gap-2 text-muted-foreground">המחשה · נתוני דמה</span>
      </div>
      <div className="night-sky" aria-hidden="true">
        <span className="night-dark" />
        <span className="night-ride"><span className="night-orb"><Moon className="night-moon h-5 w-5" /><Sun className="night-sun h-5 w-5" /></span></span>
      </div>
      <div className="night-hours" aria-hidden="true"><span>22:00</span><span>07:30</span></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {cards.map((c, i) => (
          <div key={c.title} className={`ai-tile night-tile ${c.hot ? "ai-tile-hot" : ""} ${i >= 3 ? "hidden sm:flex" : "flex"}`} style={{ ["--i" as string]: i }}>
            <small><span className="night-box"><DrawCheck className="h-3 w-3" /></span>{c.tag}</small>
            <h3>{c.title}</h3>
            <div className="mt-auto flex flex-wrap gap-1.5">{c.chips.map((ch) => <span key={ch} className="ai-chip">{ch}</span>)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
