import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { Mail, Phone, MessageCircle, MonitorSmartphone, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import supportPhoto from "@/assets/people-support.webp";

const CHANNELS = [
  { icon: MessageCircle, label: "וואטסאפ", value: "שלחו הודעה", href: whatsappUrl(), external: true },
  { icon: Phone, label: "טלפון", value: "054-536-8629", href: "tel:+972545368629", ltr: true },
  { icon: Mail, label: "אימייל", value: "info@1979.co.il", href: "mailto:info@1979.co.il", ltr: true },
  { icon: MonitorSmartphone, label: "תמיכה מרחוק", value: "התחברו לתמיכה", href: "https://898.tv/sos1979", external: true },
];

export const Contact = () => (
  <section id="contact" className="scroll-mt-[68px] lg:scroll-mt-[76px] bg-background py-16 md:py-24">
    <div className="container px-4">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="reveal">
          <p className="eyebrow">דברו איתי</p>
          <h2 className="font-display mt-4 text-4xl md:text-[3.5rem] font-bold leading-[1.08] text-foreground">
            כתבו לי. <span className="text-accent-text">אני עונה בעצמי.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            טכנאי מחשבים ושירותי AI בפרדס חנה ובאזור – שיחת היכרות קצרה וללא עלות, ואתם יודעים בדיוק מה עושים הלאה.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-105"
              style={{ background: "var(--gradient-button)" }}
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              דברו איתי בוואטסאפ
            </a>
            <a href="tel:+972545368629" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-border bg-card px-7 text-base font-semibold text-foreground hover:border-primary/40">
              <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
              התקשרו עכשיו
            </a>
          </div>
          <dl className="mt-8 border-t border-border pt-5 text-sm">
            <dt className="font-bold text-foreground">שעות פעילות</dt>
            <dd className="mt-1 text-muted-foreground">ראשון – חמישי: 9:00 – 18:00</dd>
            <dd className="text-muted-foreground">בוואטסאפ אפשר לכתוב בכל שעה</dd>
          </dl>
          <p className="mt-5 max-w-xl text-xs leading-relaxed text-muted-foreground">
            הפנייה נעשית בוואטסאפ, בטלפון או במייל שלכם, ביוזמתכם. האתר עצמו לא שומר את פרטי הפנייה.{" "}
            <Link to="/privacy/" className="font-semibold text-foreground underline underline-offset-4">מדיניות פרטיות</Link>
          </p>
        </div>

        <div>
          <figure className="reveal">
            <div className="photo-frame aspect-[3/2]">
              <img src={supportPhoto} alt="אדם יושב ליד מחשב במשרד מואר ומדבר בטלפון, רגוע" width={1200} height={800} loading="lazy" />
            </div>
            <figcaption className="mt-2 text-xs text-muted-foreground">תמונת אילוסטרציה</figcaption>
          </figure>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {CHANNELS.map((c, i) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="reveal card-lift group flex items-center gap-4 rounded-2xl border border-border bg-card p-4"
                style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              >
                <span className="icon-tile h-11 w-11 flex-none" aria-hidden="true">
                  <c.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-muted-foreground">{c.label}</span>
                  <span className="block truncate font-bold text-foreground" dir={c.ltr ? "ltr" : undefined} style={c.ltr ? { textAlign: "right" } : undefined}>{c.value}</span>
                </span>
                <ArrowLeft className="h-4 w-4 flex-none text-muted-foreground transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
