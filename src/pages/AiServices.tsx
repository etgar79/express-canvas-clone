import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AccessibilityMenu } from "@/components/AccessibilityMenu";
import { SkipLink } from "@/components/SkipLink";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import businessPhoto from "@/assets/people-business.webp";
import { Database, Workflow, Brain, GraduationCap, Users, ArrowLeft, MessageCircle, Play } from "lucide-react";

const deskCards = [
  { tag: "נקלט לבד", title: "חשבונית 10482 מציוד משרדי נכנסה ל-CRM ולהנהלת החשבונות", chips: ["₪2,340", "2.9 שניות"], hot: true },
  { tag: "מלאי", title: "24 פריטים עודכנו מהחשבונית. טונר מתחת למינימום", chips: ["התראה נשלחה אליך"] },
  { tag: "מסך חדש ב-CRM", title: "הצעות מחיר עם המיתוג שלכם, בלחיצה אחת", chips: ["PDF", "שמור לתיק לקוח"] },
  { tag: "דוח בוקר", title: "מה נכנס אתמול, מה פתוח, ומה מחכה להחלטה שלך", chips: ["07:30"] },
  { tag: "תיוק", title: "12 מיילים עם קבצים מוינו לתיקים הנכונים", chips: ["Gmail", "Drive"] },
  { tag: "שיחה", title: "סיכום פגישה עם ספק נשמר בכרטיס שלו", chips: ["תמלול"] },
];

const services = [
  { icon: Workflow, title: "אוטומציה חכמה", desc: "חיבור בין Gmail, Excel, Drive וה-CRM, עם AI שעושה את העבודה השחורה במקומכם." },
  { icon: Brain, title: "ייעוץ AI אישי", desc: "מיפוי התהליכים בעסק ואיפה AI יחסוך זמן וכסף. בגובה העיניים, בלי באזוורדס." },
  { icon: GraduationCap, title: "הדרכות AI 1-על-1", desc: "ChatGPT, Gemini ו-Claude בקצב שלכם, בעסק או בזום." },
  { icon: Users, title: "הטמעה בצוות", desc: "בחירת כלים, הדרכת עובדים וליווי שוטף אחרי שזה עובד." },
];

const steps = [
  { title: "שיחת היכרות", desc: "מספרים לי מה גוזל לכם זמן. בלי עלות." },
  { title: "מיפוי", desc: "אני מסתכל על התהליך ומציע מה כדאי לאטמט ומה לא." },
  { title: "בנייה", desc: "בונה, מחבר ובודק מולכם עד שזה עובד חלק." },
  { title: "ליווי", desc: "שינויים ושיפורים לפי מה שהעסק צריך." },
];

const tools = ["Claude", "Gemini", "ChatGPT", "Google Sheets", "Office 365"];

const AiServices = () => {
  useReveal();
  useEffect(() => {
    document.title = "AI לעסקים בפרדס חנה | אתגר אהרוני – Tech Therapy";

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "AI לעסקים בפרדס חנה ובאזור – אתגר אהרוני מ-Tech Therapy בונה אוטומציות שקולטות מסמכים, מעדכנות מלאי ובונות מסכי CRM, וגם ייעוץ והדרכות AI אישיות."
    );
    setMeta(
      "keywords",
      "שירותי AI, בינה מלאכותית, AI פרדס חנה, אתגר אהרוני, ייעוץ AI, הטמעת AI, אוטומציה AI, CRM בהתאמה אישית, ChatGPT, Gemini, Tech Therapy, 1979"
    );

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://1979.co.il/ai-services/");
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", "https://1979.co.il/ai-services/");
  }, []);

  return (
    <div className="min-h-screen" dir="rtl">
      <SkipLink />
      <Header />
      <main id="main-content" className="pt-[68px] lg:pt-[76px]">
        {/* הירו + שולחן עבודה חי */}
        <section className="bg-background">
          <div className="container px-4 pt-12 md:pt-16 pb-14 md:pb-20">
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
            <span className="eyebrow animate-fade-in">AI לעסקים · אתגר אהרוני</span>
            <h1 className="animate-fade-in mt-5 max-w-[15ch] text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[4.25rem] font-display font-bold text-foreground">
              AI שעושה את <span className="text-gradient-accent">העבודה השחורה</span> של העסק.
            </h1>
            <p className="animate-fade-in mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-muted-foreground" style={{ animationDelay: "0.15s" }}>
              מסמכים נקלטים לבד, המלאי מתעדכן, ומסכי CRM נבנים בדיוק לפי איך שאתם עובדים. אני בונה, אני מלווה.
            </p>
            <div className="animate-fade-in mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3" style={{ animationDelay: "0.3s" }}>
              <Button asChild size="lg" className="btn-shine min-h-14 rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-105" style={{ background: "var(--gradient-button)" }}>
                <a href={whatsappUrl("ai")} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="ml-2 h-5 w-5" />
                  ספרו לי מה מעיק עליכם
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="min-h-14 rounded-2xl px-6 text-base font-semibold text-foreground border border-border hover:bg-secondary hover:text-foreground">
                <a href="#ai-services-list">מה אני בונה</a>
              </Button>
            </div>
            <Link
              to="/demo/"
              className="animate-fade-in mt-4 inline-flex min-h-12 items-center gap-2 rounded-2xl border-2 border-accent/60 bg-accent/10 px-5 text-base font-bold text-accent-text hover:bg-accent/20"
              style={{ animationDelay: "0.4s" }}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              נסו דמו: אתה מחליט, הסוכן לומד
            </Link>
            </div>
              <figure>
                <div className="photo-frame aspect-[3/2]">
                  <img src={businessPhoto} alt="בעלת עסק עוברת עם לקוחה על הצעת מחיר מודפסת ליד שולחן עבודה מואר" width={1200} height={800} />
                </div>
                <figcaption className="mt-2 text-xs text-muted-foreground">תמונת אילוסטרציה</figcaption>
              </figure>
            </div>

            <div className="text-center">
            <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm md:text-base font-semibold text-muted-foreground" aria-label="כלים שאני עובד איתם">
              {tools.map((t) => (
                <li key={t} dir="ltr">{t}</li>
              ))}
            </ul>

            {/* שולחן העבודה */}
            <div className="ai-desk mx-auto mt-12 max-w-[1060px] text-right" role="img" aria-label="המחשה: מה האוטומציות עשו היום בעסק – חשבונית נקלטה, מלאי עודכן, מסך הצעות מחיר, דוח בוקר, תיוק מיילים וסיכום פגישה">
              <div className="flex items-center gap-5 px-1.5 pb-4 text-sm text-muted-foreground" aria-hidden="true">
                <b className="whitespace-nowrap font-semibold text-foreground">היום בעסק</b>
                <span className="hidden sm:inline">מסמכים</span>
                <span className="hidden sm:inline">מלאי</span>
                <span className="hidden sm:inline">CRM</span>
                <span className="ms-auto inline-flex items-center gap-2 text-muted-foreground">
                  המחשה · נתוני דמה
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
                {deskCards.map((c, i) => (
                  <div key={c.title} className={`ai-tile ${c.hot ? "ai-tile-hot" : ""} ${i >= 3 ? "hidden sm:flex" : "flex"}`} style={{ animationDelay: `${i * 0.15}s` }}>
                    <small>{c.tag}</small>
                    <h3>{c.title}</h3>
                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {c.chips.map((ch) => (
                        <span key={ch} className="ai-chip">{ch}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <a href={whatsappUrl("ai")} target="_blank" rel="noopener noreferrer" className="ai-ask mx-auto max-w-[1060px]">
              <span>מה הייתם רוצים שיקרה אצלכם לבד?</span>
              <span className="ai-ask-btn" aria-hidden="true"><ArrowLeft className="h-5 w-5" /></span>
              <span className="sr-only">(שלחו לי בוואטסאפ)</span>
            </a>
            </div>
          </div>
        </section>

        {/* מה אני בונה */}
        <section id="ai-services-list" className="scroll-mt-[76px] py-16 md:py-24">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="reveal mx-auto mb-11 max-w-2xl text-center">
              <span className="eyebrow">מה אני בונה</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold leading-tight">
                פחות הקלדה. <span className="text-accent-text">יותר עסק.</span>
              </h2>
              <p className="mt-3 text-lg text-muted-foreground">כל פתרון נבנה אחרי שיחה והבנה של איך העסק שלכם עובד באמת.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="reveal panel-soft md:col-span-2 flex flex-col items-start gap-6 rounded-2xl p-7 md:flex-row md:items-center md:p-9">
                <span className="icon-tile h-16 w-16 flex-none" aria-hidden="true"><Database className="h-8 w-8" /></span>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">מערכת CRM בהתאמה אישית</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    מערכת שנבנית סביב העסק שלכם, ולא להפך: לקוחות, פניות, משימות והצעות מחיר במקום אחד, עם אוטומציות שחוסכות עבודה ידנית.
                  </p>
                  <a href={whatsappUrl("crm")} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-semibold text-accent-text hover:text-foreground">
                    ספרו לי מה העסק צריך <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
              {services.map((s, i) => (
                <div key={s.title} className="reveal card-lift rounded-2xl border bg-card p-6" style={{ ["--reveal-delay" as string]: `${(i + 1) * 80}ms` }}>
                  <span className="icon-tile h-12 w-12" aria-hidden="true"><s.icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* איך זה עובד */}
        <section className="pb-16 md:pb-24">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="reveal mx-auto mb-11 max-w-2xl text-center">
              <span className="eyebrow">איך זה עובד</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold leading-tight">
                מהשיחה הראשונה <span className="text-accent-text">לאוטומציה שרצה.</span>
              </h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="reveal rounded-2xl border bg-card p-6" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                  <span className="text-2xl font-extrabold text-accent-text" aria-hidden="true">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-muted-foreground">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* תוכן מקומי */}
        <section className="bg-muted/40 py-16 md:py-20">
          <div className="container mx-auto max-w-3xl px-4 text-center">
            <h2 className="reveal text-2xl md:text-3xl font-display font-bold">AI בפרדס חנה, ישירות מולי</h2>
            <p className="reveal mt-4 text-lg leading-relaxed text-muted-foreground">
              אני עובד עם עסקים קטנים ובינוניים, פרילנסרים ומשרדים בפרדס חנה-כרכור, חדרה, בנימינה, זכרון יעקב וקיסריה. מרחוק או אצלכם, ובלי ז'רגון: מבינים יחד מה גוזל לכם זמן, ובונים פתרון שעובד בשבילכם.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="reveal panel-soft relative overflow-hidden rounded-3xl px-6 py-14 text-center md:px-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">מה הייתם רוצים שיקרה לבד?</h2>
              <p className="mx-auto mt-3 mb-7 max-w-xl text-lg text-muted-foreground">שיחה קצרה, ואני אגיד לכם בכנות אם זה שווה אוטומציה.</p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <Button asChild size="lg" className="btn-shine min-h-14 rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-105" style={{ background: "var(--gradient-button)" }}>
                  <a href={whatsappUrl("ai")} target="_blank" rel="noopener noreferrer">דברו איתי בוואטסאפ</a>
                </Button>
                <Button asChild size="lg" variant="ghost" className="min-h-14 rounded-2xl px-6 text-base font-semibold text-foreground border border-border hover:bg-secondary hover:text-foreground">
                  <a href="mailto:info@1979.co.il">info@1979.co.il</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <AccessibilityMenu />
    </div>
  );
};

export default AiServices;
