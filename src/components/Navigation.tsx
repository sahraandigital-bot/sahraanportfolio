import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { NAV_ITEMS, SITE } from '../site';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SECTION_IDS = [
  'home',
  'about',
  'approach',
  'skills',
  'projects',
  'services',
  'contact',
] as const;

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // Scrolled state + active-section tracking (rAF throttled).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 32);
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('main section[id]'),
      );
      const mid = window.scrollY + window.innerHeight * 0.45;
      let current = sections[0]?.id ?? 'home';
      for (const s of sections) {
        if (s.offsetTop <= mid) current = s.id;
      }
      // Bottom of page → last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1]?.id ?? current;
      }
      setActive(current);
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
  }, []);

  // Lock body scroll + Escape to close + focus management.
  useEffect(() => {
    if (!menuOpen) {
      if (wasOpen.current) toggleRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
      // Simple focus trap
      if (e.key === 'Tab' && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    // Focus first link
    const t = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>('a[href]')?.focus();
    }, 120);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [menuOpen]);

  const scrollTo = useCallback(
    (e: MouseEvent<HTMLElement>, id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      setMenuOpen(false);
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    },
    [reducedMotion],
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav__inner container">
          <a
            href="#home"
            className="nav__brand"
            onClick={(e) => scrollTo(e, 'home')}
            aria-label={`${SITE.name} — home`}
          >
            <span className="nav__brand-mark" aria-hidden="true">
              {SITE.shortName}
            </span>
            <span className="nav__brand-name">{SITE.name}</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav__link${active === item.id ? ' is-active' : ''}`}
                    aria-current={active === item.id ? 'page' : undefined}
                    onClick={(e) => scrollTo(e, item.id)}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__actions">
            <Button
              href={`#contact`}
              variant="primary"
              className="nav__cta"
              magnetic={false}
              onClick={(e) => scrollTo(e, 'contact')}
            >
              Let's Work Together
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={`nav__toggle${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="nav__toggle-icon">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        inert={!menuOpen ? true : undefined}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile">
          <ul>
            {NAV_ITEMS.map((item, i) => (
              <li key={item.id} style={{ ['--i' as string]: i }}>
                <a
                  href={`#${item.id}`}
                  className={`mobile-menu__link${active === item.id ? ' is-active' : ''}`}
                  onClick={(e) => scrollTo(e, item.id)}
                >
                  <span className="mobile-menu__num">{String(i + 1).padStart(2, '0')}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__footer">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}

// re-export for clarity
export const NAV_SECTION_IDS = SECTION_IDS;
