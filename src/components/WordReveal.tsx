import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface WordRevealProps {
  text: string;
  className?: string;
  /** Base delay (ms) before the first word animates. */
  delay?: number;
  /** Per-word stagger (ms). */
  stagger?: number;
}

/**
 * Word-by-word masked reveal for headlines. Splits on spaces; wraps each word
 * in a clipping mask. Reduced-motion safe. Keeps text fully readable for
 * screen readers via aria-label on the container.
 */
export function WordReveal({ text, className = '', delay = 0, stagger = 45 }: WordRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);
  const reducedMotion = useReducedMotion();
  const words = text.split(' ');
  const visible = shown || reducedMotion;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion) return; // visible derived
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion]);

  return (
    <span
      ref={ref}
      className={`word-reveal${visible ? ' is-visible' : ''} ${className}`.trim()}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span className="word-mask" key={`${word}-${i}`} aria-hidden="true">
          <span
            className="word"
            style={{ transitionDelay: `${reducedMotion ? 0 : delay + i * stagger}ms` }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}
