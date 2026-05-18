'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const rafId = useRef(null);

  useEffect(() => {
    /* Only show on hover-capable devices */
    if (!window.matchMedia('(hover: hover)').matches) return;

    const dot = dotRef.current;
    const ringEl = ringRef.current;
    if (!dot || !ringEl) return;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const onEnterInteractive = () => {
      dot.style.transform = `translate(-50%, -50%) scale(1.8)`;
      dot.style.background = '#A78BFA';
      ringEl.style.width = '44px';
      ringEl.style.height = '44px';
      ringEl.style.opacity = '0.4';
    };

    const onLeaveInteractive = () => {
      dot.style.transform = `translate(-50%, -50%) scale(1)`;
      dot.style.background = '#7C5CFF';
      ringEl.style.width = '32px';
      ringEl.style.height = '32px';
      ringEl.style.opacity = '1';
    };

    document.addEventListener('mousemove', onMove);

    const interactives = document.querySelectorAll('a, button, [data-cursor-hover]');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnterInteractive);
      el.addEventListener('mouseleave', onLeaveInteractive);
    });

    function tick() {
      ring.current.x += (pos.current.x - ring.current.x) * 0.1;
      ring.current.y += (pos.current.y - ring.current.y) * 0.1;

      if (dot) {
        dot.style.left = `${pos.current.x}px`;
        dot.style.top = `${pos.current.y}px`;
      }
      if (ringEl) {
        ringEl.style.left = `${ring.current.x}px`;
        ringEl.style.top = `${ring.current.y}px`;
      }
      rafId.current = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      cancelAnimationFrame(rafId.current);
      document.removeEventListener('mousemove', onMove);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterInteractive);
        el.removeEventListener('mouseleave', onLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[9999] w-2 h-2 rounded-full bg-violet"
        style={{
          top: 0,
          left: 0,
          transform: 'translate(-50%, -50%)',
          transition: 'background 0.15s, transform 0.15s',
          willChange: 'left, top',
        }}
      />
      <div
        ref={ringRef}
        className="fixed pointer-events-none z-[9998] rounded-full"
        style={{
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          border: '1.5px solid rgba(124,92,255,0.45)',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.3s, height 0.3s, opacity 0.3s',
          willChange: 'left, top',
        }}
      />
    </>
  );
}
