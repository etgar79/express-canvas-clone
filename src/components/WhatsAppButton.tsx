import { useEffect, useRef, useState } from "react";
import { MessageCircle, SendHorizontal } from "lucide-react";
import { DrawCheck } from "@/components/DrawCheck";
import { askStage } from "@/lib/stage";
import { whatsappUrl } from "@/lib/whatsapp.mjs";

const HOLD_MS = 4000;
const FLY_MS = 1300;

/** הכפתור עונה ללחיצה: ההודעה יוצאת לדרך, והכיתוב אומר מה קרה. חוזר לעצמו 4 שניות אחרי שחוזרים לדף. */
export const WhatsAppButton = () => {
  const [sent, setSent] = useState(0);
  const timer = useRef(0);

  useEffect(() => {
    if (!sent) return;
    const leave = askStage(() => undefined); // הלוגו מחכה עד שהכפתור עונה
    const free = window.setTimeout(leave, FLY_MS);
    const count = () => {
      window.clearTimeout(timer.current);
      if (!document.hidden) timer.current = window.setTimeout(() => setSent(0), HOLD_MS);
    };
    count();
    document.addEventListener("visibilitychange", count);
    return () => { window.clearTimeout(free); leave(); window.clearTimeout(timer.current); document.removeEventListener("visibilitychange", count); };
  }, [sent]);

  return (
    <>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setSent((n) => n + 1)}
        className={`wa-btn ${sent ? "is-sent" : "btn-shine"} relative inline-flex min-h-14 items-center justify-center overflow-hidden rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-105`}
        style={{ background: "var(--gradient-button)" }}
      >
        <span className="wa-ask"><MessageCircle className="h-5 w-5" aria-hidden="true" />דברו איתי בוואטסאפ<span className="sr-only"> (נפתח בחלון חדש)</span></span>
        {!!sent && (
          <span key={sent} className="wa-sent" aria-hidden="true">
            <SendHorizontal className="wa-plane h-6 w-6" />
            <span className="wa-done"><DrawCheck className="h-5 w-5" />הוואטסאפ נפתח</span>
          </span>
        )}
      </a>
      <span className="sr-only" role="status">{sent ? "הוואטסאפ נפתח בחלון חדש" : ""}</span>
    </>
  );
};
