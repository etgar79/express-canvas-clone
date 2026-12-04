import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { MessageCircle, Phone, Bot } from "lucide-react";

/** מחשב: כפתור וואטסאפ צף. טלפון: פס פעולות קבוע למטה (וואטסאפ + שיחה), כדי שלא יסתיר תוכן. */
export const WhatsAppFloat = () => (
  <>
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="שלחו הודעת וואטסאפ"
      className="whatsapp-float hidden lg:inline-flex fixed bottom-6 left-6 z-50 h-14 w-14 items-center justify-center rounded-2xl text-navy-950 shadow-xl shadow-orange-500/30 hover:brightness-110"
      style={{ background: "var(--gradient-button)" }}
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>

    <div className="whatsapp-float mobile-action-bar lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-950/92 backdrop-blur-xl px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-[1fr_auto_auto] gap-2">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl text-base font-bold text-navy-950"
          style={{ background: "var(--gradient-button)" }}
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          דברו איתי בוואטסאפ
        </a>
        <a
          href="tel:+972545368629"
          aria-label="התקשרו 054-536-8629"
          className="flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-white/15 text-white"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-ai-chat"))}
          aria-label="פתח צ'אט עם העוזר החכם"
          className="flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-white/15 text-orange-300"
        >
          <Bot className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </>
);
