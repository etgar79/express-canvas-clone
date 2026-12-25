/** ✓ שמצויר פעם אחת. בלי תנועה הוא פשוט מופיע. */
export const DrawCheck = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path className="draw-line" pathLength={1} d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
