import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  ExternalLink,
  Github,
  Grid,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/portfolioData.js';
import ProjectVisualSlide, { buildProjectSlides } from './ProjectVisualSlide.jsx';

export default function ProjectsSection({
  projects,
  lang = 'es',
  onSelectProject,
  onHoverAccent,
  initialFilter = 'all',
}) {
  const [activeCategory, setActiveCategory] = useState(initialFilter);
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth <= 960 ? 'grid' : '3d'
  ); // '3d' (vanholtz desktop) | 'grid' (visual bento default on mobile)
  const [query, setQuery] = useState('');
  const [hoveredProject, setHoveredProject] = useState(projects[0]);

  // Scroll velocity physics for Van Holtz 3D list
  const listScrollRef = useRef(null);
  const listInnerRef = useRef(null);
  const physicsRef = useRef({ lastScroll: 0, velocity: 0, currentSkew: 0 });

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const catMatch =
        activeCategory === 'all'
          ? true
          : activeCategory === 'featured'
          ? p.featured
          : p.category === activeCategory;

      if (!catMatch) return false;
      if (!query.trim()) return true;

      const q = query.toLowerCase();
      return (
        p.shortTitle.toLowerCase().includes(q) ||
        p.title.es.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.summary[lang].toLowerCase().includes(q) ||
        p.folder.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [projects, activeCategory, query, lang]);

  useEffect(() => {
    if (filteredProjects.length > 0 && (!hoveredProject || !filteredProjects.some((p) => p.id === hoveredProject.id))) {
      setHoveredProject(filteredProjects[0]);
    }
  }, [filteredProjects, hoveredProject]);

  // Smooth spring loop for scroll velocity skew in 3D mode
  useEffect(() => {
    if (viewMode !== '3d') return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const p = physicsRef.current;
      p.velocity *= 0.88;
      p.currentSkew += (p.velocity - p.currentSkew) * 0.14;
      if (listInnerRef.current) {
        const clampedSkew = Math.max(-9, Math.min(9, p.currentSkew * 0.16));
        listInnerRef.current.style.setProperty('--scroll-skew', `${clampedSkew.toFixed(2)}deg`);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [viewMode]);

  const handleListScroll = (e) => {
    const top = e.currentTarget.scrollTop;
    const delta = top - physicsRef.current.lastScroll;
    physicsRef.current.lastScroll = top;
    physicsRef.current.velocity = Math.max(-60, Math.min(60, delta));
  };

  const handleProjectHover = (proj) => {
    setHoveredProject(proj);
    if (onHoverAccent) onHoverAccent(proj.accent);
  };

  const previewSlides = useMemo(() => {
    if (!hoveredProject) return [];
    return buildProjectSlides(hoveredProject, lang);
  }, [hoveredProject, lang]);

  // Favor visual image or architecture slide for instant hover card
  const primarySlide = useMemo(() => {
    if (!previewSlides.length) return null;
    return previewSlides.find((s) => s.type === 'image') || previewSlides.find((s) => s.type === 'architecture') || previewSlides[0];
  }, [previewSlides]);

  return (
    <section className="projects-section" aria-label={lang === 'es' ? 'Proyectos' : 'Projects'}>
      {/* Top Toolbar: Category Pills + Search + 3D / Grid Switcher */}
      <div className="projects-toolbar">
        <div className="category-pills" role="tablist">
          {CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? projects.length
                : cat.id === 'featured'
                ? projects.filter((p) => p.featured).length
                : projects.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`cat-pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span>{cat.label[lang]}</span>
                <span className="cat-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="toolbar-right">
          <div className="search-box">
            <Search size={14} className="search-icon" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'es'
                  ? 'Buscar proyecto o tecnología (dbt, Docker, 3D...)'
                  : 'Filter by project or tech (dbt, Docker, 3D...)'
              }
              aria-label="Filter projects"
            />
            {query && (
              <button type="button" className="clear-search-btn" onClick={() => setQuery('')} aria-label="Clear">
                <X size={13} />
              </button>
            )}
          </div>

          <div className="view-mode-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={`view-btn ${viewMode === '3d' ? 'active' : ''}`}
              onClick={() => setViewMode('3d')}
              title={lang === 'es' ? 'Vista Perspectiva 3D (Van Holtz)' : '3D Perspective Stage'}
            >
              <Box size={14} />
              <span>3D STAGE</span>
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title={lang === 'es' ? 'Cuadrícula Rápida Bento' : 'Fast Scan Bento Grid'}
            >
              <Grid size={14} />
              <span>GRID</span>
            </button>
          </div>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="empty-projects-state">
          <p className="mono-tag">
            {lang === 'es'
              ? 'NO HAY PROYECTOS QUE COINCIDAN CON ESE FILTRO.'
              : 'NO PROJECTS MATCH THIS FILTER.'}
          </p>
          <button
            type="button"
            className="action-btn secondary"
            onClick={() => {
              setActiveCategory('all');
              setQuery('');
            }}
          >
            {lang === 'es' ? 'Restablecer filtros' : 'Reset filters'}
          </button>
        </div>
      ) : viewMode === '3d' ? (
        /* ==============================================================
           VAN HOLTZ 3D KINETIC PERSPECTIVE STAGE + LIVE FLOATING PREVIEW
           ============================================================== */
        <div className="vanholtz-stage-layout">
          {/* Left / Center Live Preview Card */}
          {hoveredProject && (
            <aside
              className="vh-preview-dock"
              style={{ '--project-accent': hoveredProject.accent }}
              onClick={() => onSelectProject(hoveredProject)}
            >
              <div className="vh-preview-visual">
                <ProjectVisualSlide
                  project={hoveredProject}
                  slide={primarySlide}
                  lang={lang}
                  compact={true}
                />
                <div className="vh-preview-corner-tag">
                  <span>#{hoveredProject.index}</span>
                  {hoveredProject.featured && <span className="featured-dot">★ FEATURED</span>}
                </div>
              </div>

              <div className="vh-preview-meta">
                <div className="vh-preview-role-row">
                  <span className="vh-role">{hoveredProject.role[lang]}</span>
                  <span className="vh-year">{hoveredProject.year}</span>
                </div>

                <h3 className="vh-preview-title">{hoveredProject.title[lang]}</h3>
                <p className="vh-preview-summary">{hoveredProject.summary[lang]}</p>

                <div className="vh-metrics-row">
                  {hoveredProject.metrics.map((m) => (
                    <span key={m} className="vh-metric-badge">
                      <Sparkles size={11} /> {m}
                    </span>
                  ))}
                </div>

                <div className="vh-stack-row">
                  {hoveredProject.stack.slice(0, 6).map((tech) => (
                    <span key={tech} className="vh-tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="vh-preview-actions">
                  <button
                    type="button"
                    className="vh-open-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(hoveredProject);
                    }}
                  >
                    <span>
                      {lang === 'es' ? 'Explorar proyecto & carrusel' : 'Explore project & gallery'}
                    </span>
                    <ArrowUpRight size={15} />
                  </button>

                  {hoveredProject.links?.github && (
                    <a
                      href={hoveredProject.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="vh-icon-link"
                      onClick={(e) => e.stopPropagation()}
                      title="GitHub Repository"
                    >
                      <Github size={15} />
                    </a>
                  )}
                  {hoveredProject.links?.demo && (
                    <a
                      href={hoveredProject.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="vh-icon-link"
                      onClick={(e) => e.stopPropagation()}
                      title="Live Demo / Verification"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </aside>
          )}

          {/* Right 3D Perspective Kinetic List (vanholtz.co inspired) */}
          <div
            ref={listScrollRef}
            className="vh-perspective-scroller"
            onScroll={handleListScroll}
          >
            <div className="vh-scroll-hint mono-tag">
              {lang === 'es'
                ? 'SCROLL / PASA EL RATÓN · CLIC PARA ABRIR FICHA COMPLETA'
                : 'SCROLL / HOVER TO TILT · CLICK TO OPEN FULL CASE STUDY'}
            </div>

            <ul ref={listInnerRef} className="vh-3d-list">
              {filteredProjects.map((proj) => {
                const isActive = hoveredProject?.id === proj.id;
                return (
                  <li
                    key={proj.id}
                    className={`vh-3d-item ${isActive ? 'is-active' : ''}`}
                    style={{ '--item-accent': proj.accent }}
                    onMouseEnter={() => handleProjectHover(proj)}
                  >
                    <button
                      type="button"
                      className="vh-3d-trigger"
                      onClick={() => onSelectProject(proj)}
                    >
                      <span className="vh-item-meta">
                        <span className="vh-item-idx">{proj.index}</span>
                        <span className="vh-item-cat">{proj.stack[0]}</span>
                      </span>
                      <span className="vh-item-display" data-text={proj.shortTitle}>
                        {proj.shortTitle}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : (
        /* ==============================================================
           FAST BENTO GRID MODE (Instant Recruiter Scan + 3D Card Tilt)
           ============================================================== */
        <div className="bento-projects-grid">
          {filteredProjects.map((proj) => {
            const slides = buildProjectSlides(proj, lang);
            const thumbSlide =
              slides.find((s) => s.type === 'image') ||
              slides.find((s) => s.type === 'architecture') ||
              slides[0];

            return (
              <article
                key={proj.id}
                className="bento-card"
                style={{ '--project-accent': proj.accent }}
                onMouseEnter={() => onHoverAccent && onHoverAccent(proj.accent)}
                onClick={() => onSelectProject(proj)}
              >
                <div className="bento-card-visual">
                  <ProjectVisualSlide project={proj} slide={thumbSlide} lang={lang} compact={true} />
                  <div className="bento-card-badges">
                    <span className="bento-idx">#{proj.index}</span>
                    {proj.featured && <span className="bento-star">★</span>}
                  </div>
                </div>

                <div className="bento-card-body">
                  <div className="bento-role-line">
                    <span>{proj.role[lang]}</span>
                    <span>{proj.year}</span>
                  </div>
                  <h3 className="bento-title">{proj.title[lang]}</h3>
                  <p className="bento-summary">{proj.summary[lang]}</p>

                  <div className="bento-metrics">
                    {proj.metrics.slice(0, 2).map((m) => (
                      <span key={m} className="bento-metric">
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="bento-footer">
                    <div className="bento-stack">
                      {proj.stack.slice(0, 4).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <span className="bento-arrow">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
