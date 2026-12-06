import React, { useEffect, useRef, useState } from 'react';
import ShaderCanvas from './components/ShaderCanvas.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import {
  AboutCvSection,
  ContactSection,
  HomeSection,
  ShaderLabSection,
  StackCertsSection,
} from './components/ProfileSections.jsx';
import { PROFILE, PROJECTS } from './data/portfolioData.js';

const NAV_ITEMS = [
  { id: 'home', label: { es: 'Inicio', en: 'Home' }, code: '01' },
  { id: 'projects', label: { es: `Proyectos [${PROJECTS.length}]`, en: `Projects [${PROJECTS.length}]` }, code: '02' },
  { id: 'about', label: { es: 'Perfil & CV', en: 'Profile & CV' }, code: '03' },
  { id: 'stack', label: { es: 'Stack & Certs', en: 'Stack & Certs' }, code: '04' },
  { id: 'lab', label: { es: 'Lab Visual', en: 'Shader Lab' }, code: '05' },
  { id: 'contact', label: { es: 'Contacto', en: 'Contact' }, code: '06' },
];

const SHADER_LABELS = ['SILK', 'TOPO', 'VEC'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('es');
  const [shaderMode, setShaderMode] = useState(0);
  const [accentHex, setAccentHex] = useState('#38bdf8');
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const mainStageRef = useRef(null);
  const coordsRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang);
  }, [theme, lang]);

  // Track cursor coordinates via direct DOM ref (zero React re-renders on pointermove!)
  useEffect(() => {
    let throttle = 0;
    const onMove = (e) => {
      const now = performance.now();
      if (now - throttle < 80) return;
      throttle = now;
      if (coordsRef.current) {
        const x = (e.clientX / Math.max(window.innerWidth, 1)).toFixed(2);
        const y = (e.clientY / Math.max(window.innerHeight, 1)).toFixed(2);
        coordsRef.current.textContent = `XY(${x}, ${y}) · GLSL_MODE_0${shaderMode + 1}`;
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [shaderMode]);

  // Reset scroll of inner stage when switching sections
  const handleNavigate = (secId) => {
    setActiveSection(secId);
    if (mainStageRef.current) {
      mainStageRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStageScroll = (e) => {
    const el = e.currentTarget;
    const max = Math.max(1, el.scrollHeight - el.clientHeight);
    setScrollProgress(el.scrollTop / max);
  };

  return (
    <div className={`portfolio-shell theme-${theme}`} style={{ '--active-accent': accentHex }}>
      <CustomCursor />
      {/* Outer Frame Margin Controls (p5aholic.me signature left vertical spine & telemetry) */}
      <div className="frame-outer-spine left-spine">
        <button
          type="button"
          className={`spine-toggle ${theme === 'light' ? 'active' : ''}`}
          onClick={() => setTheme('light')}
        >
          {theme === 'light' ? '■' : '□'} LIGHT
        </button>
        <button
          type="button"
          className={`spine-toggle ${theme === 'dark' ? 'active' : ''}`}
          onClick={() => setTheme('dark')}
        >
          {theme === 'dark' ? '■' : '□'} DARK
        </button>
        <span className="spine-divider">/</span>
        <button
          type="button"
          className="spine-toggle"
          onClick={() => setLang((l) => (l === 'es' ? 'en' : 'es'))}
          title="Switch Language ES / EN"
        >
          {lang === 'es' ? '● ES / EN' : 'ES / ● EN'}
        </button>
        <span className="spine-divider">/</span>
        <button
          type="button"
          className="spine-toggle"
          onClick={() => setShaderMode((m) => (m + 1) % 3)}
          title="Cycle WebGL Shader"
        >
          GLSL:{SHADER_LABELS[shaderMode]}
        </button>
      </div>

      <div className="frame-outer-top">
        <span className="frame-telemetry">ÁNGEL MORENO EXPÓSITO — PORTFOLIO v2.0</span>
        <span className="frame-telemetry hide-sm">{PROFILE.location.coords}</span>
      </div>

      <div className="frame-outer-bottom">
        <span ref={coordsRef} className="frame-telemetry">
          XY(0.50, 0.50) · GLSL_MODE_0{shaderMode + 1}
        </span>
        <span className="frame-telemetry">
          {lang === 'es' ? 'GRANADA, ESPAÑA · UGR ETSIIT' : 'GRANADA, SPAIN · UGR ETSIIT'}
        </span>
      </div>

      {/* Main Architectural Framed Canvas */}
      <div className="architectural-frame">
        {/* Background Interactive WebGL Shader */}
        <ShaderCanvas
          theme={theme}
          accentHex={accentHex}
          shaderMode={shaderMode}
          scrollProgress={scrollProgress}
        />

        {/* Corner Architectural Crosshairs */}
        <span className="corner-mark tl" aria-hidden="true" />
        <span className="corner-mark tr" aria-hidden="true" />
        <span className="corner-mark bl" aria-hidden="true" />
        <span className="corner-mark br" aria-hidden="true" />

        {/* Persistent Left Architectural Sidebar (p5aholic.me layout) / Mobile Top Header */}
        <header className="frame-sidebar">
          <div className="sidebar-top-row">
            <div className="brand-block" onClick={() => handleNavigate('home')} role="button" tabIndex={0}>
              <h2 className="brand-name">{PROFILE.shortName}</h2>
              <p className="brand-role">{PROFILE.headline[lang]}</p>
            </div>

            {/* Mobile Quick Controls Bar */}
            <div className="mobile-quick-controls">
              <button
                type="button"
                onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? '☀' : '☾'}
              </button>
              <button type="button" onClick={() => setLang((l) => (l === 'es' ? 'en' : 'es'))}>
                {lang.toUpperCase()}
              </button>
              <button type="button" onClick={() => setShaderMode((m) => (m + 1) % 3)}>
                {SHADER_LABELS[shaderMode]}
              </button>
              <a href={PROFILE.cv} target="_blank" rel="noreferrer" className="mobile-cv-chip">
                CV
              </a>
            </div>
          </div>

          <nav className="frame-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`frame-nav-link ${isCurrent ? 'is-current' : ''}`}
                  onClick={() => handleNavigate(item.id)}
                >
                  <span className="nav-dot">{isCurrent ? '●' : item.code}</span>
                  <span className="nav-text">{item.label[lang]}</span>
                </button>
              );
            })}
          </nav>

          <div className="sidebar-footer-links">
            <a href={PROFILE.cv} target="_blank" rel="noreferrer" className="sidebar-cv-pill">
              ↓ CV (PDF)
            </a>
            <div className="sidebar-mini-socials">
              <a href="https://github.com/AngelMorExpo04" target="_blank" rel="noreferrer">
                GH
              </a>
              <a
                href="https://www.linkedin.com/in/angel-moreno-exposito"
                target="_blank"
                rel="noreferrer"
              >
                IN
              </a>
              <a href={`mailto:${PROFILE.email}`}>MAIL</a>
            </div>
          </div>
        </header>

        {/* Scrollable Stage Area Inside the Frame */}
        <main
          ref={mainStageRef}
          className="frame-stage"
          onScroll={handleStageScroll}
        >
          {activeSection === 'home' && (
            <HomeSection
              projects={PROJECTS}
              lang={lang}
              onNavigate={handleNavigate}
              onSelectProject={(proj) => setSelectedProject(proj)}
              onHoverAccent={setAccentHex}
            />
          )}

          {activeSection === 'projects' && (
            <ProjectsSection
              projects={PROJECTS}
              lang={lang}
              onSelectProject={(proj) => setSelectedProject(proj)}
              onHoverAccent={setAccentHex}
            />
          )}

          {activeSection === 'about' && (
            <AboutCvSection lang={lang} onNavigate={handleNavigate} />
          )}

          {activeSection === 'stack' && (
            <StackCertsSection lang={lang} onHoverAccent={setAccentHex} />
          )}

          {activeSection === 'lab' && (
            <ShaderLabSection
              lang={lang}
              shaderMode={shaderMode}
              onChangeShaderMode={setShaderMode}
              accentHex={accentHex}
              onChangeAccent={setAccentHex}
            />
          )}

          {activeSection === 'contact' && <ContactSection lang={lang} />}
        </main>
      </div>

      {/* Case-Study Drawer Modal with Multi-Slide Photo/3D/Architecture Carousel */}
      <ProjectModal
        project={selectedProject}
        allProjects={PROJECTS}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => {
          setSelectedProject(proj);
          setAccentHex(proj.accent);
        }}
      />
    </div>
  );
}
