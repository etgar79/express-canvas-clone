import { ServiceCard } from "./ServiceCard";
import { Monitor, Bot, Wrench, Lightbulb, Building2, Sparkles } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: Sparkles,
      title: "שירותי AI",
      question: "רוצים לשלב בינה מלאכותית בעסק?",
      description: "ייעוץ והטמעת פתרונות AI לעסקים: צ'אטבוטים חכמים, אוטומציה מבוססת AI, יצירת תוכן, ניתוח נתונים והטמעת כלי בינה מלאכותית. הסוכנים שאני בונה רצים על שרת משלי.",
      benefit: "עסק חכם ומתקדם",
      href: "/ai-services/"
    },
    {
      icon: Monitor,
      title: "תיקוני מחשבים",
      question: "המחשב לא עובד כמו שצריך?",
      description: "אבחון ותיקון מחשבים נייחים וניידים, התקנת מערכות הפעלה, שדרוגי חומרה ותוכנה, שחזור מידע ותחזוקה מונעת בפרדס חנה ובאזור.",
      benefit: "מחשבים אמינים ויציבים"
    },
    {
      icon: Building2,
      title: "תמיכה בעסקים",
      question: "העסק שלכם צריך גב טכנולוגי?",
      description: "תמיכת IT מקיפה לעסקים: ניהול תשתיות, שרתים, רשתות, גיבויים, Office 365 ופתרונות ענן מותאמים.",
      benefit: "שקט נפשי לעסק",
      href: "/it-maintenance/"
    },
    {
      icon: Bot,
      title: "אוטומציות",
      question: "רוצים שהטכנולוגיה תעבוד בשבילכם?",
      description: "אוטומציה של תהליכים עסקיים, חיבור מערכות, צ'אטבוטים, וייעול זרימות עבודה לחיסכון בזמן ומשאבים.",
      benefit: "חיסכון בזמן ומשאבים",
      href: "/ai-services/"
    },
    {
      icon: Lightbulb,
      title: "ייעוץ טכנולוגי",
      question: "לא יודעים מאיפה להתחיל?",
      description: "ייעוץ מקצועי לבחירת טכנולוגיות, תכנון תשתיות, אסטרטגיית IT ומיפוי צרכים טכנולוגיים לארגון.",
      benefit: "החלטות חכמות"
    },
    {
      icon: Wrench,
      title: "תחזוקה שוטפת",
      question: "רוצים שמישהו ידאג לטכנולוגיה?",
      description: "חבילות תחזוקה חודשיות: ניטור מערכות, עדכוני אבטחה, גיבויים, ותמיכה טכנית בזמינות גבוהה בפרדס חנה ובסביבה.",
      benefit: "פחות תקלות, יותר עבודה",
      href: "/it-maintenance/"
    }
  ];

  return (
    <section id="services" className="scroll-mt-[68px] lg:scroll-mt-[76px] py-20 md:py-28 relative overflow-hidden bg-background">
      <div className="container px-4 relative z-10">
        <div className="reveal max-w-3xl mb-12 md:mb-16 text-center md:text-right">
          <span className="eyebrow mb-5">מה אני עושה</span>
          <h2 className="text-4xl md:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-foreground">
            כל הטכנולוגיה של העסק.<br />
            <span className="text-gradient-accent">איש מקצוע אחד.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/75 max-w-2xl md:mr-0 mx-auto">
            שירותי AI, תיקוני מחשבים ופתרונות טכנולוגיים בפרדס חנה – עם גישה אישית לכל לקוח
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              question={service.question}
              description={service.description}
              benefit={service.benefit}
              href={service.href}
              featured={index === 0}
              className={index === 0 ? "lg:row-span-2 lg:justify-center lg:p-10" : index === services.length - 1 ? "lg:col-span-3" : ""}
              delay={(index % 3) * 90}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
