import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';
import { SkillIcon } from './SkillIcon';
import { SERVICES } from '../data/services';

export function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <Reveal>
              <p className="section-eyebrow">SERVICES</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="services-title" className="section-title">
                <WordReveal text="What I Offer." />
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="section-lede">
              Digital marketing and creative services built around your business goals — no
              guarantees, just measurable work.
            </p>
          </Reveal>
        </div>

        <ul className="services__list">
          {SERVICES.map((service, i) => (
            <Reveal as="li" key={service.id} delay={(i % 2) * 80} className="services__item">
              <span className="services__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="services__icon" aria-hidden="true">
                <SkillIcon name={service.icon} size={24} />
              </span>
              <div className="services__text">
                <h3 className="services__title">{service.title}</h3>
                <p className="services__desc">{service.description}</p>
              </div>
              <span className="services__arrow" aria-hidden="true">
                ↗
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
