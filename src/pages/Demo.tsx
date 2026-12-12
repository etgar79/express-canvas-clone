import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AccessibilityMenu } from "@/components/AccessibilityMenu";
import { SkipLink } from "@/components/SkipLink";
import { DecisionDemo } from "@/components/DecisionDemo";

const Demo = () => {
  useEffect(() => {
    document.title = "ככה עובדים איתנו: אתה מחליט, הסוכן לומד | Tech Therapy – אתגר אהרוני";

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
      "דמו אינטראקטיבי: סוכן AI מכין הצעת מחיר, פוסט, הזמנה מספק ותשובה ללקוח, עוצר לאישור שלך, ולומד מכל החלטה. המחשה עם נתוני דמה, בלי חיבור למערכות."
    );

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://1979.co.il/demo/");
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", "https://1979.co.il/demo/");
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden" dir="rtl">
      <SkipLink />
      <Header />
      <main id="main-content" className="pt-[68px] lg:pt-[76px]">
        <section className="hero-light relative overflow-hidden">
          <div className="absolute inset-0 hero-light-grid" aria-hidden="true" />
          <div className="container relative z-10 px-4 pt-10 pb-16 md:pt-14 md:pb-24">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">ככה עובדים איתנו</span>
              <h1 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-foreground">
                הסוכן עושה. <span className="text-gradient-accent">אתה מחליט.</span>
              </h1>
              <p className="mt-4 text-base md:text-lg leading-relaxed text-muted-foreground">
                הסוכן עוצר לפני כל דבר חשוב. אתם לוחצים אשר, תקן או דחה, וכל החלטה הופכת ללקח שהוא זוכר במשימה הבאה. נסו:
              </p>
            </div>
            <div className="mt-8">
              <DecisionDemo />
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

export default Demo;
