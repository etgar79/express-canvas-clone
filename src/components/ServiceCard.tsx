import { useEffect, useState, type ReactNode } from "react";
import { type LucideIcon, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export type IconMove = "check" | "wrench" | "windows" | "bulb" | "nod" | "join";

// קווים שנוספים לאייקון רק כדי שיהיה מה לצייר
const EXTRA: Partial<Record<IconMove, ReactNode>> = {
  check: <path className="draw-line" pathLength={1} d="m8.5 10 2.5 2.5 4.5-5" />,
  bulb: <path className="draw-line" pathLength={1} d="m9.5 9 1.25 2L12 9l1.25 2 1.25-2" />,
};

interface ServiceCardProps {
  icon: LucideIcon;
  /** הפעולה הקטנה של האייקון: פעם אחת בכניסה למסך, ושוב במעבר עכבר או בפוקוס. */
  move?: IconMove;
  title: string;
  question?: string;
  description: string;
  benefit?: string;
  href?: string;
  className?: string;
  delay?: number;
  /** האייקון מחכה לאות שמגיע מהלוגו: כל שינוי במספר מפעיל אותו פעם אחת. */
  cue?: number;
}

export const ServiceCard = ({ icon: Icon, move, title, question, description, benefit, href, className = "", delay = 0, cue }: ServiceCardProps) => {
  const [again, setAgain] = useState(0); // מפתח חדש מנגן את האייקון מההתחלה
  const replay = () => setAgain((n) => n + 1);
  useEffect(() => { if (cue) setAgain((n) => n + 1); }, [cue]);
  return (
  <article
    onPointerEnter={(e) => { if (e.pointerType === "mouse") replay(); }}
    onFocus={replay}
    className={`group reveal relative flex flex-col rounded-2xl border border-border bg-card p-6 md:p-7 ${href ? "card-lift" : ""} ${className}`}
    style={{ ["--reveal-delay" as string]: `${delay}ms` }}
  >
    <span className="icon-tile relative h-12 w-12" aria-hidden="true">
      {!!cue && <i key={cue} className="tile-ring" />}
      <Icon key={again} className={`h-6 w-6 ${move ? `move-${move}` : ""} ${again ? "is-again" : cue !== undefined ? "is-hold" : ""}`}>{move && EXTRA[move]}</Icon>
    </span>
    {question && <p className="mt-6 text-sm font-semibold text-accent-text">{question}</p>}
    <h3 className="mt-1.5 text-xl md:text-2xl font-bold leading-tight text-foreground">{title}</h3>
    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">{description}</p>
    {benefit && <p className="mt-5 border-t border-border pt-4 text-sm font-semibold text-foreground">{benefit}</p>}
    {href && (
      <Link to={href} className="stretched-link mt-3 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-bold text-primary dark:text-foreground">
        לפרטים<span className="sr-only"> על {title}</span>
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
      </Link>
    )}
  </article>
);
};
