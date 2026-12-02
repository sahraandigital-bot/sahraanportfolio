import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Premium custom cursor: instant dot + trailing ring that expands over
 * interactive elements. Only on fine-pointer devices, never under
 * reduced-motion. Native cursor restored otherwise. rAF loop idles once the
 * ring converges.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;

    function schedule() {
      if (!raf) raf = requestAnimationFrame(loop);
    }

    function loop() {
      raf = 0;
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring!.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (Math.abs(x - rx) > 0.05 || Math.abs(y - ry) > 0.05) schedule();
    }

    function onMove(e: PointerEvent) {
      x = e.clientX;
      y = e.clientY;
      dot!.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      schedule();
    }

    function isInteractive(target: EventTarget | null) {
      return (
        target instanceof HTMLElement &&
        Boolean(target.closest('a, button, input, textarea, select, label, [role="button"], .magnetic'))
      );
    }

    function onOver(e: PointerEvent) {
      ring!.classList.toggle('is-hovering', isInteractive(e.target));
    }

    function onDown() {
      ring!.classList.add('is-down');
    }
    function onUp() {
      ring!.classList.remove('is-down');
    }
    function onLeave() {
      dot!.style.opacity = '0';
      ring!.style.opacity = '0';
    }
    function onEnter() {
      dot!.style.opacity = '1';
      ring!.style.opacity = '1';
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);
    schedule();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [reducedMotion]);

  if (!enabled || reducedMotion) return null;
  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
