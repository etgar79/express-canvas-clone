import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { Mail, Phone, MessageCircle, Clock, MonitorSmartphone, ArrowLeft } from "lucide-react";

const CHANNELS = [
  { icon: MessageCircle, label: "וואטסאפ", value: "שלחו הודעה", href: whatsappUrl(), external: true },
  { icon: Phone, label: "טלפון", value: "054-536-8629", href: "tel:+972545368629", ltr: true },
  { icon: Mail, label: "אימייל", value: "info@1979.co.il", href: "mailto:info@1979.co.il", ltr: true },
  { icon: MonitorSmartphone, label: "תמיכה מרחוק", value: "התחברו לתמיכה", href: "https://898.tv/sos1979", external: true },
];

export const Contact = () => (
  <section id="contact" className="scroll-mt-[68px] lg:scroll-mt-[76px] section-dark relative overflow-hidden py-20 md:py-28">
    <div className="absolute inset-0 grid-dark" aria-hidden="true" />
    <div className="absolute -bottom-40 right-1/2 h-[480px] w-[480px] translate-x-1/2 rounded-full bg-orange-500/15 blur-[120px]" aria-hidden="true" />
    <div className="container relative z-10 px-4">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal text-center lg:text-right">
          <span className="eyebrow mb-5">דברו איתי</span>
          <h2 className="text-4xl md:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white">
            כתבו לי. <span className="text-gradient-accent">אני עונה בעצמי.</span>
          </h2>
          <p className="mt-5 text-lg text-white/65 max-w-xl mx-auto lg:mx-0">
            טכנאי מחשבים ושירותי AI בפרדס חנה ובאזור – שיחת היכרות קצרה וללא עלות, ואתם יודעים בדיוק מה עושים הלאה.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-110"
              style={{ background: "var(--gradient-button)" }}
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              דברו איתי בוואטסאפ
            </a>
            <a href="tel:+972545368629" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 text-base font-semibold text-white hover:bg-white/10">
              <Phone className="h-5 w-5 text-orange-300" aria-hidden="true" />
              התקשרו עכשיו
            </a>
          </div>
          <div className="mt-8 inline-flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-right">
            <Clock className="h-5 w-5 shrink-0 text-orange-300 mt-0.5" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-semibold text-white">שעות פעילות</p>
              <p className="text-white/60">ראשון – חמישי: 9:00 – 18:00</p>
              <p className="text-white/60">בוואטסאפ אפשר לכתוב בכל שעה</p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {CHANNELS.map((c, i) => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="reveal glass group flex flex-col rounded-3xl p-6 transition-colors hover:bg-white/[0.09]"
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-orange-300">
                <c.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="mt-5 text-sm text-white/55">{c.label}</span>
              <span className="mt-1 flex items-center justify-between gap-2 text-lg font-bold text-white">
                <span dir={c.ltr ? "ltr" : undefined}>{c.value}</span>
                <ArrowLeft className="h-4 w-4 text-white/40 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);
