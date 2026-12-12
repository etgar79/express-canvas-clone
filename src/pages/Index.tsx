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
        <section aria-label="דמו: אתה מחליט, הסוכן לומד" className="px-4 pb-4">
          <Link
            to="/demo/"
            className="section-dark mx-auto flex max-w-[940px] flex-col items-center gap-4 rounded-3xl px-6 py-7 text-center sm:flex-row sm:justify-between sm:text-right card-lift"
          >
            <span>
              <span className="block text-xl md:text-2xl font-extrabold text-white">
                ככה עובדים איתנו: <span className="text-orange-300">אתה מחליט, הסוכן לומד</span>
              </span>
              <span className="mt-1 block text-white/75">הסוכן עושה את העבודה ועוצר לאישור שלכם. נסו בעצמכם, בלחיצה.</span>
            </span>
            <span
              className="btn-shine inline-flex min-h-12 flex-none items-center gap-2 rounded-2xl px-6 font-bold text-navy-950"
              style={{ background: "var(--gradient-button)" }}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              לדמו
            </span>
          </Link>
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
