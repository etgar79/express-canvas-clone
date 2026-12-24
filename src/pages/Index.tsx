import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { BusinessTools } from "@/components/BusinessTools";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AccessibilityMenu } from "@/components/AccessibilityMenu";
import { SkipLink } from "@/components/SkipLink";
import { useReveal } from "@/hooks/use-reveal";
import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { AgentDemo } from "@/components/AgentDemo";
import businessPhoto from "@/assets/people-business.webp";

const Index = () => {
  useReveal();
  useEffect(() => {
    document.title = "טק תרפי Tech Therapy | תמיכת IT ו-AI לעסקים בפרדס חנה והסביבה – אתגר אהרוני";
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "טכנאי מחשבים בפרדס חנה ובאזור – טק תרפי (Tech Therapy) של אתגר אהרוני מציע שירותי AI, תיקוני מחשבים, אוטומציה וייעוץ IT אישי לעסקים ולפרטיים",
      );
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", "https://1979.co.il/");
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", "https://1979.co.il/");
  }, []);
  return (
    <div className="min-h-screen" dir="rtl">
      <SkipLink />
      <Header />
      <main id="main-content" className="pt-[68px] lg:pt-[76px]">
        <section id="hero" className="scroll-mt-[68px] lg:scroll-mt-[76px]">
          <Hero />
        </section>
        <section aria-label="המחשה: מה סוכן AI יכול לעשות בעסק" className="bg-[hsl(var(--surface-2))] py-14 md:py-20">
          <div className="container px-4">
            <AgentDemo />
          </div>
        </section>
        <section aria-labelledby="demo-teaser-title" className="py-16 md:py-24">
          <div className="container px-4">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <figure className="reveal">
                <div className="photo-frame aspect-[3/2]">
                  <img src={businessPhoto} alt="בעלת עסק עוברת עם לקוחה על הצעת מחיר מודפסת ליד שולחן עבודה מואר" width={1200} height={800} loading="lazy" />
                </div>
                <figcaption className="mt-2 text-xs text-muted-foreground">תמונת אילוסטרציה</figcaption>
              </figure>
              <div className="reveal">
                <p className="eyebrow">ככה עובדים איתנו</p>
                <h2 id="demo-teaser-title" className="font-display mt-4 text-3xl md:text-5xl font-bold leading-[1.1] text-foreground">
                  אתה מחליט, <span className="text-accent-text">הסוכן לומד.</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  הסוכן מכין את העבודה ועוצר לאישור שלכם: אתם מאשרים, מתקנים או דוחים, והוא זוכר את ההחלטה בפעם הבאה. נסו בעצמכם, בלחיצה.
                </p>
                <Link
                  to="/demo/"
                  className="btn-shine mt-7 inline-flex min-h-12 items-center gap-2 rounded-2xl px-6 font-bold text-navy-950 hover:brightness-105"
                  style={{ background: "var(--gradient-button)" }}
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  לדמו האינטראקטיבי
                </Link>
              </div>
            </div>
          </div>
        </section>
        <Services />
        <Process />
        <BusinessTools />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <AccessibilityMenu />
    </div>
  );
};

export default Index;
