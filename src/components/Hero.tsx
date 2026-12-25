import { ArrowLeft, Mail, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { whatsappUrl } from "@/lib/whatsapp.mjs";
import heroPhoto from "@/assets/people-hero.webp";

const levels = [
  { t: "תמיכה טכנית", s: "מחשבים ומדפסות", href: "/support/" },
  { t: "תחזוקת IT", s: "גיבוי ואבטחה", href: "/it-maintenance/" },
  { t: "אוטומציות", s: "מסמכים ומלאי", href: "/ai-services/" },
  { t: "מערכות CRM", s: "לפי העסק", href: "/ai-services/" },
  { t: "סוכני AI", s: "משימות שלמות", href: "/ai-services/" },
];

const pathCls =
  "group relative flex flex-col rounded-2xl border border-border bg-card p-5 md:p-6 card-lift focus-within:border-primary";
const subLinkCls =
  "relative z-10 inline-flex min-h-11 items-center text-sm font-semibold text-primary dark:text-foreground underline underline-offset-4 hover:text-foreground";

export const Hero = () => (
  <div className="bg-background">
    <div className="container px-4 pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          <p className="eyebrow">Tech Therapy · IT ו-AI לעסקים · פרדס חנה והסביבה</p>
          <h1 className="font-display mt-5 text-[2.6rem] leading-[1.08] sm:text-6xl lg:text-[4.4rem] font-bold text-foreground">
            טכנולוגיה שעובדת <span className="text-accent-text">בשבילך.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-muted-foreground">
            אנחנו מאמינים שטכנולוגיה במיטבה היא טכנולוגיה שמרגישה טבעית. לכן אנחנו הופכים מחשבים, אוטומציה ו-AI לפשוטים, חכמים ומותאמים לאנשים.
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-2" role="group" aria-label="במה אפשר לעזור?">
            <div className={pathCls}>
              <h2 className="text-xl md:text-[1.35rem] font-bold leading-snug text-foreground">
                <a href={whatsappUrl("fault")} target="_blank" rel="noopener noreferrer" className="stretched-link inline-flex items-center gap-2 rounded-lg">
                  יש לי תקלה במחשב
                  <ArrowLeft className="h-5 w-5 text-accent-text transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                  <span className="sr-only"> – שליחת הודעת וואטסאפ (נפתח בחלון חדש)</span>
                </a>
              </h2>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                כותבים לי מה קרה, ואני מתחבר מרחוק או מגיע אליכם.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5">
                <Link to="/diagnostics/" className={subLinkCls}>מאבחן תקלות חינמי</Link>
                <a href="https://898.tv/sos1979" target="_blank" rel="noopener noreferrer" className={subLinkCls}>תמיכה מרחוק</a>
              </div>
            </div>

            <div className={pathCls}>
              <h2 className="text-xl md:text-[1.35rem] font-bold leading-snug text-foreground">
                <Link to="/ai-services/" className="stretched-link inline-flex items-center gap-2 rounded-lg">
                  אני רוצה לשדרג את העסק
                  <ArrowLeft className="h-5 w-5 text-accent-text transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                </Link>
              </h2>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                אוטומציות, מערכת CRM וסוכני AI שמורידים מכם עבודה ידנית.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5">
                <Link to="/it-maintenance/" className={subLinkCls}>תחזוקת IT לעסקים</Link>
                <Link to="/demo/" className={subLinkCls}>נסו את הדמו</Link>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px]">
            <span className="font-semibold text-foreground">או ישירות אליי:</span>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-foreground underline underline-offset-4 hover:text-primary">
              <MessageCircle className="h-4 w-4 text-accent-text" aria-hidden="true" /> וואטסאפ
            </a>
            <a href="tel:+972545368629" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-foreground underline underline-offset-4 hover:text-primary">
              <Phone className="h-4 w-4 text-accent-text" aria-hidden="true" /> <span dir="ltr">054-536-8629</span>
            </a>
            <a href="mailto:info@1979.co.il" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-foreground underline underline-offset-4 hover:text-primary">
              <Mail className="h-4 w-4 text-accent-text" aria-hidden="true" /> <span dir="ltr">info@1979.co.il</span>
            </a>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="photo-frame aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]">
            <img
              src={heroPhoto}
              alt="שני אנשי צוות במשרד מואר עובדים יחד מול מחשב נייד, רגועים ומרוכזים"
              width={1000}
              height={1250}
              {...{ fetchpriority: "high" }}
            />
          </div>
          <figcaption className="mt-2 text-xs text-muted-foreground">תמונת אילוסטרציה</figcaption>
        </figure>
      </div>

      <nav className="hero-meter !mt-12 md:!mt-16 !max-w-none text-center" aria-label="מה אני עושה, מהבסיס ועד הסוכנים">
        {levels.map((l) => (
          <Link key={l.t} to={l.href}>{l.t}<small>{l.s}</small></Link>
        ))}
      </nav>
    </div>
  </div>
);
