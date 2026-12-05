import React, { Suspense, lazy, useState } from 'react';
import { Layers, Terminal, Cpu, Sparkles, ArrowRight } from 'lucide-react';

const GlbViewer = lazy(() => import('./GlbViewer.jsx'));

export function buildProjectSlides(project, lang = 'es') {
  const slides = [];

  // 1. Interactive 3D GLB slide if the project has a real .glb model
  if (project.glbModel) {
    slides.push({
      type: 'glb',
      label: lang === 'es' ? 'Visor 3D Interactivo (.GLB)' : 'Interactive 3D Viewer (.GLB)',
    });
  }

  // 2. Real images/renders/SVG assets from the project folder
  if (project.images && project.images.length > 0) {
    project.images.forEach((img) => {
      slides.push({
        type: 'image',
        src: img.src,
        fit: img.fit || 'contain',
        invertOnDark: Boolean(img.invertOnDark),
        label: img.caption?.[lang] || project.shortTitle,
      });
    });
  }

  // 3. Interactive Architecture Topology Blueprint slide (every project gets one!)
  if (project.architecture?.nodes) {
    slides.push({
      type: 'architecture',
      label: lang === 'es' ? 'Arquitectura & Flujo del Sistema' : 'System Architecture & Dataflow',
    });
  }

  // 4. Technical Code & Telemetry Inspector slide
  if (project.architecture?.codePreview) {
    slides.push({
      type: 'code',
      label: lang === 'es' ? 'Inspector Técnico & Stack' : 'Technical Inspector & Stack',
    });
  }

  return slides;
}

export default function ProjectVisualSlide({ project, slide, lang = 'es', compact = false }) {
  const [activeNode, setActiveNode] = useState(0);

  if (!slide) return null;

  if (slide.type === 'glb') {
    return (
      <Suspense
        fallback={
          <div className="slide-stage slide-loading">
            <span className="mono-tag">INITIALIZING WEBGL 3D ENGINE...</span>
          </div>
        }
      >
        <GlbViewer
          modelUrl={project.glbModel}
          secondaryUrl={project.secondaryGlbModel}
          accent={project.accent}
          lang={lang}
        />
      </Suspense>
    );
  }

  if (slide.type === 'image') {
    return (
      <div
        className={`slide-stage slide-image-stage ${slide.fit === 'cover' ? 'is-cover' : 'is-contain'}`}
        style={{ '--project-accent': project.accent }}
      >
        <div className="slide-ambient-glow" />
        <img
          src={slide.src}
          alt={slide.label}
          className={`slide-real-img ${slide.fit === 'cover' ? 'fit-cover' : 'fit-contain'} ${slide.invertOnDark ? 'invert-on-dark' : ''}`}
          loading="lazy"
        />
        {!compact && <div className="slide-caption-pill">{slide.label}</div>}
      </div>
    );
  }

  if (slide.type === 'architecture') {
    const nodes = project.architecture?.nodes || [];
    return (
      <div
        className={`slide-stage slide-arch-stage ${compact ? 'is-compact' : ''}`}
        style={{ '--project-accent': project.accent }}
      >
        <div className="arch-grid-bg" />
        {!compact && (
          <div className="arch-header-bar">
            <span className="arch-badge">
              <Layers size={13} />
              <span>{lang === 'es' ? 'TOPOLOGÍA DE ARQUITECTURA' : 'SYSTEM TOPOLOGY'}</span>
            </span>
            <span className="arch-index">[{project.index}] · {project.folder}</span>
          </div>
        )}

        <div className="arch-nodes-grid">
          {nodes.map((node, idx) => (
            <div
              key={node}
              className={`arch-node-card ${activeNode === idx ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveNode(idx)}
            >
              <div className="arch-node-top">
                <span className="arch-step-num">0{idx + 1}</span>
                {idx < nodes.length - 1 && <ArrowRight size={13} className="arch-arrow-icon" />}
              </div>
              <div className="arch-node-title">{node}</div>
              <div className="arch-pulse-bar">
                <span className="arch-pulse-dot" style={{ animationDelay: `${idx * 0.22}s` }} />
              </div>
            </div>
          ))}
        </div>

        {!compact && (
          <div className="arch-metrics-footer">
            {project.metrics.map((m) => (
              <span key={m} className="arch-metric-chip">
                <Sparkles size={11} />
                {m}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Code / Technical Inspector slide
  return (
    <div
      className={`slide-stage slide-code-stage ${compact ? 'is-compact' : ''}`}
      style={{ '--project-accent': project.accent }}
    >
      <div className="code-window">
        <div className="code-window-bar">
          <div className="code-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="code-filename">
            <Terminal size={12} /> {project.id} — {project.role[lang]}
          </span>
        </div>
        <pre className="code-pre">
          <code>{project.architecture?.codePreview}</code>
        </pre>
        <div className="code-stack-strip">
          <span className="code-stack-label">
            <Cpu size={12} /> STACK:
          </span>
          {project.stack.slice(0, 7).map((tech) => (
            <span key={tech} className="code-tech-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
