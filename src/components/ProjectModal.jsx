import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Github,
  Sparkles,
  X,
} from 'lucide-react';
import ProjectVisualSlide, { buildProjectSlides } from './ProjectVisualSlide.jsx';

export default function ProjectModal({
  project,
  allProjects,
  lang = 'es',
  onClose,
  onSelectProject,
}) {
  const [slideIdx, setSlideIdx] = useState(0);

  const slides = useMemo(() => {
    if (!project) return [];
    return buildProjectSlides(project, lang);
  }, [project, lang]);

  useEffect(() => {
    setSlideIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && slides.length > 1) {
        setSlideIdx((prev) => (prev + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft' && slides.length > 1) {
        setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, slides.length, onClose]);

  if (!project) return null;

  const currentIdxInAll = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects[(currentIdxInAll - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdxInAll + 1) % allProjects.length];

  const activeSlide = slides[slideIdx] || slides[0];

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title[lang]}
    >
      <div
        className="modal-drawer"
        style={{ '--project-accent': project.accent }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <header className="modal-header">
          <div className="modal-header-left">
            <span className="modal-index">PROJECT [{project.index} / {allProjects.length}]</span>
            <span className="modal-folder">
              <FolderGit2 size={13} /> {project.folder}
            </span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
          >
            <span>ESC</span>
            <X size={16} />
          </button>
        </header>

        <div className="modal-scroll-content">
          {/* Interactive Multi-Slide Visual & Photo Carousel */}
          <div className="modal-carousel">
            <div className="modal-carousel-viewport">
              <ProjectVisualSlide project={project} slide={activeSlide} lang={lang} />

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    className="carousel-nav-btn prev"
                    onClick={() => setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)}
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="carousel-nav-btn next"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                    aria-label="Next slide"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Carousel Slide Tabs / Thumbnails */}
            <div className="carousel-tabs-bar">
              <div className="carousel-tabs">
                {slides.map((s, idx) => (
                  <button
                    key={`${s.type}-${idx}`}
                    type="button"
                    className={`carousel-tab-pill ${idx === slideIdx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                  >
                    <span className="tab-num">0{idx + 1}</span>
                    <span className="tab-label">{s.label}</span>
                  </button>
                ))}
              </div>
              <span className="carousel-counter mono-tag">
                0{slideIdx + 1} / 0{slides.length}
              </span>
            </div>
          </div>

          {/* Project Details Body */}
          <div className="modal-details-grid">
            <div className="modal-main-col">
              <div className="modal-eyebrow">
                <span className="accent-dot" />
                <span>{project.role[lang]}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>

              <h2 className="modal-title">{project.title[lang]}</h2>
              <p className="modal-description">{project.description[lang]}</p>

              <div className="modal-highlights-block">
                <h3 className="mono-section-heading">
                  {lang === 'es' ? 'HITOS TÉCNICOS & FUNCIONALIDADES' : 'KEY ENGINEERING HIGHLIGHTS'}
                </h3>
                <ul className="modal-highlights-list">
                  {project.highlights[lang].map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={15} className="highlight-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="modal-side-col">
              <div className="modal-side-card">
                <h4 className="mono-section-heading">
                  {lang === 'es' ? 'MÉTRICAS CLAVE' : 'KEY METRICS'}
                </h4>
                <div className="modal-metrics-stack">
                  {project.metrics.map((m) => (
                    <div key={m} className="modal-metric-row">
                      <Sparkles size={13} />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-side-card">
                <h4 className="mono-section-heading">TECH STACK</h4>
                <div className="modal-stack-cloud">
                  {project.stack.map((tech) => (
                    <span key={tech} className="modal-stack-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.links?.github || project.links?.demo) && (
                <div className="modal-links-group">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="action-btn primary full-width"
                    >
                      <Github size={16} />
                      <span>{lang === 'es' ? 'Ver Código en GitHub' : 'View Source on GitHub'}</span>
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="action-btn secondary full-width"
                    >
                      <ExternalLink size={16} />
                      <span>
                        {project.links.demo.includes('forage') || project.links.demo.includes('certificates')
                          ? lang === 'es'
                            ? 'Ver Certificado Oficial'
                            : 'View Official Certificate'
                          : lang === 'es'
                          ? 'Abrir Demo en Vivo'
                          : 'Open Live Demo'}
                      </span>
                    </a>
                  )}
                </div>
              )}
            </aside>
          </div>

          {/* Prev / Next Project Footer Switcher */}
          <footer className="modal-project-pager">
            <button
              type="button"
              className="pager-btn"
              onClick={() => onSelectProject(prevProject)}
            >
              <ArrowLeft size={15} />
              <div>
                <span className="pager-label">{lang === 'es' ? 'ANTERIOR' : 'PREVIOUS'}</span>
                <strong>{prevProject.shortTitle}</strong>
              </div>
            </button>

            <button
              type="button"
              className="pager-btn align-right"
              onClick={() => onSelectProject(nextProject)}
            >
              <div>
                <span className="pager-label">{lang === 'es' ? 'SIGUIENTE' : 'NEXT'}</span>
                <strong>{nextProject.shortTitle}</strong>
              </div>
              <ArrowRight size={15} />
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
