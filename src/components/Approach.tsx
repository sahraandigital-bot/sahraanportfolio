import { useEffect, useRef } from 'react';
import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';
import { APPROACH_STEPS } from '../data/approach';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Approach() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  // Scroll-driven progress line (transform-only).
  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;
    if (reducedMotion) {
      line.style.transform = 'scaleY(1)';
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = rect.height || 1;
      const seen = window.innerHeight - rect.top;
      const p = Math.min(Math.max(seen / (total * 0.85 + window.innerHeight * 0.2), 0), 1);
      line.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <section
      id="approach"
      className="section approach"
      aria-labelledby="approach-title"
      ref={sectionRef}
    >
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="section-eyebrow">MY APPROACH</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="approach-title" className="section-title">
              <WordReveal text="How I Work." />
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-lede">
              A clear, repeatable process — from first conversation to continuous improvement.
            </p>
          </Reveal>
        </div>

        <div className="timeline-wrap">
          <div className="timeline__track" aria-hidden="true">
            <div className="timeline__line" />
            <div className="timeline__line timeline__line--progress" ref={lineRef} />
          </div>
          <ol className="timeline">
            {APPROACH_STEPS.map((step, i) => (
              <Reveal key={step.number} as="li" delay={i * 90} className="timeline__item">
                <span className="timeline__num" aria-hidden="true">
                  {step.number}
                </span>
                <span className="timeline__node" aria-hidden="true" />
                <div className="timeline__content">
                  <h3 className="timeline__title">{step.title}</h3>
                  <p className="timeline__desc">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
