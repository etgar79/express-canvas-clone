import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/LogoMark";
import { useStill } from "@/lib/motion";
import { askStage } from "@/lib/stage";

type Pt = [number, number];
type Trace = { pts: Pt[]; len: number };
type Layout = { w: number; h: number; stacked: boolean; traces: Trace[] };

const CUT = 9; // הפינה החתוכה של פס במעגל חשמלי

/** פינות ישרות הופכות לפינות חתוכות, כמו על לוח אם. */
const chamfer = (p: Pt[]): Pt[] => {
  const out: Pt[] = [p[0]];
  for (let i = 1; i < p.length - 1; i++) {
    const [a, b, c] = [p[i - 1], p[i], p[i + 1]];
    const to = (q: Pt): Pt => {
      const d = Math.hypot(q[0] - b[0], q[1] - b[1]) || 1;
      const k = Math.min(CUT, d / 2) / d;
      return [b[0] + (q[0] - b[0]) * k, b[1] + (q[1] - b[1]) * k];
    };
    out.push(to(a), to(c));
  }
  out.push(p[p.length - 1]);
  return out;
};
const trace = (raw: Pt[]): Trace => {
  const pts = chamfer(raw);
  return { pts, len: pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0) };
};
const d = (t: Trace) => "M" + t.pts.map((q) => q.map((n) => n.toFixed(1)).join(" ")).join("L");

/** מדידה לפי offset (לא מושפע מאנימציית הכניסה של הכרטיסים). */
const measure = (root: HTMLElement, logo: HTMLElement): Layout | null => {
  const grid = root.querySelector<HTMLElement>("[data-trace-grid]");
  const cards = grid ? (Array.from(grid.children) as HTMLElement[]) : [];
  if (!cards.length) return null;
  const right = Math.max(...cards.map((c) => c.offsetLeft + c.offsetWidth));
  const top = cards[0].offsetTop;
  const cols = cards.filter((c) => c.offsetTop === top).length;
  const box = cards.map((c, i) => {
    const icon = c.querySelector<HTMLElement>(".icon-tile")!;
    return { i, row: Math.floor(i / cols), right: c.offsetLeft + c.offsetWidth, top: c.offsetTop, ix: c.offsetLeft + icon.offsetLeft + icon.offsetWidth / 2, iy: c.offsetTop + icon.offsetTop + icon.offsetHeight / 2 };
  });
  const lx = logo.offsetLeft + logo.offsetWidth / 2;
  const ly = logo.offsetTop + logo.offsetHeight;
  const size = { w: root.offsetWidth, h: root.offsetHeight };

  if (cols === 1) {
    const x = right + 8;
    return { ...size, stacked: true, traces: box.map((b, i) => trace(i === 0
      ? [[lx, ly], [lx, ly + 12], [x, ly + 12], [x, b.iy], [b.right, b.iy]]
      : [[x, box[i - 1].iy - CUT], [x, b.iy], [b.right, b.iy]])) };
  }
  const gap = cards[0].offsetLeft - (cards[1].offsetLeft + cards[1].offsetWidth);
  const goal = box.map((b) => ({ ...b, x: b.row === 0 ? b.ix : b.right + (b.right === right ? 7 : gap / 2) + (b.row - 1) * 4 }));
  // הרחוק ביותר יוצא ראשון: כך אף פס לא חוצה פס אחר
  const order = [...goal].sort((a, b) => b.x - a.x);
  const traces: Trace[] = [];
  order.forEach((b, k) => {
    const x0 = lx + ((order.length - 1) / 2 - k) * 7;
    const y = top - 42 + k * 5;
    traces[b.i] = trace(b.row === 0 ? [[x0, ly - 4], [x0, y], [b.x, y], [b.x, b.top]] : [[x0, ly - 4], [x0, y], [b.x, y], [b.x, b.iy], [b.right, b.iy]]);
  });
  return { ...size, stacked: false, traces };
};

const LEAD_MS = 450; // הכרטיסים מסיימים להופיע
const LIKE_MS = 1450;

/**
 * האצבע בלוגו לוחצת על השבב, האות יוצא בפסים ומגיע לכל כרטיס, והיד מסיימת בלייק.
 * במחשב סצנה אחת לכל הכרטיסים. בטלפון כל כרטיס בתורו, כשמגיעים אליו.
 */
export const ServiceTraces = ({ onArrive }: { onArrive: (i: number) => void }) => {
  const still = useStill();
  const root = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const played = useRef(new Set<number>());
  const arrive = useRef(onArrive);
  arrive.current = onArrive;
  const [box, setBox] = useState<Layout | null>(null);
  const [like, setLike] = useState(0);

  useLayoutEffect(() => {
    const wrap = root.current?.parentElement;
    if (!wrap || !logo.current) return;
    const go = () => setBox((old) => {
      const now = measure(wrap, logo.current!);
      return JSON.stringify(now) === JSON.stringify(old) ? old : now;
    });
    go();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(go);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    const grid = el?.parentElement?.querySelector<HTMLElement>("[data-trace-grid]");
    if (!el || !box || !grid) return;
    const light = (i: number) => el.querySelector(`[data-lit="${i}"]`)?.classList.add("is-on");
    if (still || !("IntersectionObserver" in window)) {
      box.traces.forEach((_, i) => { played.current.add(i); light(i); });
      return;
    }
    played.current.forEach(light);

    /** כדור אור שנוסע על הפס. מחזיר מתי הגיע. */
    const send = (i: number, delay: number, anims: Animation[]) => {
      const t = box.traces[i];
      const duration = Math.max(380, Math.min(1150, t.len * 0.85));
      let at = 0;
      const path = t.pts.map((q, n) => {
        if (n) at += Math.hypot(q[0] - t.pts[n - 1][0], q[1] - t.pts[n - 1][1]);
        return { transform: `translate(${q[0]}px, ${q[1]}px)`, offset: Math.min(1, at / t.len) };
      });
      el.querySelectorAll<HTMLElement>(`[data-spark="${i}"]`).forEach((s, n) => {
        const o = { duration, delay: delay + n * 13 };
        const bright = 1 - n * 0.18;
        anims.push(s.animate(path, o), s.animate([{ opacity: 0 }, { opacity: bright, offset: 0.08 }, { opacity: bright, offset: 0.92 }, { opacity: 0 }], o));
      });
      return delay + duration;
    };

    const cards = Array.from(grid.children) as HTMLElement[];
    const all = cards.map((_, i) => i);
    const scenes = box.stacked ? all.map((i) => ({ el: cards[i], ids: [i] })) : [{ el: grid as HTMLElement, ids: all }];

    const stops = scenes.filter((s) => !s.ids.every((i) => played.current.has(i))).map(({ el: watched, ids }) => {
      const anims: Animation[] = [];
      const timers: number[] = [];
      let leave: (() => void) | undefined;
      let playing = false;
      const stop = () => {
        io.disconnect();
        timers.forEach(clearTimeout);
        anims.forEach((a) => a.cancel());
        if (playing) ids.forEach(light);
        leave?.();
      };
      const start = () => {
        playing = true;
        const ends = ids.map((i, n) => {
          played.current.add(i);
          const end = send(i, 150 + n * 150, anims);
          timers.push(window.setTimeout(() => { light(i); arrive.current(i); }, end));
          return end;
        });
        let end = Math.max(...ends);
        if (ids.includes(0)) {
          timers.push(window.setTimeout(() => setLike((n) => n + 1), end + 100));
          end += 100 + LIKE_MS;
        }
        timers.push(window.setTimeout(stop, end));
      };
      const io = new IntersectionObserver((entries) => {
        const e = entries[entries.length - 1];
        if (playing) {
          if (!e.isIntersecting) stop(); // גללו הלאה: מפנים את הבמה
        } else if (e.intersectionRatio >= 0.34) {
          leave ??= askStage(start, LEAD_MS);
        } else {
          leave?.();
          leave = undefined;
        }
      }, { threshold: [0, 0.35] });
      io.observe(watched);
      return stop;
    });
    return () => stops.forEach((s) => s());
  }, [box, still]);

  return (
    <div ref={root} className="traces" aria-hidden="true">
      {box && (
        <svg className="traces-svg" width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`} fill="none">
          {box.traces.map((t, i) => <path key={i} className="trace-base" d={d(t)} />)}
          {box.traces.map((t, i) => {
            const [x, y] = t.pts[t.pts.length - 1];
            return <g key={i} data-lit={i} className="trace-lit"><path d={d(t)} /><circle cx={x} cy={y} r={3.5} /></g>;
          })}
        </svg>
      )}
      {box?.traces.map((_, i) => [0, 1, 2, 3, 4].map((n) => <i key={`${i}-${n}`} data-spark={i} className={`trace-spark spark-${n}`} />))}
      <div ref={logo} className="traces-logo"><LogoMark className="h-full w-full" cue={like} /></div>
    </div>
  );
};
