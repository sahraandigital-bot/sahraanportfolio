import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';
import { SkillIcon } from './SkillIcon';
import { SKILLS } from '../data/skills';

export function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <Reveal>
              <p className="section-eyebrow">SKILLS</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="skills-title" className="section-title">
                <WordReveal text="What I Work With." />
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="section-lede">
              Tools and disciplines I use to turn strategy into real, measurable digital work.
            </p>
          </Reveal>
        </div>

        <ul className="skills__list">
          {SKILLS.map((skill, i) => (
            <Reveal as="li" key={skill.id} delay={(i % 3) * 80} className="skills__item">
              <span className="skills__index" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="skills__icon" aria-hidden="true">
                <SkillIcon name={skill.icon} size={24} />
              </span>
              <span className="skills__name">{skill.name}</span>
              <span className="skills__arrow" aria-hidden="true">
                ↗
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
