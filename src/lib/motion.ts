import { useSyncExternalStore } from "react";

// "עצירת אנימציות" מתפריט הנגישות. נשמר בדפדפן של הגולש בלבד, ונשאר גם במעבר בין עמודים.
const KEY = "a11y-motion-off";
const CLS = "motion-off";
const EVT = "motion-change";
const media = () => window.matchMedia?.("(prefers-reduced-motion: reduce)");

export const isMotionOff = () => document.documentElement.classList.contains(CLS);

/** בלי תנועה: הגולש עצר אותה כאן, או ביקש "הפחתת תנועה" במכשיר. */
export const isStill = () => isMotionOff() || !!media()?.matches;

export const setMotionOff = (off: boolean) => {
  document.documentElement.classList.toggle(CLS, off);
  try {
    if (off) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch { /* גלישה פרטית: עובד עד סגירת הדף */ }
  window.dispatchEvent(new Event(EVT));
};

/** נקרא פעם אחת לפני הציור הראשון. */
export const restoreMotion = () => {
  try {
    if (localStorage.getItem(KEY) === "1") document.documentElement.classList.add(CLS);
  } catch { /* אין גישה לאחסון */ }
};

const subscribe = (cb: () => void) => {
  const m = media();
  window.addEventListener(EVT, cb);
  m?.addEventListener?.("change", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    m?.removeEventListener?.("change", cb);
  };
};

export const useMotionOff = () => useSyncExternalStore(subscribe, isMotionOff, () => false);
export const useStill = () => useSyncExternalStore(subscribe, isStill, () => false);
