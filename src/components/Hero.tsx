import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from './Button';
import { Magnetic } from './Magnetic';
import { WordReveal } from './WordReveal';
import { SITE } from '../site';
import { useReducedMotion } from '../hooks/useReducedMotion';

/* Deterministic pseudo-random for stable particle layout (no SSR mismatch). */
function seeded(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: 8 + seeded(i) * 84,
  top: 10 + seeded(i + 50) * 80,
  size: 2 + seeded(i + 100) * 3,
  delay: seeded(i + 200) * 8,
  duration: 10 + seeded(i + 300) * 12,
}));

export function Hero() {
  const reducedMotion = useReducedMotion();
  const visualRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const root = rootRef.current;
    const visual = visualRef.current;
    const stage = stageRef.current;
    const bg = bgRef.current;
    if (!root || !visual || !stage || !bg) return;

    let raf = 0;
    let px = 0; // pointer-driven tilt target (deg)
    let py = 0;
    let lastSig = '';

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const onMove = (e: PointerEvent) => {
      const r = visual.getBoundingClientRect();
      px = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 8;
      py = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * -8;
      schedule();
    };

    function apply() {
      raf = 0;
      // scroll parallax
      const y = window.scrollY;
      const range = root!.offsetHeight || 1;
      const p = Math.min(Math.max(y / range, 0), 1.2);
      const scrollTilt = p * 14;
      const sig = `${p.toFixed(4)}|${px.toFixed(2)}|${py.toFixed(2)}`;
      if (sig === lastSig) return; // nothing changed; stay idle
      lastSig = sig;
      stage!.style.transform = `translate3d(0, ${p * 30}px, 0) rotateX(${py - scrollTilt}deg) rotateY(${px}deg)`;
      bg!.style.transform = `translate3d(0, ${p * 60}px, 0)`;
      visual!.style.opacity = `${1 - p * 0.55}`;
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    schedule();
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <section id="home" className="hero" ref={rootRef} aria-labelledby="hero-title">
      {/* Cinematic background layers */}
      <div className="hero__bg" ref={bgRef} aria-hidden="true">
        <span className="hero__glow hero__glow--a" />
        <span className="hero__glow hero__glow--b" />
        <span className="hero__grid" />
        <span className="hero__vignette" />
      </div>

      {/* Abstract cinematic 3D identity — no stock photo, no fabricated image */}
      <div className="hero__visual" ref={visualRef} aria-hidden="true">
        <div className="visual-stage" ref={stageRef}>
          <span className="visual-orb" />
          <span className="visual-ring visual-ring--a" />
          <span className="visual-ring visual-ring--b" />
          <span className="visual-ring visual-ring--c" />
          <span className="visual-shard visual-shard--a" />
          <span className="visual-shard visual-shard--b" />
          <span className="visual-arc" />
          <span className="visual-mono">{SITE.shortName}</span>
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="particle"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="hero__content container">
        <p className="hero__label hero-enter" style={{ ['--delay' as string]: '0.05s' }}>
          <span className="hero__label-dot" aria-hidden="true" />
          {SITE.heroLabel}
        </p>

        <h1 id="hero-title" className="hero__title">
          <WordReveal text={SITE.heroHeadline} stagger={55} />
        </h1>

        <p className="hero__subtitle hero-enter" style={{ ['--delay' as string]: '0.35s' }}>
          {SITE.heroAlternateHeadline}
        </p>

        <p className="hero__support hero-enter" style={{ ['--delay' as string]: '0.45s' }}>
          {SITE.heroSupport}
        </p>

        <div className="hero__cta hero-enter" style={{ ['--delay' as string]: '0.55s' }}>
          <Magnetic strength={0.3}>
            <Button href="#projects" variant="primary" magnetic={false}>
              Explore My Work
            </Button>
          </Magnetic>
          <Magnetic strength={0.3}>
            <Button href="#contact" variant="secondary" magnetic={false}>
              Let's Work Together
            </Button>
          </Magnetic>
        </div>

        <div className="hero__meta hero-enter" style={{ ['--delay' as string]: '0.7s' }}>
          <span className="hero__meta-item">
            <span className="hero__status" aria-hidden="true" />
            {SITE.profession}
          </span>
          <span className="hero__meta-sep" aria-hidden="true" />
          <span className="hero__meta-item">{SITE.location.fullDisplay}</span>
        </div>
      </div>

      <a className="scroll-indicator" href="#about" aria-label="Scroll to About">
        <span className="scroll-indicator__label">Scroll</span>
        <span className="scroll-indicator__track" aria-hidden="true">
          <span className="scroll-indicator__dot" />
        </span>
        <ChevronDown size={16} className="scroll-indicator__chevron" aria-hidden="true" />
      </a>
    </section>
  );
}
