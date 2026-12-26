import { useCallback, useEffect, useRef } from "react";
import { isMotionOff, isStill, useMotionOff } from "@/lib/motion";
import { isStageBusy, logoMoves } from "@/lib/stage";
import emblem from "@/assets/logo-emblem-clean-256.webp";
import emblemLarge from "@/assets/logo-emblem-clean-512.webp";
import sprite from "@/assets/logo-like-sprite.webp";
import spriteLarge from "@/assets/logo-like-sprite-512.webp";

// גיליון: 42 פריימים ב-7 עמודות, 30 בשנייה, כל אחד ביחס 267:256. הפריים הראשון זהה לסמל, שהוא הלוגו המקורי עם קצה נקי.
const FRAMES = 42;
const COLS = 7;
const ROWS = 6;
const FPS = 30;
const START_MS = 900;
const LOOP_MS = 2500; // תנועה של 1.4 שניות ונשימה קצרה
const CALM_MS = 8000;
const CALM_TIMES = 3;
const LIKE_FRAME = 20; // האגודל למעלה, חד

const framePos = (n: number) => `${((n % COLS) / (COLS - 1)) * 100}% ${(Math.floor(n / COLS) / (ROWS - 1)) * 100}%`;

/** "הפחתת תנועה" (גם חיסכון בסוללה באנדרואיד): היד זזה במקום, שלוש פעמים, בלי לופ ובלי שהלוגו גדל. */
const calm = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

interface LogoMarkProps {
  className: string;
  /** ללוגו הגדול: קובץ בחדות כפולה, שנטען רק כשמגיעים אליו. */
  large?: boolean;
  alt?: string;
  /** מנוגן רק לפי אות מבחוץ: כל שינוי במספר מפעיל לייק אחד, בלי לופ. */
  cue?: number;
}

/** הלוגו: היד יוצאת, עושה לייק וחוזרת. בלופ כל עוד הוא על המסך, וגם במעבר עכבר או בנגיעה. */
export const LogoMark = ({ className, large = false, alt = "", cue }: LogoMarkProps) => {
  const box = useRef<HTMLSpanElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const hand = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);
  const ready = useRef(false);
  const rest = useRef<(() => void) | null>(null);
  const sheet = large ? spriteLarge : sprite;
  const stopped = useMotionOff();
  const cued = cue !== undefined;
  const waiting = useRef(false); // האות הגיע לפני שהגיליון נטען

  const play = useCallback(() => {
    const i = img.current;
    const h = hand.current;
    if (!i || !h || !ready.current || raf.current || isMotionOff() || (!cued && isStageBusy())) return;
    if (!cued) rest.current = logoMoves();
    const zoom = calm() ? 0 : large || cued ? 0.12 : 0.3;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const n = Math.floor(((now - start) / 1000) * FPS);
      const p = Math.min(1, n / (FRAMES - 1));
      if (n >= FRAMES) {
        i.style.opacity = "";
        h.style.opacity = "0";
        h.style.transform = "";
        raf.current = 0;
        rest.current?.();
        return;
      }
      h.style.backgroundPosition = framePos(n);
      h.style.transform = `scale(${1 + zoom * Math.min(1, Math.sin(Math.PI * p) * 1.4)})`;
      h.style.opacity = "1";
      i.style.opacity = "0";
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [large, cued]);

  useEffect(() => {
    if (!box.current || stopped) return;
    const still = img.current;
    const moving = hand.current;
    let alive = true;
    let timer = 0;
    let left = 0;
    const next = () => {
      if (cued) return;
      play();
      if (--left > 0) timer = window.setTimeout(next, calm() ? CALM_MS : LOOP_MS);
    };
    const begin = () => {
      if (ready.current) return next();
      const pre = new Image();
      pre.src = sheet;
      pre.decode().then(() => {
        if (!alive || !hand.current) return;
        hand.current.style.backgroundImage = `url(${sheet})`;
        ready.current = true;
        if (waiting.current) { waiting.current = false; play(); }
        if (left > 0) next();
      }, () => undefined);
    };
    const seen = new IntersectionObserver(([e]) => {
      window.clearTimeout(timer);
      left = !e.isIntersecting ? 0 : calm() ? CALM_TIMES : Infinity;
      if (e.isIntersecting) timer = window.setTimeout(begin, cued ? 0 : START_MS);
    }, { threshold: 0.6 });
    seen.observe(box.current);
    return () => {
      alive = false;
      seen.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
      rest.current?.();
      // עצירה באמצע התנועה מחזירה את הלוגו הרגיל
      if (still) still.style.opacity = "";
      if (moving) { moving.style.opacity = "0"; moving.style.transform = ""; }
    };
  }, [play, sheet, stopped, cued]);

  useEffect(() => {
    if (!cue) return;
    if (ready.current) play();
    else waiting.current = true;
  }, [cue, play]);

  return (
    <span ref={box} className={`relative block ${className}`} onPointerEnter={cued ? undefined : play}>
      <img
        ref={img}
        src={large ? emblemLarge : emblem}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        width={large ? 280 : 52}
        height={large ? 280 : 52}
        loading={large ? "lazy" : undefined}
        className="h-full w-full"
      />
      <span
        ref={hand}
        aria-hidden="true"
        data-logo-hand=""
        className="pointer-events-none absolute left-0 top-0 h-full opacity-0"
        style={{ width: `${(267 / 256) * 100}%`, backgroundSize: `${COLS * 100}% ${ROWS * 100}%`, transformOrigin: "48% 50%" }}
      />
    </span>
  );
};

/** היד של הלוגו עושה לייק פעם אחת ונשארת שם. בלי תנועה: תמונה של הלייק. */
export const LikeOnce = ({ className }: { className: string }) => {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const h = el.current;
    if (!h || isStill()) return;
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const n = isMotionOff() ? LIKE_FRAME : Math.min(LIKE_FRAME, Math.floor(((now - start) / 1000) * FPS));
      h.style.backgroundPosition = framePos(n);
      if (n < LIKE_FRAME) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <span
      ref={el}
      aria-hidden="true"
      data-like=""
      className={`block ${className}`}
      style={{ aspectRatio: "267 / 256", backgroundImage: `url(${sprite})`, backgroundSize: `${COLS * 100}% ${ROWS * 100}%`, backgroundPosition: framePos(LIKE_FRAME) }}
    />
  );
};
