// במה אחת לכל סצנות התנועה: רק סצנה אחת רצה בכל רגע, והשאר מחכות בתור.
// הלוגו שזז בלופ נותן לסצנה לעבור, וממשיך מיד אחריה.
type Job = { start: () => void };

let active: Job | null = null;
let queue: Job[] = [];
let logos = 0;

const root = () => document.documentElement;

const pump = () => {
  if (!active && !logos && queue.length) {
    active = queue.shift()!;
    root().classList.add("scene-on");
    active.start();
  }
  if (!active) root().classList.remove("scene-on");
};

/** מבקש תור. start נקרא כשהבמה פנויה. הפונקציה שחוזרת מבטלת או מסיימת, ומותר לקרוא לה שוב. */
export const askStage = (start: () => void, lead = 0) => {
  const job: Job = { start };
  const timer = window.setTimeout(() => { queue.push(job); pump(); }, lead);
  return () => {
    window.clearTimeout(timer);
    queue = queue.filter((j) => j !== job);
    if (active === job) active = null;
    pump();
  };
};

/** סצנה רצה או מחכה: הלוגו מדלג על הסיבוב הזה. */
export const isStageBusy = () => !!active || queue.length > 0;

/** הלוגו מודיע שהוא זז, כדי שסצנה לא תתחיל באמצע. מחזיר פונקציית סיום. */
export const logoMoves = () => {
  let on = true;
  logos++;
  return () => {
    if (!on) return;
    on = false;
    logos--;
    pump();
  };
};
