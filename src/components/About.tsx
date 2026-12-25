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
  <section id="about" className="scroll-mt-[68px] lg:scroll-mt-[76px] py-16 md:py-24 bg-background">
    <div className="container px-4 relative z-10">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* כרטיס מותג */}
        <div className="reveal mx-auto w-full max-w-md">
          <div className="rounded-[1.5rem] border border-border bg-card p-8 md:p-10 text-center">
            <img src={emblem} alt="הלוגו של Tech Therapy – שבב, יד רובוטית ועכבר" width={280} height={280} loading="lazy" className="mx-auto h-52 w-52 md:h-60 md:w-60" />
            <p className="mt-6 text-2xl font-extrabold text-foreground">אתגר אהרוני</p>
            <p className="mt-1 text-sm text-muted-foreground">מייסד Tech Therapy · IT ו-AI לעסקים</p>
            <blockquote className="font-display mt-6 border-t border-border pt-6 text-2xl font-medium leading-snug text-foreground">
              ״הטכנולוגיה שלכם. המשימה שלי.״
            </blockquote>
          </div>
        </div>

        {/* טקסט */}
        <div>
          <div className="reveal">
            <p className="eyebrow mb-4">קצת עליי</p>
            <h2 className="font-display text-4xl md:text-[3.25rem] font-bold leading-[1.1] text-foreground">
              נעים מאוד, <span className="text-accent-text">אני אתגר.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              שנים אנשים למדו את שפת המחשב: מקלדת, עכבר ותפריטים. היום, עם AI, הטכנולוגיה לומדת להתאים את עצמה לאנשים. אני חי ונושם טכנולוגיה, והקמתי את Tech Therapy כדי להפוך את השינוי הזה למציאות אצל עסקים ואנשים פרטיים בפרדס חנה ובאזור.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              עם למעלה מ-10 שנות ניסיון, אני מלווה לקוחות מהצעד הראשון ועד להטמעה מלאה, עם סבלנות, מקצועיות והרבה אכפתיות.
            </p>
          </div>

          <h3 className="sr-only">למה לבחור בי?</h3>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {advantages.map((a, i) => (
              <div key={a.title} className="reveal rounded-2xl border border-border bg-card p-5" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <div className="flex items-center justify-between">
                  <span className="icon-tile h-11 w-11">
                    <a.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-accent-text">{a.stat}</span>
                </div>
                <h4 className="mt-4 text-lg font-bold text-foreground">{a.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
              </div>
            ))}
          </div>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal mt-8 inline-flex min-h-12 items-center gap-2 rounded-2xl px-7 py-3.5 text-lg font-bold text-navy-950 hover:brightness-105"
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
