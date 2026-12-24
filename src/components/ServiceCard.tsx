import { type LucideIcon, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  question?: string;
  description: string;
  benefit?: string;
  href?: string;
  className?: string;
  delay?: number;
}

export const ServiceCard = ({ icon: Icon, title, question, description, benefit, href, className = "", delay = 0 }: ServiceCardProps) => (
  <article
    className={`group reveal relative flex flex-col rounded-2xl border border-border bg-card p-6 md:p-7 ${href ? "card-lift" : ""} ${className}`}
    style={{ ["--reveal-delay" as string]: `${delay}ms` }}
  >
    <span className="icon-tile h-12 w-12" aria-hidden="true">
      <Icon className="h-6 w-6" />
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
