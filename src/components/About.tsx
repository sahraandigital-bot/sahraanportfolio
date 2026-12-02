import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';
import { SITE } from '../site';

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__content">
          <Reveal>
            <p className="section-eyebrow">ABOUT</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="about-title" className="section-title about__title">
              <WordReveal text="More Than Marketing." />
            </h2>
          </Reveal>

          <Reveal delay={120} className="about__body">
            <p>
              I'm a digital marketer who believes{' '}
              <span className="highlight">effective marketing starts with understanding.</span>
            </p>
            <p>
              Before creating a strategy, I take the time to understand a business, its goals, its
              audience, and the challenges it faces. I believe{' '}
              <span className="highlight">every business is different</span>, and every marketing
              strategy should reflect that.
            </p>
            <p>
              My focus is combining{' '}
              <span className="highlight">creativity, strategy, technology, and audience insights</span>{' '}
              to build meaningful digital experiences and help businesses grow.
            </p>
          </Reveal>

          <div className="about__pillars">
            <Reveal delay={160} className="about__pillar">
              <h3>Creative mindset</h3>
              <p>
                Strategy only matters when it turns into work people actually respond to. I treat
                creativity as a tool for clarity, not decoration.
              </p>
            </Reveal>
            <Reveal delay={220} className="about__pillar">
              <h3>Business-first approach</h3>
              <p>
                Every decision is weighed against your goals. The marketing serves the business —
                never the other way around.
              </p>
            </Reveal>
          </div>

          <Reveal delay={280} className="about__identity">
            <span className="about__name">{SITE.name}</span>
            <span className="about__role">{SITE.profession}</span>
            <span className="about__location">{SITE.location.fullDisplay}</span>
          </Reveal>
        </div>

        {/* Subtle animated visual — abstract, no invented photo */}
        <Reveal variant="scale" delay={160} className="about__visual-wrap">
          <div className="about__visual" aria-hidden="true">
            <span className="about__blob about__blob--1" />
            <span className="about__blob about__blob--2" />
            <span className="about__orbit" />
            <span className="about__orbit about__orbit--inner" />
            <span className="about__dot" />
            <div className="about__panel about__panel--a">
              <span className="about__panel-bar" />
              <span className="about__panel-bar" />
              <span className="about__panel-bar short" />
            </div>
            <div className="about__panel about__panel--b">
              <span className="about__panel-chip" />
              <span className="about__panel-chip" />
              <span className="about__panel-chip" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
