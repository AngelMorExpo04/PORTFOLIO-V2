import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dot = { x: mouse.x, y: mouse.y };
    let visible = false;
    let hovering = false;
    let lastTarget = null;

    const interactiveSelector =
      'a, button, [role="button"], input, .bento-card, .vh-preview-dock, .arch-node-card';

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      const dEl = dotRef.current;
      if (!dEl) return;

      if (!visible) {
        visible = true;
        dot.x = mouse.x;
        dot.y = mouse.y;
        dEl.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
        dEl.classList.add('is-visible');
      }

      if (e.target !== lastTarget) {
        lastTarget = e.target;
        const nextHover = Boolean(e.target && e.target.closest && e.target.closest(interactiveSelector));
        if (nextHover !== hovering) {
          hovering = nextHover;
          dEl.classList.toggle('is-hovering', hovering);
        }
      }
    };

    const onLeave = () => {
      visible = false;
      if (dotRef.current) {
        dotRef.current.classList.remove('is-visible', 'is-hovering');
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      const dx = mouse.x - dot.x;
      const dy = mouse.y - dot.y;
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        dot.x += dx * 0.2;
        dot.y += dy * 0.2;
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
        }
      }
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true">
      <span className="custom-cursor-dot-visual" />
    </div>
  );
}
