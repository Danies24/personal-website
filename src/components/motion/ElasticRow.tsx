import { useRef, type HTMLAttributes } from "react";

/**
 * Elastic overscroll: at either end of a sideways list, the row gives a little,
 * with resistance, then springs back. Wheel/trackpad and touch.
 */
export const ElasticRow = ({ children, ...props }: HTMLAttributes<HTMLDivElement>) => {
  const scroller = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const pull = useRef(0);
  const settle = useRef<number>();
  const touchX = useRef<number | null>(null);

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const apply = (value: number, springBack: boolean) => {
    const el = inner.current;
    if (!el) return;
    pull.current = Math.max(-72, Math.min(72, value));
    el.style.transition = springBack ? "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)" : "none";
    el.style.transform = `translateX(${springBack ? 0 : pull.current}px)`;
    if (springBack) pull.current = 0;
  };

  const edge = (delta: number) => {
    const el = scroller.current;
    if (!el) return false;
    const atStart = el.scrollLeft <= 0;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
    return (atStart && delta < 0) || (atEnd && delta > 0);
  };

  return (
    <div
      {...props}
      ref={scroller}
      onWheel={(e) => {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
        if (!delta || reduced() || !edge(delta)) return;
        apply(pull.current - delta * 0.35, false);
        window.clearTimeout(settle.current);
        settle.current = window.setTimeout(() => apply(0, true), 120);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchMove={(e) => {
        if (touchX.current === null || reduced()) return;
        const dx = e.touches[0].clientX - touchX.current;
        if (edge(-dx)) apply(dx * 0.35, false);
        else touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={() => {
        touchX.current = null;
        if (pull.current) apply(0, true);
      }}
    >
      <div ref={inner} className="flex gap-4">
        {children}
      </div>
    </div>
  );
};
