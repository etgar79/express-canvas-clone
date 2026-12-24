import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AccessibilityMenu } from "@/components/AccessibilityMenu";
import { SkipLink } from "@/components/SkipLink";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp.mjs";
import { Copy, CheckCircle, RefreshCw, Terminal, Search, MessageCircle, MonitorSmartphone, ChevronDown, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Issue = { id: number; description: string; script: string; category: string };

// הגנה כפולה: לא מציגים סקריפט עם סודות, ולא "תקלות" שהן בעצם שורות קוד שנשברו מהגיליון.
const SECRET_RE = /(secret|token|password|apikey|api_key)\s*=|script\.google\.com\/macros/i;
// שורות פנימיות/שבורות בגיליון שאסור שיופיעו ללקוחות (קישור התקנה פרטי של Action1, איסוף נתונים, קטעים חתוכים).
const INTERNAL_RE = /action1\.com|^\s*#\s*Tech Therapy - מערכת איסוף/i;
const HIDDEN = new Set(["נתונים לדריב", "הצלחתי", "התקנת איגנט", "כרטיס חכם תיקון"]);
const CODE_LINE_RE = /^\s*(\$|#|\[|\{|\}|\)|try\b|catch\b|if\b|else\b|foreach\b|Write-Host\b|Remove-Item\b|[A-Za-z_][\w-]*\s*=)/i;

const howTo = [
  { n: "1", t: "בוחרים תקלה", s: "מהרשימה או בחיפוש" },
  { n: "2", t: "מעתיקים את הסקריפט", s: "כפתור אחד" },
  { n: "3", t: "מריצים כמנהל", s: "Run as Administrator" },
];

export default function Diagnostics() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [copied, setCopied] = useState<number | null>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const fetchIssues = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fnError } = await supabase.functions.invoke("fetch-issues");
      if (fnError) throw fnError;
      if (data?.error) throw new Error(data.error);
      setIssues(
        ((data.issues || []) as Issue[]).filter(
          (i) => !!i.description && !HIDDEN.has(i.description.trim()) && !INTERNAL_RE.test(i.script || "") && !SECRET_RE.test(i.description) && !SECRET_RE.test(i.script || "") && !CODE_LINE_RE.test(i.description),
        ),
      );
    } catch (e: any) {
      setError(e?.message || "שגיאה בטעינת נתונים");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
    document.title = "מאבחן תקלות חינמי | Tech Therapy – אתגר אהרוני";
    let d = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!d) { d = document.createElement("meta"); d.name = "description"; document.head.appendChild(d); }
    d.content = "מאבחן תקלות מחשב חינמי: בוחרים תקלה נפוצה, מעתיקים סקריפט תיקון ומריצים. לא הסתדר? אתגר מתחבר מרחוק.";
    let c = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!c) { c = document.createElement("link"); c.rel = "canonical"; document.head.appendChild(c); }
    c.href = "https://1979.co.il/diagnostics/";
  }, []);

  const categories = useMemo(() => ["all", ...Array.from(new Set(issues.map((i) => i.category).filter(Boolean)))], [issues]);
  const shown = issues.filter((i) => i.description.includes(q.trim()) && (cat === "all" || i.category === cat));

  const copy = (i: Issue) => {
    navigator.clipboard.writeText(i.script);
    setCopied(i.id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen" dir="rtl">
      <SkipLink />
      <Header />
      <main id="main-content" className="pt-[68px] lg:pt-[76px]">
        <section className="hero-light relative overflow-hidden">
          <div className="absolute inset-0 hero-light-grid" aria-hidden="true" />
          <div className="container relative z-10 px-4 pt-12 pb-10 md:pt-16 text-center">
            <span className="eyebrow animate-fade-in">כלי חינמי · בלי הרשמה</span>
            <h1 className="animate-fade-in mx-auto mt-5 max-w-[22ch] text-[2.4rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem] font-display font-bold text-foreground">
              תקלה במחשב? <span className="text-gradient-accent">נסו לתקן לבד.</span>
            </h1>
            <p className="animate-fade-in mx-auto mt-5 max-w-2xl text-lg md:text-xl leading-relaxed text-muted-foreground" style={{ animationDelay: "0.12s" }}>
              אספתי כאן פתרונות מוכנים לתקלות הנפוצות שאני פוגש. <b className="text-foreground">לא הסתדר? אני מתחבר מרחוק.</b>
            </p>
            <ol className="hero-meter diag-steps animate-fade-in" aria-label="איך זה עובד" style={{ animationDelay: "0.2s" }}>
              {howTo.map((h) => (
                <li key={h.n}><span className="diag-n" aria-hidden="true">{h.n}</span>{h.t}<small>{h.s}</small></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pb-16 md:pb-24">
          <div className="container mx-auto max-w-3xl px-4">
            <div className="agent-demo !mt-0 text-right">
              {loading && (
                <div className="py-14 text-center" role="status">
                  <Loader2 className="mx-auto h-10 w-10 animate-spin text-accent" aria-hidden="true" />
                  <p className="mt-4 text-lg font-semibold">טוען פתרונות…</p>
                </div>
              )}

              {!loading && (error || issues.length === 0) && (
                <div className="py-10 text-center">
                  <p className="text-xl font-bold">הרשימה לא נטענה כרגע.</p>
                  <p className="mt-2 text-muted-foreground">אפשר לנסות שוב, או פשוט לכתוב לי ואני אעזור.</p>
                  <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                    <Button onClick={fetchIssues} variant="outline" className="min-h-12 rounded-2xl px-6"><RefreshCw className="ml-2 h-4 w-4" />נסו שוב</Button>
                    <Button asChild className="min-h-12 rounded-2xl px-6 font-bold text-navy-950" style={{ background: "var(--gradient-button)" }}>
                      <a href={whatsappUrl("fault")} target="_blank" rel="noopener noreferrer"><MessageCircle className="ml-2 h-4 w-4" />כתבו לי בוואטסאפ</a>
                    </Button>
                  </div>
                </div>
              )}

              {!loading && !error && issues.length > 0 && (
                <>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-xl md:text-2xl font-display font-bold">מה לא עובד?</h2>
                    <span className="text-sm text-muted-foreground">{issues.length} פתרונות מוכנים</span>
                  </div>
                  <div className="relative mt-4">
                    <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                    <input
                      type="search"
                      aria-label="חיפוש תקלה"
                      placeholder="למשל: מדפסת, אינטרנט, איטי…"
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      className="w-full min-h-12 rounded-2xl border border-border bg-background pr-12 pl-4 text-base focus:outline-none focus:ring-2 focus:ring-accent/40"
                    />
                  </div>
                  {categories.length > 2 && (
                    <div className="agent-pills !justify-start !mt-3" role="group" aria-label="סינון לפי נושא">
                      {categories.map((c) => (
                        <button key={c} type="button" aria-pressed={cat === c} aria-selected={cat === c} className="agent-pill" onClick={() => setCat(c)}>
                          {c === "all" ? "הכל" : c}
                        </button>
                      ))}
                    </div>
                  )}

                  <ul className="mt-5 space-y-2.5">
                    {shown.map((i) => {
                      const isOpen = open === i.id;
                      return (
                        <li key={i.id} className={`diag-item ${isOpen ? "open" : ""}`}>
                          <button type="button" className="diag-q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i.id)}>
                            <span className="flex-1 text-right">{i.description}</span>
                            {categories.length > 2 && i.category && <span className="diag-cat">{i.category}</span>}
                            <ChevronDown className="h-5 w-5 shrink-0 transition-transform" aria-hidden="true" style={{ transform: isOpen ? "rotate(180deg)" : undefined }} />
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-4">
                              <div className="diag-code">
                                <div className="flex items-center gap-2 pb-2 text-xs font-semibold text-muted-foreground">
                                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" /> סקריפט תיקון · להריץ כמנהל
                                  <button type="button" onClick={() => copy(i)} className="ms-auto inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-navy-950" style={{ background: "var(--gradient-button)" }}>
                                    {copied === i.id ? <><CheckCircle className="h-3.5 w-3.5" aria-hidden="true" />הועתק</> : <><Copy className="h-3.5 w-3.5" aria-hidden="true" />העתקה</>}
                                  </button>
                                </div>
                                <pre dir="ltr">{i.script}</pre>
                              </div>
                              <p className="mt-3 text-sm text-muted-foreground">
                                לא עזר? <a className="font-semibold text-accent-text underline underline-offset-4" href={whatsappUrl("fault")} target="_blank" rel="noopener noreferrer">כתבו לי</a> ואני מתחבר מרחוק.
                              </p>
                            </div>
                          )}
                        </li>
                      );
                    })}
                    {shown.length === 0 && <li className="py-8 text-center text-muted-foreground">לא מצאתי תקלה כזו. <a className="font-semibold text-accent-text underline" href={whatsappUrl("fault")} target="_blank" rel="noopener noreferrer">כתבו לי מה קרה</a></li>}
                  </ul>
                </>
              )}
            </div>

            <div className="diag-help mt-6">
              <div>
                <p className="text-lg font-bold">מעדיפים שאני אטפל?</p>
                <p className="text-sm text-muted-foreground">מורידים תוכנה קטנה, מקריאים לי מספר, ואני מתקן מרחוק.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button asChild className="min-h-12 rounded-2xl px-5 font-bold text-navy-950" style={{ background: "var(--gradient-button)" }}>
                  <a href="https://898.tv/sos1979" target="_blank" rel="noopener noreferrer"><MonitorSmartphone className="ml-2 h-4 w-4" />תמיכה מרחוק</a>
                </Button>
                <Button asChild variant="outline" className="min-h-12 rounded-2xl px-5">
                  <Link to="/support/">כל הכלים ללקוחות</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <AccessibilityMenu />
    </div>
  );
}
