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
