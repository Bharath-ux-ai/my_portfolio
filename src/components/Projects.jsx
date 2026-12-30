import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SplitText from './SplitText';

/**
 * Renders a project preview image with eager loading, WebP->JPEG fallback,
 * a single network retry, and an accessible fallback state if offline.
 */
function ProjectImage({ project, className = '' }) {
  const imgRef = useRef(null);
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setAttempt(0);
    setLoaded(false);
  }, [project.id]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [attempt, project.id]);

  const handleError = () => {
    setLoaded(false);
    setAttempt((prev) => Math.min(prev + 1, 3));
  };

  if (attempt >= 3) {
    return (
      <div className="project-media__fallback" role="img" aria-label={project.imageAlt}>
        <span className="project-media__fallback-num">{project.number}</span>
        <span className="project-media__fallback-title">{project.title}</span>
        <span className="project-media__fallback-cat">{project.category}</span>
      </div>
    );
  }

  const src = attempt === 2 ? `${project.image}?retry=1` : project.image;
  const useWebp = attempt === 0 && Boolean(project.imageWebp);

  return (
    <>
      {!loaded && <span className="project-media__skeleton" aria-hidden="true" />}
      <picture key={attempt}>
        {useWebp && <source srcSet={project.imageWebp} type="image/webp" />}
        <img
          ref={imgRef}
          className={className}
          src={src}
          alt={project.imageAlt}
          width={project.imageWidth || 1024}
          height={project.imageHeight || 488}
          loading="eager"
          style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
          onLoad={() => setLoaded(true)}
          onError={handleError}
        />
      </picture>
    </>
  );
}

function getDomainLabel(url) {
  if (!url) return 'live-preview';
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!selectedProject) return undefined;

    lastFocusedRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        lastFocusedRef.current.focus();
      }
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="section-label reveal">03 / SELECTED WORK</span>
        <SplitText as="h2" className="section-title" text="Things I've built." />

        <nav className="projects-index reveal" style={{ '--stagger': 1 }} aria-label="Jump to project">
          {PROJECTS.map((project) => (
            <a key={project.id} className="projects-index__pill" href={`#project-${project.id}`}>
              <span className="projects-index__num">{project.number}</span>
              <span>{project.title.split(' — ')[0]}</span>
            </a>
          ))}
        </nav>

        <div className="projects-list">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className={`project-card ${index % 2 === 1 ? 'project-card--reverse' : ''}`}
            >
              <div className="project-card__media reveal-clip">
                <div className="project-browser-bar" aria-hidden="true">
                  <div className="project-browser-bar__dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="project-browser-bar__url">
                    <span className="project-browser-bar__live" />
                    <span>{getDomainLabel(project.liveUrl)}</span>
                  </div>
                </div>
                <div className="project-card__viewport">
                  <ProjectImage project={project} className="project-card__img" />
                </div>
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
                  <a
                    className="project-card__cta project-card__cta--primary"
                    href={project.liveUrl || '#home'}
                    target={project.liveUrl ? '_blank' : undefined}
                    rel={project.liveUrl ? 'noopener noreferrer' : undefined}
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="project-card__cta"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>Project Details</span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="projects-note reveal">
          All selected projects (01–06) link directly to live deployments on Vercel.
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
                ref={closeButtonRef}
                type="button"
                className="project-modal__close"
                aria-label="Close project preview"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="project-modal__frame">
              <div className="project-browser-bar" aria-hidden="true">
                <div className="project-browser-bar__dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="project-browser-bar__url">
                  <span className="project-browser-bar__live" />
                  <span>{getDomainLabel(selectedProject.liveUrl)}</span>
                </div>
              </div>
              <div className="project-modal__image-wrap">
                <ProjectImage key={selectedProject.id} project={selectedProject} />
              </div>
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
