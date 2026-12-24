import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AccessibilityMenu } from "@/components/AccessibilityMenu";
import { SkipLink } from "@/components/SkipLink";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/components/FAQ";
import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { useReveal } from "@/hooks/use-reveal";
import supportPhoto from "@/assets/people-support.webp";
import { CheckCircle2, MessageCircle, Phone, Monitor, Building2, Briefcase } from "lucide-react";

const included = ["ניטור מערכות שוטף", "עדכוני אבטחה", "גיבויים אוטומטיים", "תמיכה טלפונית ובוואטסאפ", "תמיכה מרחוק", "Office 365 ופתרונות ענן", "ניהול רשתות ושרתים", "ביקור טכנאי חודשי בחבילות פרימיום"];
const steps = ["שיחת היכרות ללא עלות", "מיפוי המחשבים והמערכות בעסק", "הצעה לחבילה מותאמת", "ליווי שוטף"];
const audiences = [
  { name: "עסקים קטנים", desc: "כמה עמדות, מדפסת, ראוטר ומישהו אחד שמכיר את כולם.", icon: Monitor },
  { name: "עסקים בינוניים", desc: "שרת, רשת, הרשאות וגיבויים שחייבים לעבוד כל יום.", icon: Building2 },
  { name: "משרדים ופרילנסרים", desc: "מחשב שעובד, מיילים שמגיעים וגיבוי שלא צריך לחשוב עליו.", icon: Briefcase },
];
const deskCards = [
  { tag: "גיבוי", title: "גיבוי הלילה הושלם. כל הקבצים של המשרד שמורים", chips: ["03:30", "תקין"], hot: true },
  { tag: "אבטחה", title: "עדכוני אבטחה הותקנו ב-8 עמדות", chips: ["Windows", "Office"] },
  { tag: "תמיכה מרחוק", title: "המדפסת בקבלה חזרה להדפיס, בלי שמישהו הגיע", chips: ["מרחוק"] },
  { tag: "Office 365", title: "תיבת מייל לעובדת חדשה נפתחה עם ההרשאות הנכונות", chips: ["רישיון", "Teams"] },
  { tag: "רשת", title: "הראוטר והשרת תקינים. מקום פנוי בדיסק: 62%", chips: ["ניטור"] },
  { tag: "תזכורת", title: "חידוש הדומיין בעוד 30 יום. כבר מטופל", chips: ["דומיין"] },
];
const maintenanceFaqs = [faqs[4], faqs[3], faqs[5]];
const canonicalUrl = "https://1979.co.il/it-maintenance/";

const ItMaintenance = () => {
  useReveal();
  useEffect(() => {
    document.title = "תחזוקת IT לעסקים בפרדס חנה | אתגר אהרוני – Tech Therapy";
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = "תחזוקת IT שוטפת לעסקים בפרדס חנה ובסביבה עם אתגר אהרוני: ניטור מערכות, גיבויים אוטומטיים, תמיכה מרחוק, Office 365 ופתרונות ענן, ישירות מול המומחה.";
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
    const schemas = [
      { id: "it-maintenance-faq", data: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: maintenanceFaqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) } },
      { id: "it-maintenance-service", data: { "@context": "https://schema.org", "@type": "Service", name: "תחזוקת IT שוטפת לעסקים", serviceType: "תחזוקת IT לעסקים", url: canonicalUrl, provider: { "@type": "LocalBusiness", name: "Tech Therapy", url: "https://1979.co.il/", founder: { "@type": "Person", name: "אתגר אהרוני" } }, areaServed: ["פרדס חנה-כרכור", "חדרה", "בנימינה", "זכרון יעקב", "קיסריה"], description: included.join(", ") } },
    ];
    const elements = schemas.map(({ id, data }) => {
      // Replace a prerendered copy before mounting the current schema.
      document.getElementById(id)?.remove();
      const script = document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
      return script;
    });
    // The root FAQ describes the homepage, not this service page.
    const homepageFaq = [...document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')].find(script => !script.id && JSON.parse(script.textContent || '{}')["@type"] === "FAQPage");
    const savedFaq = homepageFaq?.textContent;
    homepageFaq?.remove();
    return () => {
      elements.forEach(element => element.remove());
      if (savedFaq) {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = savedFaq;
        document.head.appendChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen" dir="rtl">
      <SkipLink /><Header />
      <main id="main-content" className="pt-[68px] lg:pt-[76px]">
        {/* הירו + לוח מצב חי */}
        <section className="bg-background">
          <div className="container px-4 pt-12 md:pt-16 pb-14 md:pb-20">
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
            <span className="eyebrow animate-fade-in">תחזוקת IT לעסקים · פרדס חנה והסביבה</span>
            <h1 className="animate-fade-in mt-5 max-w-[16ch] text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[4.25rem] font-display font-bold text-foreground">
              המחשבים עובדים. <span className="text-gradient-accent">אתם עובדים.</span>
            </h1>
            <p className="animate-fade-in mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-muted-foreground" style={{ animationDelay: "0.15s" }}>
              ניטור, גיבויים, עדכוני אבטחה, Office 365 ותמיכה מרחוק או במקום. ישירות מולי, בלי מוקד ובלי העברות, אצל מי שכבר מכיר את העסק.
            </p>
            <div className="animate-fade-in mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3" style={{ animationDelay: "0.3s" }}>
              <Button asChild size="lg" className="btn-shine min-h-14 rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-105" style={{ background: "var(--gradient-button)" }}>
                <a href={whatsappUrl('maintenance')} target="_blank" rel="noopener noreferrer"><MessageCircle className="ml-2 h-5 w-5" />ספרו לי על העסק</a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="min-h-14 rounded-2xl px-6 text-base font-semibold text-foreground border border-border hover:bg-secondary hover:text-foreground">
                <a href="tel:+972545368629"><Phone className="ml-2 h-5 w-5" />054-536-8629</a>
              </Button>
            </div>
            </div>
              <figure>
                <div className="photo-frame aspect-[3/2]">
                  <img src={supportPhoto} alt="אדם יושב ליד מחשב במשרד מואר ומדבר בטלפון, רגוע" width={1200} height={800} />
                </div>
                <figcaption className="mt-2 text-xs text-muted-foreground">תמונת אילוסטרציה</figcaption>
              </figure>
            </div>

            <div className="text-center">
            <div className="ai-desk mx-auto mt-14 max-w-[1060px] text-right" role="img" aria-label="המחשה: מצב המערכות בעסק הבוקר – גיבוי הושלם, עדכוני אבטחה הותקנו, מדפסת תוקנה מרחוק, תיבת מייל נפתחה, רשת ושרת תקינים, חידוש דומיין מטופל">
              <div className="flex items-center gap-5 px-1.5 pb-4 text-sm text-muted-foreground" aria-hidden="true">
                <b className="whitespace-nowrap font-semibold text-foreground">מצב המערכות הבוקר</b>
                <span className="hidden sm:inline">גיבויים</span>
                <span className="hidden sm:inline">אבטחה</span>
                <span className="hidden sm:inline">רשת</span>
                <span className="ms-auto inline-flex items-center gap-2 text-muted-foreground">המחשה · נתוני דמה</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
                {deskCards.map((c, i) => (
                  <div key={c.title} className={`ai-tile ${c.hot ? "ai-tile-hot" : ""} ${i >= 3 ? "hidden sm:flex" : "flex"}`} style={{ animationDelay: `${i * 0.15}s` }}>
                    <small>{c.tag}</small>
                    <h3>{c.title}</h3>
                    <div className="mt-auto flex flex-wrap gap-1.5">{c.chips.map((ch) => <span key={ch} className="ai-chip">{ch}</span>)}</div>
                  </div>
                ))}
              </div>
            </div>
            <a href={whatsappUrl('maintenance')} target="_blank" rel="noopener noreferrer" className="ai-ask mx-auto max-w-[1060px]">
              <span>מה הכי מעצבן אתכם היום במחשבים של העסק?</span>
              <span className="ai-ask-btn" aria-hidden="true"><MessageCircle className="h-5 w-5" /></span>
              <span className="sr-only">(שלחו לי בוואטסאפ)</span>
            </a>
            </div>
          </div>
        </section>

        {/* מה כלול */}
        <section className="py-16 md:py-24">
          <div className="container px-4 max-w-6xl">
            <div className="reveal mx-auto mb-11 max-w-2xl text-center">
              <span className="eyebrow">מה כלול</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold leading-tight">כל ה-IT של העסק. <span className="text-accent-text">אצל אחד.</span></h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {included.map((item, i) => (
                <li key={item} className="reveal card-lift flex items-start gap-3 rounded-2xl border bg-card p-5" style={{ ["--reveal-delay" as string]: `${i * 50}ms` }}>
                  <span className="icon-tile h-9 w-9 flex-none" aria-hidden="true"><CheckCircle2 className="h-5 w-5" /></span>
                  <span className="pt-1 font-semibold leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* למי זה מתאים */}
        <section className="pb-16 md:pb-24">
          <div className="container px-4 max-w-6xl">
            <div className="reveal mx-auto mb-11 max-w-2xl text-center">
              <span className="eyebrow">למי זה מתאים</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold leading-tight">עסקים שרוצים <span className="text-accent-text">לעבוד, לא לתקן.</span></h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {audiences.map((a, i) => (
                <div key={a.name} className={`reveal rounded-2xl p-7 ${i === 1 ? "panel-soft" : "border bg-card"}`} style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                  <span className="icon-tile h-12 w-12" aria-hidden="true"><a.icon className="h-6 w-6" /></span>
                  <h3 className={`mt-4 text-xl font-bold ${i === 1 ? "text-foreground" : ""}`}>{a.name}</h3>
                  <p className={`mt-1.5 leading-relaxed ${i === 1 ? "text-muted-foreground" : "text-muted-foreground"}`}>{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* איך זה עובד */}
        <section className="pb-16 md:pb-24">
          <div className="container px-4 max-w-6xl">
            <div className="reveal mx-auto mb-11 max-w-2xl text-center">
              <span className="eyebrow">איך זה עובד</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold leading-tight">מהשיחה הראשונה <span className="text-accent-text">לשקט במשרד.</span></h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <li key={step} className="reveal rounded-2xl border bg-card p-6" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                  <span className="text-2xl font-extrabold text-accent-text" aria-hidden="true">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-bold">{step}</h3>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* שאלות */}
        <section className="bg-muted/40 py-16 md:py-24">
          <div className="container px-4 max-w-3xl">
            <h2 className="reveal text-3xl md:text-4xl font-display font-bold text-center mb-10">שאלות ותשובות</h2>
            <Accordion type="single" collapsible>{maintenanceFaqs.map((faq, index) => <AccordionItem key={faq.question} value={`faq-${index}`}><AccordionTrigger className="text-lg text-right min-h-11">{faq.question}</AccordionTrigger><AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20">
          <div className="container px-4 max-w-5xl">
            <div className="reveal panel-soft relative overflow-hidden rounded-3xl px-6 py-14 text-center md:px-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">תחזוקת IT לעסק שלכם</h2>
              <p className="mx-auto mt-3 mb-7 max-w-xl text-lg text-muted-foreground">שיחת היכרות ללא עלות. אשמע על העסק ואציע פתרון שמתאים בדיוק לכם.</p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <Button asChild size="lg" className="btn-shine min-h-14 rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-105" style={{ background: "var(--gradient-button)" }}>
                  <a href={whatsappUrl('maintenance')} target="_blank" rel="noopener noreferrer"><MessageCircle className="ml-2 h-5 w-5" />דברו איתי בוואטסאפ</a>
                </Button>
                <Button asChild size="lg" variant="ghost" className="min-h-14 rounded-2xl px-6 text-base font-semibold text-foreground border border-border hover:bg-secondary hover:text-foreground">
                  <a href="tel:+972545368629"><Phone className="ml-2 h-5 w-5" />054-536-8629</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer /><WhatsAppFloat /><AccessibilityMenu />
    </div>
  );
};

export default ItMaintenance;
