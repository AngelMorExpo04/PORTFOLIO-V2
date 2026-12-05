import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    // Only enable on devices with a fine pointer (desktop mouse/trackpad)
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };
    const dot = { x: mouse.x, y: mouse.y };
    let visible = false;
    let hovering = false;
    let pressed = false;

    const interactiveSelector =
      'a, button, [role="button"], input, .bento-card, .vh-preview-dock, .arch-node-card';

    const updateClasses = () => {
      const rEl = ringRef.current;
      const dEl = dotRef.current;
      if (!rEl || !dEl) return;
      rEl.classList.toggle('is-visible', visible);
      dEl.classList.toggle('is-visible', visible);
      rEl.classList.toggle('is-hovering', hovering);
      dEl.classList.toggle('is-hovering', hovering);
      rEl.classList.toggle('is-pressed', pressed);
      dEl.classList.toggle('is-pressed', pressed);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) {
        ring.x = mouse.x;
        ring.y = mouse.y;
        dot.x = mouse.x;
        dot.y = mouse.y;
        visible = true;
      }
      const target = e.target;
      hovering = Boolean(target && target.closest && target.closest(interactiveSelector));
      updateClasses();
    };

    const onDown = () => {
      pressed = true;
      updateClasses();
    };

    const onUp = () => {
      pressed = false;
      updateClasses();
    };

    const onLeave = () => {
      visible = false;
      updateClasses();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      // Outer circle moves fast & crisp with the pointer
      ring.x += (mouse.x - ring.x) * 0.48;
      ring.y += (mouse.y - ring.y) * 0.48;

      // Center dot trails slightly behind the circle and settles back to center
      dot.x += (mouse.x - dot.x) * 0.14;
      dot.y += (mouse.y - dot.y) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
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
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}
