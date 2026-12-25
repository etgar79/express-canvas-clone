import { useCallback, useEffect, useRef } from "react";
import emblem from "@/assets/logo-emblem-clean-256.webp";
import sprite from "@/assets/logo-like-sprite.webp";

// גיליון: 42 פריימים ב-7 עמודות, כל אחד 267×256, 30 בשנייה. הפריים הראשון זהה לסמל, שהוא הלוגו המקורי עם קצה נקי.
const FRAMES = 42;
const COLS = 7;
const ROWS = 6;
const FPS = 30;
const START_MS = 900;

/** הסמל בכותרת: היד של הלוגו יוצאת, עושה לייק וחוזרת. פעם אחת בטעינה, ושוב במעבר עכבר או בנגיעה. */
export const LogoMark = ({ className }: { className: string }) => {
  const img = useRef<HTMLImageElement>(null);
  const hand = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);
  const ready = useRef(false);

  const play = useCallback(() => {
    const i = img.current;
    const h = hand.current;
    if (!i || !h || !ready.current || raf.current) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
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
        return;
      }
      h.style.backgroundPosition = `${((n % COLS) / (COLS - 1)) * 100}% ${(Math.floor(n / COLS) / (ROWS - 1)) * 100}%`;
      h.style.transform = `scale(${1 + 0.3 * Math.min(1, Math.sin(Math.PI * p) * 1.4)})`;
      h.style.opacity = "1";
      i.style.opacity = "0";
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    const timer = window.setTimeout(() => {
      const pre = new Image();
      pre.src = sprite;
      pre.decode().then(() => {
        if (!alive || !hand.current) return;
        hand.current.style.backgroundImage = `url(${sprite})`;
        ready.current = true;
        play();
      }, () => undefined);
    }, START_MS);
    return () => {
      alive = false;
      window.clearTimeout(timer);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [play]);

  return (
    <span className={`relative block ${className}`} onPointerEnter={play}>
      <img ref={img} src={emblem} alt="" aria-hidden="true" width={52} height={52} className="h-full w-full" />
      <span
        ref={hand}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full opacity-0"
        style={{ width: `${(267 / 256) * 100}%`, backgroundSize: `${COLS * 100}% ${ROWS * 100}%`, transformOrigin: "48% 50%" }}
      />
    </span>
  );
};
