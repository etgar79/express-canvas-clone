import { Printer, Unplug } from "lucide-react";
import { DrawCheck } from "@/components/DrawCheck";
import { useScene } from "@/hooks/use-scene";

/** המחשה: הסמן שלי נכנס למסך שלכם, מתקן ויוצא. הכול לעיניכם, וכפתור הניתוק תמיד שם. */
export const RemoteScene = () => {
  const { ref, cls } = useScene<HTMLDivElement>({ ms: 5000, threshold: 0.7, lead: 300 });
  return (
    <div ref={ref} className={`remote mt-5 ${cls}`} role="img" aria-label="המחשה: הסמן של אתגר נכנס למסך שלכם, לוחץ על תיקון, המדפסת חוזרת להדפיס והסמן יוצא. כפתור הניתוק נשאר אצלכם כל הזמן.">
      <div className="remote-bar">
        <span><b>המסך שלכם</b> <small>המחשה</small></span>
        <span className="remote-cut"><Unplug className="h-3.5 w-3.5" />ניתוק</span>
      </div>
      <div className="remote-body">
        <div className="remote-printer">
          <span className="remote-paper"><i /><i /><i /></span>
          <Printer className="h-12 w-12" strokeWidth={1.5} />
        </div>
        <div className="remote-msg">
          <div className="remote-before"><b>המדפסת לא מדפיסה</b><span className="remote-fix">תיקון</span></div>
          <div className="remote-after"><b>המדפסת מדפיסה</b><span className="remote-ok"><DrawCheck className="h-4 w-4" />תוקן</span></div>
        </div>
      </div>
      <div className="remote-cursor">
        <i className="remote-tap" />
        <svg viewBox="0 0 24 24" className="h-6 w-6"><path d="M4 2.5 19.5 12l-7 1.4L9 20z" /></svg>
        <span>אתגר</span>
      </div>
    </div>
  );
};
