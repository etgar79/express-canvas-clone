import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { Phone, Mail, MessageCircle, Terminal, Smartphone, Apple, MonitorSmartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";

const linkCls = "inline-flex min-h-9 items-center text-sm text-white/60 hover:text-white transition-colors";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white pt-16 pb-28 lg:pb-10 border-t border-white/5">
      <div className="container px-4">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 mb-12">
          <div className="md:col-span-5">
            <BrandLogo tone="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              ייעוץ והטמעת טכנולוגיה לעסקים, בגישה אישית. תמיכת IT, שירותי AI ואוטומציות בפרדס חנה-כרכור, חדרה, בנימינה, זכרון יעקב וקיסריה.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="ניווט בתחתית העמוד">
            <h2 className="text-base font-bold text-white mb-4">ניווט</h2>
            <ul className="space-y-1">
              <li><a href="/#hero" className={linkCls}>בית</a></li>
              <li><Link to="/ai-services/" className={linkCls}>AI לעסקים</Link></li>
              <li><Link to="/it-maintenance/" className={linkCls}>תחזוקה לעסקים</Link></li>
              <li><a href="/#services" className={linkCls}>שירותים</a></li>
              <li><a href="/#about" className={linkCls}>אודות</a></li>
              <li><a href="/#contact" className={linkCls}>צור קשר</a></li>
              <li><Link to="/support/" className={linkCls}>ללקוחות קיימים</Link></li>
              <li>
                <Link to="/diagnostics/" className={`${linkCls} gap-1.5 !text-orange-300 hover:!text-orange-200`}>
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" /> מאבחן תקלות
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-base font-bold text-white mb-4">יצירת קשר</h2>
            <ul className="space-y-1">
              <li>
                <a href="tel:+972545368629" className={`${linkCls} gap-2`}>
                  <Phone className="h-4 w-4 text-orange-300" aria-hidden="true" /> <span dir="ltr">054-536-8629</span>
                </a>
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${linkCls} gap-2`}>
                  <MessageCircle className="h-4 w-4 text-orange-300" aria-hidden="true" /> וואטסאפ
                </a>
              </li>
              <li>
                <a href="mailto:info@1979.co.il" className={`${linkCls} gap-2`}>
                  <Mail className="h-4 w-4 text-orange-300" aria-hidden="true" /> <span dir="ltr">info@1979.co.il</span>
                </a>
              </li>
              <li>
                <a href="https://898.tv/sos1979" target="_blank" rel="noopener noreferrer" className={`${linkCls} gap-2`}>
                  <MonitorSmartphone className="h-4 w-4 text-orange-300" aria-hidden="true" /> תמיכה מרחוק
                </a>
              </li>
              <li>
                <a href="https://play.google.com/store/apps/details?id=com.anydesk.anydeskandroid" target="_blank" rel="noopener noreferrer" className={`${linkCls} gap-2`}>
                  <Smartphone className="h-4 w-4 text-orange-300" aria-hidden="true" /> תמיכה מרחוק לאנדרואיד
                </a>
              </li>
              <li>
                <a href="https://apps.apple.com/us/app/anydesk-remote-desktop/id1176131273" target="_blank" rel="noopener noreferrer" className={`${linkCls} gap-2`}>
                  <Apple className="h-4 w-4 text-orange-300" aria-hidden="true" /> תמיכה מרחוק לאייפון
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-white/45">© {currentYear} Tech Therapy Computers · אתגר אהרוני</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><Link to="/accessibility/" className={linkCls}>הצהרת נגישות</Link></li>
            <li><Link to="/privacy/" className={linkCls}>מדיניות פרטיות</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
