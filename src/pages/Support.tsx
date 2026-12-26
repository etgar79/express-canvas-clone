import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AccessibilityMenu } from "@/components/AccessibilityMenu";
import { SkipLink } from "@/components/SkipLink";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { useReveal } from "@/hooks/use-reveal";
import { Mail, Smartphone, Apple, FileText, Package, Bot, Terminal, LockKeyhole, MonitorSmartphone, MessageCircle, Phone, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { RemoteScene } from "@/components/RemoteScene";
import { DrawCheck } from "@/components/DrawCheck";
import type { LucideIcon } from "lucide-react";

type Tool = { icon: LucideIcon; title: string; description: string; href: string; external: boolean; cta: string };

const tools: Tool[] = [
  {
    icon: LockKeyhole,
    title: "התקנת Action1 (לטכנאי)",
    description: "התקנת סוכן Action1 – גישה מוגנת בסיסמה.",
    href: "/install/",
    external: false,
    cta: "התקנת Action1",
  },
  {
    icon: Mail,
    title: "תמיכה מרחוק",
    description: "חיבור מרחוק למחשב שלכם דרך תוכנה מאובטחת – אתם רואים הכול ויכולים לנתק בכל רגע.",
    href: "https://898.tv/sos1979",
    external: true,
    cta: "התחברו עכשיו",
  },
  {
    icon: Smartphone,
    title: "AnyDesk לאנדרואיד",
    description: "הורדת אפליקציית AnyDesk לטלפון אנדרואיד, לתמיכה מרחוק גם בנייד.",
    href: "https://play.google.com/store/apps/details?id=com.anydesk.anydeskandroid",
    external: true,
    cta: "הורדה מ-Google Play",
  },
  {
    icon: Apple,
    title: "AnyDesk לאייפון",
    description: "הורדת אפליקציית AnyDesk לאייפון ולאייפד, לתמיכה מרחוק גם בנייד.",
    href: "https://apps.apple.com/us/app/anydesk-remote-desktop/id1176131273",
    external: true,
    cta: "הורדה מ-App Store",
  },
  {
    icon: FileText,
    title: "קבצי עזר",
    description: "מדריכים, טפסים וקבצי עזר שימושיים – הכל במקום אחד.",
    href: "https://ilanmitzpe.sharepoint.com/:f:/g/test/IgA2xOcnJhq5SJzGV2NYP3YIAWn9D_mhz5CS76waDaHvUsI",
    external: true,
    cta: "פתחו את התיקייה",
  },
  {
    icon: Package,
    title: "תוכנות זמניות",
    description: "תוכנות וכלים זמניים להורדה, לפי הצורך ובהתאמה אישית.",
    href: "https://ilanmitzpe.sharepoint.com/:f:/g/test/IgBkQ8-w-QnbRo_jt4-DeWD5AWP4ugZANXLok7VPr6UhYcM",
    external: true,
    cta: "פתחו את התיקייה",
  },
  {
    icon: Bot,
    title: "בוט טכנאים",
    description: "הבוט החכם שלי לטכנאים – תשובות מהירות וכלים מקצועיים.",
    href: "https://script.google.com/macros/s/AKfycbyD2n-9G0ncG_fEYvvN9ZzeJQqQ5QVdRBge4Jz1PCnRejUojUb33bUaTjfEbpo8dcLmDQ/exec",
    external: true,
    cta: "פתחו את הבוט",
  },
  {
    icon: Terminal,
    title: "מאבחן תקלות",
    description: "אבחון תקלות חכם מבוסס AI – מתארים את הבעיה ומקבלים כיוון לפתרון.",
    href: "/diagnostics/",
    external: false,
    cta: "לאבחון תקלות",
  },
];

const groups = [
  { title: "תמיכה מרחוק בנייד", eyebrow: "לטלפון", items: ["AnyDesk לאנדרואיד", "AnyDesk לאייפון"] },
  { title: "קבצים ותוכנות", eyebrow: "להורדה", items: ["קבצי עזר", "תוכנות זמניות"] },
  { title: "כלים חכמים", eyebrow: "לבד, בלי לחכות", items: ["מאבחן תקלות", "בוט טכנאים", "התקנת Action1 (לטכנאי)"] },
];
const byTitle = (t: string) => tools.find((x) => x.title === t)!;

const ToolCard = ({ tool }: { tool: Tool }) => {
  const inner = (
    <>
      <span className="icon-tile h-12 w-12 flex-none" aria-hidden="true"><tool.icon className="h-6 w-6" /></span>
      <span className="flex-1">
        <span className="block text-lg font-bold">{tool.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{tool.description}</span>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent-text">
          {tool.cta} <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </>
  );
  const cls = "reveal card-lift flex h-full items-start gap-4 rounded-2xl border bg-card p-5 text-right";
  return tool.external ? (
    <a href={tool.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link to={tool.href} className={cls}>{inner}</Link>
  );
};

const Support = () => {
  useReveal();
  const [opened, setOpened] = useState(false); // לחצו על "התחברו עכשיו". לא יודעים אם ההורדה הסתיימה, ולכן לא כותבים את זה.
  useEffect(() => {
    document.title = "ללקוחות קיימים | Tech Therapy – אתגר אהרוני";
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = "כל הכלים ללקוחות Tech Therapy של אתגר אהרוני: תמיכה מרחוק, AnyDesk לאנדרואיד ולאייפון, קבצי עזר וכלים נוספים במקום אחד.";
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://1979.co.il/support/";
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", "https://1979.co.il/support/");
  }, []);

  return (
    <div className="min-h-screen" dir="rtl">
      <SkipLink />
      <Header />
      <main id="main-content" className="pt-[68px] lg:pt-[76px]">
        <section className="bg-background">
          <div className="container px-4 py-12 md:py-16">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="text-center lg:text-right">
                <span className="eyebrow animate-fade-in">ללקוחות קיימים</span>
                <h1 className="animate-fade-in mt-6 text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[4rem] font-display font-bold text-foreground">
                  משהו לא עובד? <span className="text-gradient-accent">בואו נתחבר.</span>
                </h1>
                <p className="animate-fade-in mx-auto lg:mx-0 mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-muted-foreground" style={{ animationDelay: "0.15s" }}>
                  תמיכה מרחוק, קבצי עזר וכלים שימושיים, הכול כאן. אפשר גם פשוט לכתוב לי.
                </p>
                <div className="animate-fade-in mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3" style={{ animationDelay: "0.3s" }}>
                  <Button asChild size="lg" variant="ghost" className="min-h-14 rounded-2xl px-6 text-base font-semibold text-foreground border border-border hover:bg-secondary hover:text-foreground">
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle className="ml-2 h-5 w-5" />וואטסאפ</a>
                  </Button>
                  <Button asChild size="lg" variant="ghost" className="min-h-14 rounded-2xl px-6 text-base font-semibold text-foreground border border-border hover:bg-secondary hover:text-foreground">
                    <a href="tel:+972545368629"><Phone className="ml-2 h-5 w-5" />054-536-8629</a>
                  </Button>
                </div>
              </div>

              {/* כרטיס תמיכה מרחוק */}
              <div className="animate-fade-in ai-desk text-right" style={{ animationDelay: "0.2s", paddingBottom: 20 }}>
                <div className="flex items-center gap-3 pb-4 text-sm text-muted-foreground">
                  <b className="font-semibold text-foreground">תמיכה מרחוק</b>
                  <span className="ms-auto text-muted-foreground">שני צעדים</span>
                </div>
                <div className={`ai-tile support-step flex !min-h-0 ${opened ? "is-done" : "ai-tile-hot"}`}>
                  <small>שלב 1{opened && <DrawCheck className="h-5 w-5 text-primary dark:text-foreground" />}</small>
                  <p className="text-xl font-bold text-foreground">לוחצים על הכפתור ומורידים את התוכנה</p>
                </div>
                <div className={`ai-tile support-step mt-3 flex !min-h-0 ${opened ? "ai-tile-hot" : ""}`}>
                  <small>שלב 2</small>
                  <p className="text-lg font-semibold text-foreground">מקריאים לי את המספר שמופיע. אתם רואים הכול ויכולים לנתק בכל רגע.</p>
                  {opened && (
                    <a href="tel:+972545368629" className="support-call">
                      <Phone className="h-5 w-5" aria-hidden="true" />התקשרו להקריא את המספר
                    </a>
                  )}
                </div>
                <p className="sr-only" role="status">{opened ? "עוברים לשלב 2: התקשרו להקריא לי את המספר שמופיע בתוכנה." : ""}</p>
                <Button asChild size="lg" className="btn-shine mt-4 min-h-14 w-full rounded-2xl px-8 text-lg font-bold text-navy-950 hover:brightness-105" style={{ background: "var(--gradient-button)" }}>
                  <a href={byTitle("תמיכה מרחוק").href} target="_blank" rel="noopener noreferrer" onClick={() => setOpened(true)}><MonitorSmartphone className="ml-2 h-5 w-5" />התחברו עכשיו</a>
                </Button>
                <RemoteScene />
              </div>
            </div>
          </div>
        </section>

        {groups.map((g, gi) => (
          <section key={g.title} className={gi === 0 ? "pt-16 md:pt-20 pb-10" : gi === groups.length - 1 ? "pb-16 md:pb-24" : "pb-10"}>
            <div className="container mx-auto max-w-6xl px-4">
              <div className="reveal mb-5 flex items-baseline gap-3">
                <h2 className="text-2xl md:text-3xl font-display font-bold">{g.title}</h2>
                <span className="eyebrow">{g.eyebrow}</span>
              </div>
              <div className={`grid gap-4 ${g.items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                {g.items.map((t) => <ToolCard key={t} tool={byTitle(t)} />)}
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
      <WhatsAppFloat />
      <AccessibilityMenu />
    </div>
  );
};

export default Support;
