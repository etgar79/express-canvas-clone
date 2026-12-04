import { Store, Building2, Factory, Rocket, CheckCircle2 } from "lucide-react";

const businessSizes = [
  {
    icon: Store,
    title: "עסקים קטנים",
    subtitle: "בוטיק, משרד, עצמאי",
    description: "פתרונות קלים ליישום שחוסכים זמן וכסף: אוטומציה של חשבוניות, גיבוי אוטומטי, תמיכה מרחוק וכלי AI פשוטים לשימוש יומיומי.",
    benefits: ["ללא השקעה גדולה בהתחלה", "תמיכה אנושית וסבלנית", "התאמה לתקציב קטן"],
  },
  {
    icon: Building2,
    title: "עסקים בינוניים",
    subtitle: "10–50 עובדים",
    description: "חיבור בין מערכות, ניהול הרשאות, שרתים וענן, דוחות אוטומטיים וצ'אטבוטים שמטפלים בלקוחות בזמן שאתם עסוקים בגדילה.",
    benefits: ["ייעול תהליכים מרכזיים", "שקיפות ושליטה", "ליווי שוטף לאורך זמן"],
  },
  {
    icon: Factory,
    title: "ארגונים גדולים",
    subtitle: "50+ עובדים",
    description: "תשתיות IT יציבות, אבטחת מידע, מדיניות גיבויים, אינטגרציות מורכבות וכלי AI שמסייעים לצוותים גדולים לעבוד ביעילות.",
    benefits: ["תכנון לטווח ארוך", "תאימות ואבטחה", "צוותים מרובים – פתרון אחד"],
  },
  {
    icon: Rocket,
    title: "מוצרים וסטארטאפים",
    subtitle: "חדשנות בשיא המהירות",
    description: "בניית אב טיפוס, אוטומציה של פיילוטים, חיבור APIים, כלי AI למוצר ותמיכה טכנית שמאפשרת לכם להתמקד בחזון ולא בבעיות טכניות.",
    benefits: ["זמן לשוק קצר", "גמישות טכנולוגית", "ייעוץ אסטרטגי"],
  },
];

export const BusinessTools = () => (
  <section id="business-tools" className="py-20 md:py-28 relative overflow-hidden bg-[hsl(var(--surface-2))]">
    <div className="container px-4 relative z-10">
      <div className="reveal max-w-3xl mx-auto text-center mb-12 md:mb-16">
        <span className="eyebrow mb-5">פתרונות לכל עסק</span>
        <h2 className="text-4xl md:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-foreground">
          כלים חכמים לעסקים <span className="text-gradient-accent">קטנים וגדולים</span>
        </h2>
        <p className="mt-5 text-lg text-foreground/75">
          אני מתאים את הטכנולוגיה בדיוק לצרכים שלכם – בלי פתרונות מיותרים ובלי להתפשר על מה שחשוב.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-6xl mx-auto">
        {businessSizes.map((size, i) => (
          <article key={size.title} className="reveal card-lift group rounded-3xl border border-border bg-card p-6 md:p-8" style={{ ["--reveal-delay" as string]: `${(i % 2) * 100}ms` }}>
            <div className="flex items-center gap-4">
              <span className="icon-tile h-14 w-14 shrink-0">
                <size.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground">{size.title}</h3>
                <p className="text-sm text-foreground/70">{size.subtitle}</p>
              </div>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-foreground/75">{size.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {size.benefits.map((b) => (
                <li key={b} className="inline-flex items-center gap-1.5 rounded-full bg-accent/[0.07] border border-accent/15 px-3 py-1.5 text-sm text-foreground/80">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);
