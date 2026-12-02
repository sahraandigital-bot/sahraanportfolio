import { ArrowUpRight, ExternalLink, Image } from 'lucide-react';
import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';
import { PROJECTS } from '../data/projects';
import type { Project } from '../data/projects';

/** Premium project card. Supports all fields; thumbnail lazy-loads. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card__media">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt ?? `${project.title} — ${project.category}`}
            loading="lazy"
            decoding="async"
            width={1600}
            height={1000}
          />
        ) : (
          <div className="project-card__placeholder" aria-hidden="true">
            <Image size={28} />
          </div>
        )}
        <span className="project-card__category">{project.category}</span>
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
        {project.tools.length > 0 && (
          <ul className="project-card__tools" aria-label="Tools used">
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        )}
        <div className="project-card__links">
          {project.projectUrl && (
            <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
              View Project <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
          {project.caseStudyUrl && (
            <a href={project.caseStudyUrl}>
              Case Study <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const hasProjects = PROJECTS.length > 0;
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="section-eyebrow">PORTFOLIO</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="projects-title" className="section-title">
              <WordReveal text="Selected Works." />
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-lede">
              Creative work, digital experiences, and marketing projects.
            </p>
          </Reveal>
        </div>

        {hasProjects ? (
          <div className="projects__grid">
            {PROJECTS.map((project, i) => (
              <Reveal key={project.id} delay={(i % 3) * 90} className="projects__cell">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal variant="scale" className="projects__empty">
            <div className="projects__empty-inner">
              <span className="projects__empty-mark" aria-hidden="true">
                <Image size={30} />
              </span>
              <h3>Projects coming soon.</h3>
              <p>
                New case studies and digital work are on the way. Real projects, client results and
                creative output will be added here — nothing is invented in the meantime.
              </p>
              <a href="#contact" className="projects__empty-cta">
                Have something to showcase? Get in touch <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            {/* Decorative skeleton hints of the layout to come */}
            <div className="projects__empty-grid" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
