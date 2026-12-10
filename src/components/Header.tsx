import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { Button } from "@/components/ui/button";
import { MessageCircle, Menu, X, Smartphone, Apple, MonitorSmartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";

const NAV = [
  { label: "בית", href: "/#hero" },
  { label: "AI לעסקים", href: "/ai-services/" },
  { label: "תחזוקה לעסקים", href: "/it-maintenance/" },
  { label: "אודות", href: "/#about" },
  { label: "צור קשר", href: "/#contact" },
  { label: "ללקוחות קיימים", href: "/support/" },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active = (href: string) => {
    const [path, anchor] = href.split("#");
    return (
      pathname.replace(/\/$/, "") === path.replace(/\/$/, "") &&
      (anchor ? hash === `#${anchor}` || (anchor === "hero" && !hash) : true)
    );
  };
  const isRoute = (href: string) => !href.includes("#");

  const linkCls = (href: string) =>
    `relative inline-flex items-center min-h-11 px-3 xl:px-4 rounded-full text-sm font-medium transition-colors ${
      active(href) ? "text-white bg-white/10" : "text-white/70 hover:text-white hover:bg-white/5"
    }`;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 border-b ${
        scrolled || mobileMenuOpen
          ? "bg-navy-950/90 backdrop-blur-xl border-white/10 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]"
          : "bg-navy-950/95 backdrop-blur-md border-white/5"
      }`}
    >
      <div className="container px-4 h-[68px] lg:h-[76px] flex items-center justify-between gap-4">
        <a href="/#hero" className="rounded-xl">
          <BrandLogo tone="dark" />
          <span className="sr-only">– לדף הבית</span>
        </a>

        <nav className="hidden lg:flex items-center gap-0.5" aria-label="ניווט ראשי">
          {NAV.map((item) =>
            isRoute(item.href) ? (
              <Link key={item.href} to={item.href} className={linkCls(item.href)} aria-current={active(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ) : (
              <a key={item.href} href={item.href} className={linkCls(item.href)} aria-current={active(item.href) ? "page" : undefined}>
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            className="hidden md:inline-flex min-h-11 rounded-full px-4 text-white/85 hover:text-white hover:bg-white/10 border border-white/15"
          >
            <a href="https://898.tv/sos1979" target="_blank" rel="noopener noreferrer">
              <MonitorSmartphone className="ml-2 h-4 w-4" />
              תמיכה מרחוק
            </a>
          </Button>
          <Button
            asChild
            className="hidden sm:inline-flex min-h-11 rounded-full px-5 font-bold text-navy-950 shadow-lg shadow-orange-500/25 hover:brightness-110"
            style={{ background: "var(--gradient-button)" }}
          >
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="ml-2 h-4 w-4" />
              דברו איתי
            </a>
          </Button>
          <Button
            variant="ghost"
            className="lg:hidden min-h-11 min-w-11 rounded-full text-white hover:bg-white/10 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "סגור תפריט" : "פתח תפריט"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav id="mobile-menu" className="lg:hidden border-t border-white/10 px-4 pt-3 pb-5 space-y-1 max-h-[75vh] overflow-y-auto" aria-label="תפריט ניווט">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={active(item.href) ? "page" : undefined}
              className={`flex items-center min-h-12 px-4 rounded-xl text-base font-medium ${
                active(item.href) ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/5"
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-3">
            <a href="https://898.tv/sos1979" target="_blank" rel="noopener noreferrer" className="col-span-2 flex items-center justify-center gap-2 min-h-12 rounded-xl border border-white/15 text-white font-semibold">
              <MonitorSmartphone className="h-4 w-4" /> תמיכה מרחוק
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.anydesk.anydeskandroid" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 min-h-11 rounded-xl bg-white/5 text-white/80 text-sm">
              <Smartphone className="h-4 w-4" /> אנדרואיד
            </a>
            <a href="https://apps.apple.com/us/app/anydesk-remote-desktop/id1176131273" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 min-h-11 rounded-xl bg-white/5 text-white/80 text-sm">
              <Apple className="h-4 w-4" /> אייפון
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
