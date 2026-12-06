import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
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
    let pressed = false;
    let lastTarget = null;

    const interactiveSelector =
      'a, button, [role="button"], input, .bento-card, .vh-preview-dock, .arch-node-card';

    const syncState = (nextVisible, nextHovering, nextPressed) => {
      const rEl = ringRef.current;
      const dEl = dotRef.current;
      if (!rEl || !dEl) return;

      if (nextVisible !== visible) {
        visible = nextVisible;
        rEl.classList.toggle('is-visible', visible);
        dEl.classList.toggle('is-visible', visible);
      }
      if (nextHovering !== hovering) {
        hovering = nextHovering;
        rEl.classList.toggle('is-hovering', hovering);
        dEl.classList.toggle('is-hovering', hovering);
      }
      if (nextPressed !== pressed) {
        pressed = nextPressed;
        rEl.classList.toggle('is-pressed', pressed);
        dEl.classList.toggle('is-pressed', pressed);
      }
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Instant 1:1 GPU transform on the outer circle (zero interpolation, zero layout)
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }

      if (!visible) {
        dot.x = mouse.x;
        dot.y = mouse.y;
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
        }
      }

      let nextHover = hovering;
      if (e.target !== lastTarget) {
        lastTarget = e.target;
        nextHover = Boolean(e.target && e.target.closest && e.target.closest(interactiveSelector));
      }
      syncState(true, nextHover, pressed);
    };

    const onDown = () => syncState(visible, hovering, true);
    const onUp = () => syncState(visible, hovering, false);
    const onLeave = () => syncState(false, false, false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      const dx = mouse.x - dot.x;
      const dy = mouse.y - dot.y;
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        dot.x += dx * 0.18;
        dot.y += dy * 0.18;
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
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true">
        <span className="custom-cursor-ring-visual" />
      </div>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true">
        <span className="custom-cursor-dot-visual" />
      </div>
    </>
  );
}
