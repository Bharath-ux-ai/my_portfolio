import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SplitText from './SplitText';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="section-label reveal">03 / SELECTED WORK</span>
        <SplitText as="h2" className="section-title" text="Things I've built." />

        <div className="projects-list">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className={`project-card ${index % 2 === 1 ? 'project-card--reverse' : ''}`}
            >
              <div className="project-card__media reveal-clip">
                <img
                  className="project-card__img"
                  src={project.image}
                  alt={project.imageAlt}
                  width="1024"
                  height="488"
                  loading="lazy"
                />
              </div>

              <div className="project-card__content reveal" style={{ '--stagger': 1 }}>
                <div className="project-card__meta">
                  <span className="project-card__number">{project.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{project.category}</span>
                </div>

                <SplitText
                  as="h3"
                  className="project-card__title"
                  staggerMs={55}
                  text={project.title}
                />
                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__tags" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  {project.liveUrl && (
                    <a
                      className="project-card__cta project-card__cta--primary"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    className="project-card__cta"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>{project.liveUrl ? 'Project Details' : 'View Project'}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="projects-note reveal">
          Projects 01–03 link directly to live deployments on Vercel; project 04 is this personal
          portfolio.
        </p>
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div className="project-modal">
            <div className="project-modal__top">
              <div>
                <div className="project-card__meta">
                  <span className="project-card__number">{selectedProject.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{selectedProject.category}</span>
                </div>
                <h3 id="project-modal-title" className="project-card__title">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                className="project-modal__close"
                aria-label="Close project preview"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="project-modal__image-wrap">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                width="1024"
                height="488"
              />
            </div>

            <p className="project-card__desc">{selectedProject.description}</p>

            <ul className="project-modal__highlights">
              {selectedProject.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="project-modal__actions">
              <span className="project-modal__disclaimer">{selectedProject.note}</span>
              {selectedProject.liveUrl ? (
                <a
                  className="btn btn-primary"
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Live Site
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <a
                  className="btn btn-primary"
                  href={selectedProject.isCurrentSite ? '#home' : '#contact'}
                  onClick={() => setSelectedProject(null)}
                >
                  {selectedProject.isCurrentSite ? 'Back to Top' : 'Discuss a Similar Project'}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
