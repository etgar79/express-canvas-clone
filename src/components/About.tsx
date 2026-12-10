import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { Heart, Zap, Award, TrendingUp, MessageCircle } from "lucide-react";
import emblem from "@/assets/logo-emblem-512.webp";

const advantages = [
  { icon: Heart, title: "גישה אישית", description: "כל לקוח עובד ישירות מולי, בלי מוקד ובלי העברות. אני מכיר את העסק שלכם ויודע בדיוק מה אתם צריכים.", stat: "אנושי" },
  { icon: Zap, title: "IT ו-AI במקום אחד", description: "תמיכה, תחזוקה, אוטומציות ובינה מלאכותית אצל מי שכבר מכיר את העסק. בטלפון, בוואטסאפ, מרחוק או במקום.", stat: "IT + AI" },
  { icon: Award, title: "ניסיון עשיר", description: "למעלה מ-10 שנים של ליווי עסקים מכל הגדלים – מעסק של אדם אחד ועד עסקים עם עשרות עובדים.", stat: "10+ שנים" },
  { icon: TrendingUp, title: "פתרונות מותאמים", description: "אני לא מציע פתרון אחד לכולם. כל פתרון נבנה במיוחד עבורכם, אחרי שיחה והבנה.", stat: "בהתאמה" },
];

export const About = () => (
  <section id="about" className="scroll-mt-[68px] lg:scroll-mt-[76px] py-20 md:py-28 relative overflow-hidden bg-background">
    <div className="container px-4 relative z-10">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* כרטיס מותג */}
        <div className="reveal relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-primary/25 via-transparent to-accent/25 blur-2xl" aria-hidden="true" />
          <div className="section-dark relative overflow-hidden rounded-[2rem] p-8 md:p-10 text-center shadow-2xl shadow-navy-950/30">
            <div className="absolute inset-0 grid-dark opacity-70" aria-hidden="true" />
            <img src={emblem} alt="הלוגו של Tech Therapy – שבב, יד רובוטית ועכבר" width={280} height={280} loading="lazy" className="relative mx-auto h-56 w-56 md:h-64 md:w-64 drop-shadow-[0_20px_50px_rgba(70,120,255,0.45)]" />
            <p className="relative mt-6 text-2xl font-extrabold text-white">אתגר אהרוני</p>
            <p className="relative mt-1 text-sm text-white/60">מייסד Tech Therapy · IT ו-AI לעסקים</p>
            <blockquote className="relative mt-6 rounded-2xl border border-orange-400/25 bg-orange-500/10 px-5 py-4 text-lg font-bold text-orange-200">
              ״הטכנולוגיה שלכם. המשימה שלי.״
            </blockquote>
          </div>
        </div>

        {/* טקסט */}
        <div>
          <div className="reveal">
            <span className="eyebrow mb-5">קצת עליי</span>
            <h2 className="text-4xl md:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-foreground">
              נעים מאוד, <span className="text-gradient-accent">אני אתגר.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/70">
              אני מאמין שטכנולוגיה צריכה להיות פשוטה, נגישה ומשרתת את האנשים שמשתמשים בה. לכן הקמתי את Tech Therapy – כדי לתת לעסקים ולפרטיים בפרדס חנה ובאזור ליווי טכנולוגי אישי ואנושי.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              עם למעלה מ-10 שנות ניסיון, אני מלווה לקוחות מהצעד הראשון ועד להטמעה מלאה, עם סבלנות, מקצועיות והרבה אכפתיות.
            </p>
          </div>

          <h3 className="sr-only">למה לבחור בי?</h3>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {advantages.map((a, i) => (
              <div key={a.title} className="reveal card-lift rounded-2xl border border-border bg-card p-5" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <div className="flex items-center justify-between">
                  <span className="icon-tile h-11 w-11">
                    <a.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-accent-text rounded-full border border-accent/20 bg-accent/[0.07] px-2.5 py-1">{a.stat}</span>
                </div>
                <h4 className="mt-4 text-lg font-bold text-foreground">{a.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">{a.description}</p>
              </div>
            ))}
          </div>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal mt-8 inline-flex min-h-12 items-center gap-2 rounded-2xl px-7 py-3.5 text-lg font-bold text-navy-950 shadow-lg shadow-orange-500/25 hover:brightness-110"
            style={{ background: "var(--gradient-button)" }}
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            שיחת היכרות ללא עלות
          </a>
        </div>
      </div>
    </div>
  </section>
);
