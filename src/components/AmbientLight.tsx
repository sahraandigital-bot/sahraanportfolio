import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Subtle mouse-following ambient orange light. Fixed, pointer-events: none,
 * transform-free (CSS custom property driven gradient). rAF-lerped for smooth
 * motion; the loop idles once it converges. Disabled for reduced-motion +
 * touch users.
 */
export function AmbientLight() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let raf = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight * 0.3;
    let currentX = targetX;
    let currentY = targetY;

    function schedule() {
      if (!raf) raf = requestAnimationFrame(loop);
    }

    function loop() {
      raf = 0;
      currentX += (targetX - currentX) * 0.07;
      currentY += (targetY - currentY) * 0.07;
      el!.style.setProperty('--ambient-x', `${currentX}px`);
      el!.style.setProperty('--ambient-y', `${currentY}px`);
      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) schedule();
    }

    function onMove(e: PointerEvent) {
      targetX = e.clientX;
      targetY = e.clientY;
      schedule();
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    schedule();
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return <div ref={ref} className="ambient-light" aria-hidden="true" />;
}
