import { useState } from "react";
import { ServiceCard } from "./ServiceCard";
import { ServiceTraces } from "./ServiceTraces";
import { Monitor, Bot, Wrench, Lightbulb, Building2, Sparkles } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: Sparkles,
      move: "join" as const,
      title: "שירותי AI",
      question: "רוצים לשלב בינה מלאכותית בעסק?",
      description: "ייעוץ והטמעת פתרונות AI לעסקים: צ'אטבוטים חכמים, אוטומציה מבוססת AI, יצירת תוכן, ניתוח נתונים והטמעת כלי בינה מלאכותית. הסוכנים שאני בונה רצים על שרת משלי.",
      benefit: "עסק חכם ומתקדם",
      href: "/ai-services/"
    },
    {
      icon: Monitor,
      move: "check" as const,
      title: "תיקוני מחשבים",
      question: "המחשב לא עובד כמו שצריך?",
      description: "אבחון ותיקון מחשבים נייחים וניידים, התקנת מערכות הפעלה, שדרוגי חומרה ותוכנה, שחזור מידע ותחזוקה מונעת בפרדס חנה ובאזור.",
      benefit: "מחשבים אמינים ויציבים"
    },
    {
      icon: Building2,
      move: "windows" as const,
      title: "תמיכה בעסקים",
      question: "העסק שלכם צריך גב טכנולוגי?",
      description: "תמיכת IT מקיפה לעסקים: ניהול תשתיות, שרתים, רשתות, גיבויים, Office 365 ופתרונות ענן מותאמים.",
      benefit: "שקט נפשי לעסק",
      href: "/it-maintenance/"
    },
    {
      icon: Bot,
      move: "nod" as const,
      title: "אוטומציות",
      question: "רוצים שהטכנולוגיה תעבוד בשבילכם?",
      description: "אוטומציה של תהליכים עסקיים, חיבור מערכות, צ'אטבוטים, וייעול זרימות עבודה לחיסכון בזמן ומשאבים.",
      benefit: "חיסכון בזמן ומשאבים",
      href: "/ai-services/"
    },
    {
      icon: Lightbulb,
      move: "bulb" as const,
      title: "ייעוץ טכנולוגי",
      question: "לא יודעים מאיפה להתחיל?",
      description: "ייעוץ מקצועי לבחירת טכנולוגיות, תכנון תשתיות, אסטרטגיית IT ומיפוי צרכים טכנולוגיים לארגון.",
      benefit: "החלטות חכמות"
    },
    {
      icon: Wrench,
      move: "wrench" as const,
      title: "תחזוקה שוטפת",
      question: "רוצים שמישהו ידאג לטכנולוגיה?",
      description: "חבילות תחזוקה חודשיות: ניטור מערכות, עדכוני אבטחה, גיבויים, ותמיכה טכנית שוטפת בפרדס חנה ובסביבה.",
      benefit: "פחות תקלות, יותר עבודה",
      href: "/it-maintenance/"
    }
  ];

  const [cues, setCues] = useState<number[]>(() => services.map(() => 0));

  return (
    <section id="services" className="scroll-mt-[68px] lg:scroll-mt-[76px] py-16 md:py-24 bg-background">
      <div className="container px-4">
       <div className="relative">
        <div className="reveal max-w-3xl mb-10 md:mb-14">
          <p className="eyebrow">מה אני עושה</p>
          <h2 className="font-display mt-4 text-4xl md:text-[3.25rem] font-bold leading-[1.1] text-foreground">
            כל הטכנולוגיה של העסק. <span className="text-accent-text">איש מקצוע אחד.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
            שירותי AI, תיקוני מחשבים ופתרונות טכנולוגיים בפרדס חנה – עם גישה אישית לכל לקוח
          </p>
        </div>
        <ServiceTraces onArrive={(i) => setCues((c) => c.map((n, j) => (j === i ? n + 1 : n)))} />
        <div data-trace-grid="" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} {...service} delay={(index % 3) * 90} cue={cues[index]} />
          ))}
        </div>
       </div>
      </div>
    </section>
  );
};
