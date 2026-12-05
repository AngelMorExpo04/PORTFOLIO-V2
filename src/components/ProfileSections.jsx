import React, { Suspense, lazy, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sliders,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

const GlbViewer = lazy(() => import('./GlbViewer.jsx'));

/* ============================================================================
   1. HOME / LANDING STAGE (p5aholic minimal poster + vanholtz 3D teaser)
   ============================================================================ */
export function HomeSection({
  projects,
  lang = 'es',
  onNavigate,
  onSelectProject,
  onHoverAccent,
}) {
  const featured = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="home-stage">
      <div className="home-left-editorial">
        <div className="availability-pill">
          <span className="pulse-green" />
          <span>{PROFILE.availability[lang]}</span>
        </div>

        <h1 className="home-hero-title">
          <span className="hero-line-solid">DATA, CLOUD</span>
          <span className="hero-line-outline">&amp; AI SYSTEMS</span>
          <span className="hero-line-sub">ENGINEER.</span>
        </h1>

        <p className="home-bio-lead">{PROFILE.bio[lang]}</p>

        <div className="home-cta-row">
          <button
            type="button"
            className="action-btn primary"
            onClick={() => onNavigate('projects')}
          >
            <span>
              {lang === 'es'
                ? `Explorar Proyectos (${projects.length})`
                : `Explore Projects (${projects.length})`}
            </span>
            <ArrowRight size={16} />
          </button>

          <a
            href={PROFILE.cv}
            target="_blank"
            rel="noreferrer"
            className="action-btn secondary"
          >
            <FileText size={15} />
            <span>{lang === 'es' ? 'Ver CV (PDF)' : 'Open CV (PDF)'}</span>
          </a>

          <button
            type="button"
            className="action-btn ghost"
            onClick={() => onNavigate('about')}
          >
            <span>{lang === 'es' ? 'Sobre mí & UGR' : 'About & Education'}</span>
          </button>
        </div>

        <div className="home-kpi-strip">
          <div className="kpi-cell">
            <strong>{projects.length}</strong>
            <span>{lang === 'es' ? 'Proyectos Reales' : 'Built Projects'}</span>
          </div>
          <div className="kpi-cell">
            <strong>12+</strong>
            <span>{lang === 'es' ? 'Certificaciones' : 'Certifications'}</span>
          </div>
          <div className="kpi-cell">
            <strong>C1</strong>
            <span>{lang === 'es' ? 'Inglés Trinity' : 'English Certified'}</span>
          </div>
          <div className="kpi-cell">
            <strong>UGR</strong>
            <span>{lang === 'es' ? '4.º Ing. Informática' : '4th Yr CS Eng.'}</span>
          </div>
        </div>
      </div>

      {/* Right Column: Mini Van Holtz 3D Kinetic Featured Index */}
      <div className="home-right-kinetic">
        <div className="kinetic-header mono-tag">
          <span>{lang === 'es' ? 'SELECCIÓN DESTACADA [01—06]' : 'SELECTED WORKS [01—06]'}</span>
          <button type="button" className="text-link-btn" onClick={() => onNavigate('projects')}>
            {lang === 'es' ? `VER LOS ${projects.length} →` : `VIEW ALL ${projects.length} →`}
          </button>
        </div>

        <ul className="home-3d-list">
          {featured.map((proj) => (
            <li
              key={proj.id}
              className="home-3d-item"
              style={{ '--item-accent': proj.accent }}
              onMouseEnter={() => onHoverAccent && onHoverAccent(proj.accent)}
            >
              <button
                type="button"
                className="home-3d-btn"
                onClick={() => onSelectProject(proj)}
              >
                <span className="home-3d-idx">{proj.index}</span>
                <span className="home-3d-name">{proj.shortTitle}</span>
                <span className="home-3d-tag">{proj.stack[0]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ============================================================================
   2. ABOUT / EDUCATION / CV HUB SECTION
   ============================================================================ */
export function AboutCvSection({ lang = 'es', onNavigate }) {
  return (
    <section className="about-section">
      <div className="section-top-header">
        <div>
          <span className="mono-tag">02 // PROFILE · EDUCATION · CURRICULUM VITAE</span>
          <h2 className="section-display-title">
            {lang === 'es' ? 'PERFIL & FORMACIÓN' : 'PROFILE & EDUCATION'}
          </h2>
        </div>

        <div className="cv-download-group">
          <a
            href={PROFILE.cv}
            download="CV_Angel_Moreno_Exposito_ES.pdf"
            className="action-btn primary"
          >
            <Download size={15} />
            <span>{lang === 'es' ? 'Descargar CV (PDF)' : 'Download CV (PDF)'}</span>
          </a>
        </div>
      </div>

      <div className="about-bento-grid">
        {/* Identity Card */}
        <article className="about-card identity-card">
          <div className="identity-copy">
            <span className="mono-tag">{PROFILE.handle} · {PROFILE.dob}</span>
            <h3>{PROFILE.name}</h3>
            <p className="identity-role">{PROFILE.headline[lang]}</p>
            <p className="identity-loc">
              <MapPin size={14} /> {PROFILE.location[lang]}
            </p>
            <p className="identity-bio">{PROFILE.bio[lang]}</p>
          </div>
        </article>

        {/* Quick Facts Matrix */}
        <article className="about-card facts-card">
          <h4 className="mono-section-heading">
            {lang === 'es' ? 'FICHA TÉCNICA & DISPONIBILIDAD' : 'KEY FACTS & AVAILABILITY'}
          </h4>
          <div className="facts-grid">
            {PROFILE.quickFacts.map((fact) => (
              <div key={fact.label.en} className="fact-item">
                <span className="fact-label">{fact.label[lang]}</span>
                <strong className="fact-val">{fact.value[lang]}</strong>
              </div>
            ))}
          </div>

          <div className="soft-skills-box">
            <span className="mono-tag">
              {lang === 'es' ? 'COMPETENCIAS CLAVE' : 'CORE COMPETENCIES'}
            </span>
            <div className="soft-pills">
              {(lang === 'es'
                ? [
                    'Resolución de incidencias complejas (Troubleshooting)',
                    'Pensamiento analítico',
                    'Coordinación ágil en Git/GitHub',
                    'Gestión del tiempo bajo presión',
                    'Socorrista Acuático & Monitor Natación',
                  ]
                : [
                    'Complex Incident Troubleshooting',
                    'Analytical Engineering Mindset',
                    'Agile Team & Git Coordination',
                    'High-Pressure Time Management',
                    'Certified Lifeguard & Swim Instructor',
                  ]
              ).map((s) => (
                <span key={s} className="soft-pill">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* University of Granada & VR Thesis Card */}
        <article className="about-card education-card">
          <div className="edu-header">
            <img src={PROFILE.ugrLogo} alt="UGR" className="ugr-logo-img" />
            <div>
              <span className="mono-tag">{PROFILE.education.period[lang]}</span>
              <h3>{PROFILE.education.institution}</h3>
              <p className="edu-degree">{PROFILE.education.degree[lang]}</p>
            </div>
          </div>

          <div className="tfg-highlight-box">
            <div className="tfg-badge">
              <GraduationCap size={15} />
              <span>{PROFILE.education.tfg.title[lang]}</span>
            </div>
            <p>{PROFILE.education.tfg.description[lang]}</p>
          </div>

          <div className="edu-footer-actions">
            <button
              type="button"
              className="action-btn secondary"
              onClick={() => onNavigate('stack')}
            >
              <Layers size={15} />
              <span>
                {lang === 'es'
                  ? 'Ver Stack Técnico & 12 Certificaciones'
                  : 'View Tech Stack & 12 Certifications'}
              </span>
            </button>
            <a
              href={PROFILE.cv}
              target="_blank"
              rel="noreferrer"
              className="action-btn ghost"
            >
              <ExternalLink size={15} />
              <span>{lang === 'es' ? 'Abrir PDF en pestaña nueva' : 'Open PDF in new tab'}</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ============================================================================
   3. TECH STACK & VERIFIED CERTIFICATIONS SECTION
   ============================================================================ */
export function StackCertsSection({ lang = 'es', onHoverAccent }) {
  return (
    <section className="stack-section">
      <div className="section-top-header">
        <div>
          <span className="mono-tag">03 // TECHNICAL ARSENAL &amp; VERIFIED CREDENTIALS</span>
          <h2 className="section-display-title">
            {lang === 'es' ? 'STACK & CERTIFICACIONES' : 'STACK & CERTIFICATIONS'}
          </h2>
        </div>
      </div>

      {/* 5 Skill Pillars */}
      <div className="skill-pillars-grid">
        {PROFILE.skillGroups.map((group, idx) => (
          <article
            key={group.id}
            className="skill-pillar-card"
            style={{ '--pillar-accent': group.accent }}
            onMouseEnter={() => onHoverAccent && onHoverAccent(group.accent)}
          >
            <div className="pillar-top">
              <span className="pillar-idx">0{idx + 1}</span>
              <h3>{group.title[lang]}</h3>
            </div>
            <div className="pillar-tags">
              {group.items.map((skill) => (
                <span key={skill} className="pillar-skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Certifications & Industry Simulations */}
      <div className="certs-block">
        <div className="certs-header-row">
          <h3 className="mono-section-heading">
            <Award size={15} />
            <span>
              {lang === 'es'
                ? 'CERTIFICACIONES OFICIALES & SIMULACIONES TÉCNICAS (VERIFICABLES)'
                : 'VERIFIED CERTIFICATIONS & ENGINEERING JOB SIMULATIONS'}
            </span>
          </h3>
        </div>

        <div className="certs-grid">
          {PROFILE.certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="cert-card"
            >
              <div className="cert-logo-box">
                <img src={cert.logo} alt={cert.issuer} loading="lazy" />
              </div>
              <div className="cert-info">
                <span className="cert-cat">{cert.category}</span>
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </div>
              <ExternalLink size={14} className="cert-ext-icon" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   4. SHADER & 3D PLAYGROUND LAB (Tribute to experiments.p5aholic.me)
   ============================================================================ */
export function ShaderLabSection({
  lang = 'es',
  shaderMode,
  onChangeShaderMode,
  accentHex,
  onChangeAccent,
}) {
  const modes = [
    {
      id: 0,
      code: '01 · SILK FLUID',
      desc: {
        es: 'Deformación orgánica de dominio fBM con respuesta a la velocidad del cursor y grano arquitectónico.',
        en: 'Domain-warped fBM liquid ink ribbons reacting to pointer velocity with tactile film grain.',
      },
    },
    {
      id: 1,
      code: '02 · TOPOGRAPHIC',
      desc: {
        es: 'Isolíneas de elevación topográfica reactivas en tiempo real inspiradas en cartografía de redes y datos.',
        en: 'Real-time contour elevation isolines deformed by cursor gravity wells.',
      },
    },
    {
      id: 2,
      code: '03 · PGVECTOR FIELD',
      desc: {
        es: 'Retícula vectorial generativa cuyos ángulos rotan hacia el vector de movimiento (homenaje a búsqueda vectorial HNSW).',
        en: 'Generative vector lattice rotating dynamically toward pointer vectors (inspired by HNSW embeddings).',
      },
    },
  ];

  const swatches = ['#38bdf8', '#34d399', '#a3e635', '#f59e0b', '#e879f9', '#f43f5e'];

  return (
    <section className="lab-section">
      <div className="section-top-header">
        <div>
          <span className="mono-tag">04 // INTERACTIVE WEBGL &amp; PROCEDURAL 3D SANDBOX</span>
          <h2 className="section-display-title">
            {lang === 'es' ? 'LABORATORIO VISUAL' : 'VISUAL & SHADER LAB'}
          </h2>
        </div>
      </div>

      <div className="lab-grid">
        <div className="lab-controls-panel">
          <div className="lab-panel-header">
            <Sliders size={15} />
            <span>
              {lang === 'es'
                ? 'MOTOR GLSL EN TIEMPO REAL (MUEVE EL RATÓN POR EL LIENZO)'
                : 'LIVE GLSL SHADER ENGINE (MOVE CURSOR ACROSS VIEWPORT)'}
            </span>
          </div>

          <div className="shader-mode-cards">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`shader-mode-card ${shaderMode === m.id ? 'active' : ''}`}
                onClick={() => onChangeShaderMode(m.id)}
              >
                <div className="mode-card-top">
                  <strong>{m.code}</strong>
                  {shaderMode === m.id && <span className="active-pill">ACTIVE</span>}
                </div>
                <p>{m.desc[lang]}</p>
              </button>
            ))}
          </div>

          <div className="swatch-picker-row">
            <span className="mono-tag">
              {lang === 'es' ? 'ACENTO CROMÁTICO UNIFORM (u_accent):' : 'SHADER UNIFORM ACCENT (u_accent):'}
            </span>
            <div className="swatches">
              {swatches.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  className={`swatch-dot ${accentHex === hex ? 'active' : ''}`}
                  style={{ backgroundColor: hex }}
                  onClick={() => onChangeAccent(hex)}
                  aria-label={`Select accent ${hex}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Live 3D Procedural WebGL Geometry Showcase */}
        <div className="lab-3d-showcase">
          <div className="lab-panel-header">
            <Sparkles size={15} />
            <span>
              {lang === 'es'
                ? 'GEOMETRÍA 3D PROCEDURAL INTERACTIVA (THREE.JS / WEBGL)'
                : 'INTERACTIVE PROCEDURAL 3D GEOMETRY (THREE.JS / WEBGL)'}
            </span>
          </div>
          <div className="lab-glb-box">
            <Suspense
              fallback={<div className="slide-loading mono-tag">LOADING 3D ENGINE...</div>}
            >
              <GlbViewer accent={accentHex} lang={lang} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   5. CONTACT SECTION (Instant Copy + Direct Channels)
   ============================================================================ */
export function ContactSection({ lang = 'es' }) {
  const [copiedField, setCopiedField] = useState(null);

  const copyText = (val, key) => {
    navigator.clipboard?.writeText(val);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2200);
  };

  return (
    <section className="contact-section">
      <div className="contact-hero-box">
        <span className="mono-tag">05 // DIRECT TRANSMISSION · GRANADA, SPAIN</span>
        <h2 className="contact-big-heading">
          {lang === 'es' ? '¿HABLAMOS SOBRE DATOS, CLOUD O IA?' : 'LET’S BUILD DATA, CLOUD & AI SYSTEMS.'}
        </h2>
        <p className="contact-sub">
          {lang === 'es'
            ? 'Busco prácticas extracurriculares a partir de enero de 2027 donde aportar en Ingeniería del Dato, pipelines ETL/ELT, Cloud/SRE o desarrollo con Inteligencia Artificial.'
            : 'Available for internships starting January 2027 in Data Engineering, ETL/ELT pipelines, Cloud/SRE infrastructure, or AI Engineering.'}
        </p>

        <div className="contact-direct-cards">
          <div className="direct-contact-card">
            <div className="direct-icon">
              <Mail size={18} />
            </div>
            <div className="direct-body">
              <span className="mono-tag">EMAIL</span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </div>
            <button
              type="button"
              className="copy-pill-btn"
              onClick={() => copyText(PROFILE.email, 'email')}
            >
              {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
              <span>
                {copiedField === 'email'
                  ? lang === 'es'
                    ? 'Copiado'
                    : 'Copied'
                  : lang === 'es'
                  ? 'Copiar'
                  : 'Copy'}
              </span>
            </button>
          </div>

          <div className="direct-contact-card">
            <div className="direct-icon">
              <Phone size={18} />
            </div>
            <div className="direct-body">
              <span className="mono-tag">{lang === 'es' ? 'TELÉFONO' : 'PHONE'}</span>
              <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a>
            </div>
            <button
              type="button"
              className="copy-pill-btn"
              onClick={() => copyText(PROFILE.phone, 'phone')}
            >
              {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
              <span>
                {copiedField === 'phone'
                  ? lang === 'es'
                    ? 'Copiado'
                    : 'Copied'
                  : lang === 'es'
                  ? 'Copiar'
                  : 'Copy'}
              </span>
            </button>
          </div>
        </div>

        <div className="contact-socials-grid">
          {PROFILE.socials.map((soc) => (
            <a
              key={soc.name}
              href={soc.url}
              target={soc.url.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
              className="social-link-tile"
            >
              <div>
                <span className="mono-tag">{soc.name}</span>
                <strong>{soc.label}</strong>
              </div>
              <ExternalLink size={15} />
            </a>
          ))}
        </div>

        <div className="contact-cv-bar">
          <Terminal size={15} />
          <span>
            {lang === 'es'
              ? 'Descarga directa de currículum actualizado:'
              : 'Direct updated curriculum download:'}
          </span>
          <a href={PROFILE.cv} download="CV_Angel_Moreno_Exposito_ES.pdf">
            CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
