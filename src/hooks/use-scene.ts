import { useEffect, useRef, useState } from "react";
import { useStill } from "@/lib/motion";
import { askStage } from "@/lib/stage";

interface SceneOptions {
  /** אורך הסצנה, עד 5 שניות. */
  ms: number;
  /** כמה מהאלמנט צריך להיות על המסך. */
  threshold: number;
  /** המתנה לפני הבקשה, למשל עד שהכרטיס סיים להופיע. */
  lead?: number;
}

/**
 * סצנה קצרה שרצה פעם אחת כשמגיעים אליה.
 * scene-wait = לפני, scene-play = רצה, בלי מחלקה = המצב הסופי. בלי תנועה תמיד מוצג המצב הסופי.
 */
export const useScene = <T extends HTMLElement>({ ms, threshold, lead = 0 }: SceneOptions) => {
  const ref = useRef<T>(null);
  const over = useRef(false);
  const still = useStill();
  const [phase, setPhase] = useState<"wait" | "play" | "done">("wait");

  useEffect(() => {
    const el = ref.current;
    if (!el || over.current) return;
    let leave: (() => void) | undefined;
    let timer = 0;
    let playing = false;
    const finish = () => {
      over.current = true;
      io?.disconnect();
      window.clearTimeout(timer);
      leave?.();
      setPhase("done");
    };
    const io = !still && "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          const e = entries[entries.length - 1];
          if (playing) {
            if (!e.isIntersecting) finish(); // גללו הלאה: מפנים את הבמה
          } else if (e.intersectionRatio >= threshold - 0.01) {
            leave ??= askStage(() => {
              playing = true;
              setPhase("play");
              timer = window.setTimeout(finish, ms);
            }, lead);
          } else {
            leave?.();
            leave = undefined;
          }
        }, { threshold: [0, threshold] })
      : undefined;
    if (io) io.observe(el);
    else finish();
    return () => {
      io?.disconnect();
      window.clearTimeout(timer);
      leave?.();
    };
  }, [still, ms, threshold, lead]);

  return { ref, cls: still || phase === "done" ? "" : `scene-${phase}` };
};
