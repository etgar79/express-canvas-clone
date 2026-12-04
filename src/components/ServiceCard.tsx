import { type LucideIcon, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  question?: string;
  description: string;
  benefit?: string;
  href?: string;
  featured?: boolean;
  className?: string;
  delay?: number;
}

export const ServiceCard = ({ icon: Icon, title, question, description, benefit, href, featured, className = "", delay = 0 }: ServiceCardProps) => {
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <span className={`icon-tile h-14 w-14 ${featured ? "!bg-white/10 !border-white/15 !text-orange-300" : ""}`}>
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
        {href && (
          <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-x-1 ${featured ? "bg-white/10 text-white" : "bg-foreground/5 text-foreground/75"}`}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </div>
      <h3 className={`mt-6 text-xl md:text-2xl font-bold leading-tight ${featured ? "text-white" : "text-foreground"}`}>{title}</h3>
      {question && <p className={`mt-2 text-sm font-medium ${featured ? "text-orange-200/90" : "text-accent-text"}`}>{question}</p>}
      <p className={`mt-3 text-[15px] leading-relaxed flex-1 ${featured ? "text-white/70" : "text-foreground/75"}`}>{description}</p>
      {featured && (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="כלים שאני עובד איתם">
          {["ChatGPT", "Claude", "Gemini", "צ'אטבוטים", "אוטומציות", "CRM חכם"].map((t) => (
            <li key={t} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/80">{t}</li>
          ))}
        </ul>
      )}
      {benefit && (
        <div className={`mt-6 flex items-center gap-2 text-sm font-semibold ${featured ? "text-white" : "text-foreground"}`}>
          <CheckCircle2 className={`h-4 w-4 shrink-0 ${featured ? "text-orange-300" : "text-accent"}`} aria-hidden="true" />
          {benefit}
        </div>
      )}
    </>
  );

  const base = `group reveal relative flex flex-col rounded-3xl p-6 md:p-7 overflow-hidden ${
    featured ? "section-dark border border-white/10 shadow-xl shadow-navy-950/20" : "bg-card border border-border card-lift"
  } ${className}`;
  const style = { ["--reveal-delay" as string]: `${delay}ms` };

  return href ? (
    <Link to={href} className={base} style={style}>
      {body}
    </Link>
  ) : (
    <div className={base} style={style}>
      {body}
    </div>
  );
};
