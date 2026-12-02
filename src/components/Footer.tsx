import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import type { MouseEvent } from 'react';
import { InstagramIcon, WhatsAppIcon } from './icons';
import { NAV_ITEMS, SITE } from '../site';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Footer() {
  const reducedMotion = useReducedMotion();
  // Copyright year generated dynamically (computed once, stable across renders).
  const [year] = useState(() => new Date().getFullYear());

  const backToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#home');
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#home" className="footer__logo" aria-label={`${SITE.name} — home`}>
            <span className="nav__brand-mark" aria-hidden="true">
              {SITE.shortName}
            </span>
            <span>
              <span className="footer__name">{SITE.name}</span>
              <span className="footer__role">{SITE.profession}</span>
            </span>
          </a>
          <p className="footer__location">
            <MapPin size={15} aria-hidden="true" /> {SITE.location.display}
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__connect">
          <p className="footer__heading">Connect</p>
          <ul className="footer__social">
            <li>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon size={19} />
                <span>Instagram</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} aria-label="Email">
                <Mail size={19} aria-hidden="true" />
                <span>Email</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={19} />
                <span>WhatsApp</span>
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phoneTel}`} aria-label="Phone">
                <Phone size={19} aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copyright">
          © {year} {SITE.name}. All rights reserved.
        </p>
        <a href="#home" className="footer__top" onClick={backToTop}>
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
