import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const faqs = [
  {
    question: "איך עובדת התמיכה מרחוק?",
    answer: "אני מתחבר למחשב שלכם דרך תוכנה מאובטחת (מוצפנת AES-256). אתם רואים את כל מה שאני עושה ויכולים לנתק בכל רגע. הכל מתועד."
  },
  {
    question: "מה כולל שירות הייעוץ הטכנולוגי?",
    answer: "מיפוי צרכים, בחירת מערכות מתאימות, תכנון תשתיות, הטמעה מלאה, הדרכת עובדים וליווי שוטף."
  },
  {
    question: "כמה זמן לוקח להקים תשתית רשת?",
    answer: "תלוי בהיקף – משרד קטן: 1-2 ימים. ארגון בינוני: 3-5 ימים. כולל תכנון, התקנה, קונפיגורציה ובדיקות."
  },
  {
    question: "האם אתה עובד גם עם עסקים קטנים?",
    answer: "בהחלט! יש לי חבילות מותאמות לכל גודל עסק. מעסק של אדם אחד ועד ארגון של מאות עובדים."
  },
  {
    question: "מה כוללות חבילות התחזוקה?",
    answer: "ניטור מערכות שוטף, עדכוני אבטחה, גיבויים אוטומטיים, תמיכה טלפונית ובוואטסאפ, וביקור טכנאי חודשי (בחבילות פרימיום)."
  },
  {
    question: "מה המחירים שלך?",
    answer: "המחירים שלי שקופים ותחרותיים. צרו איתי קשר לשיחת ייעוץ חינם – אבין את הצרכים ואתאים הצעה."
  }
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-20 md:py-28 relative overflow-hidden bg-[hsl(var(--surface-2))]">
      <div className="container px-4 relative z-10">
        <div className="reveal text-center mb-12 md:mb-14">
          <span className="eyebrow mb-5">שאלות ותשובות</span>
          <h2 className="text-4xl md:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-foreground">
            שאלתם? <span className="text-gradient-accent">אני עונה</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/75 max-w-2xl mx-auto">
            הנה תשובות לשאלות שהכי שואלים אותי
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="reveal border border-border rounded-2xl px-5 md:px-6 overflow-hidden bg-card shadow-sm data-[state=open]:border-accent/30 data-[state=open]:shadow-md transition-[border-color,box-shadow]"
                style={{ ["--reveal-delay" as string]: `${index * 50}ms` }}
              >
                <AccordionTrigger className="text-base md:text-lg font-semibold text-foreground hover:no-underline hover:text-primary py-5 text-right">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/75 pb-5 leading-relaxed text-[15px]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
