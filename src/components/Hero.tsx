import { Button } from "@/components/ui/button";
import { MessageCircle, AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { AgentDemo } from "@/components/AgentDemo";
import emblem from "@/assets/logo-emblem-192.webp";

const levels = [
  { t: "תמיכה טכנית", s: "מחשבים ומדפסות", href: "/support/" },
  { t: "תחזוקת IT", s: "גיבוי ואבטחה", href: "/it-maintenance/" },
  { t: "אוטומציות", s: "מסמכים ומלאי", href: "/ai-services/" },
  { t: "מערכות CRM", s: "לפי העסק", href: "/ai-services/" },
  { t: "סוכני AI", s: "משימות שלמות", href: "/ai-services/" },
];

export const Hero = () => {
  return (
    <section className="hero-light relative overflow-hidden">
      <div className="absolute inset-0 hero-light-grid" aria-hidden="true" />
      <div className="container relative z-10 px-4 pt-10 pb-16 md:pt-14 md:pb-24 text-center">
        <div className="hero-medal animate-fade-in" aria-hidden="true"><img src={emblem} alt="" width={96} height={96} /></div>
        <h1 className="animate-fade-in mx-auto max-w-[16ch] text-[2.4rem] leading-[1.06] sm:text-5xl lg:text-[4.2rem] font-extrabold tracking-tight text-foreground">
          אני מקדם את <span className="text-gradient-accent">כל העסק</span> שלכם דיגיטלית.
        </h1>
        <p className="animate-fade-in mx-auto mt-5 max-w-2xl text-lg md:text-xl leading-relaxed text-muted-foreground" style={{ animationDelay: "0.12s" }}>
          מהמחשב שלא נדלק בבוקר, <b className="text-foreground">ועד סוכני AI</b> שעובדים בשבילכם. ישירות מולי.
        </p>

        <nav className="hero-meter animate-fade-in" aria-label="מה אני עושה, מהבסיס ועד הסוכנים" style={{ animationDelay: "0.2s" }}>
          {levels.map((l) => (
            <Link key={l.t} to={l.href}>{l.t}<small>{l.s}</small></Link>
          ))}
        </nav>

        <div className="animate-fade-in mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3" style={{ animationDelay: "0.3s" }}>
          <Button asChild size="lg" className="btn-shine min-h-14 rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-110" style={{ background: "var(--gradient-button)" }}>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle className="ml-2 h-5 w-5" />ספרו לי על העסק</a>
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 text-sm">
          <a href={whatsappUrl("fault")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-muted-foreground hover:text-foreground">
            <AlertCircle className="h-4 w-4 text-accent-text" aria-hidden="true" /> יש לי תקלה עכשיו
          </a>
          <Link to="/diagnostics/" className="inline-flex min-h-11 items-center gap-1.5 text-muted-foreground hover:text-foreground">
            מאבחן תקלות חינמי <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <AgentDemo />
      </div>
    </section>
  );
};
