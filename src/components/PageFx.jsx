import React, { useEffect, useRef } from 'react';

/* Scroll-progress bar + cursor spotlight.
   Driven by refs, so scrolling or moving the mouse no longer re-renders the whole page. */
export default function PageFx() {
  const bar = useRef(null);
  const glow = useRef(null);

  useEffect(() => {
    const m = { x: -500, y: -500 };
    let raf = 0;
    let pending = false;

    const apply = () => {
      pending = false;
      const h = document.documentElement;
      const p = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100;
      if (bar.current) bar.current.style.width = `${p}%`;
      if (glow.current) {
        glow.current.style.background = `radial-gradient(650px circle at ${m.x}px ${m.y}px, rgb(var(--ac) / 0.07), transparent 60%)`;
      }
    };
    const schedule = () => {
      if (pending) return;
      pending = true;
      raf = requestAnimationFrame(apply);
    };
    const onMove = (e) => { m.x = e.clientX; m.y = e.clientY; schedule(); };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60]">
        <div ref={bar} className="h-full ac-bg" style={{ width: 0, boxShadow: '0 0 12px rgb(var(--ac))' }} />
      </div>
      <div ref={glow} className="pointer-events-none fixed inset-0 z-0" />
    </>
  );
}