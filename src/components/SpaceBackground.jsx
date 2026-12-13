import React, { useEffect, useRef } from 'react';
import { MaskLogo } from './TechLogo';

/* ------------------------------------------------------------------ *
 *  Floating logo space
 *  - your tech logos drift at different depths (far = small + blurry + faint,
 *    near = bigger + sharper), all plain single-color
 *  - mouse moves the scene in 3D-style parallax, scrolling drifts it too
 *  - a soft aurora glow in your accent color sits underneath
 * ------------------------------------------------------------------ */

const LOGOS = [
  ['php'], ['kotlin'], ['react'], ['mysql'], ['html5'], ['css3', 'css'], ['javascript'],
  ['tailwindcss'], ['git'], ['github'], ['vite'], ['androidstudio'], ['android'], ['xampp']
];

// tiny seeded random so the layout is the same on every load
const rng = (seed) => () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;

const ITEMS = (() => {
  const r = rng(11);
  const cols = 5, rows = 3;
  const cells = [];
  for (let c = 0; c < cols; c++) for (let w = 0; w < rows; w++) cells.push([c, w]);
  cells.sort(() => r() - 0.5);
  return LOGOS.map((slugs, i) => {
    const [c, w] = cells[i];
    const depth = 0.15 + r() * 0.85;
    return {
      slugs,
      fx: (c + 0.2 + r() * 0.6) / cols,
      fy: (w + 0.2 + r() * 0.6) / rows,
      depth,
      size: Math.round(22 + depth * 34),
      blur: +((1 - depth) * 2.2).toFixed(1),
      opacity: +(0.07 + depth * 0.15).toFixed(2),
      dur: +(7 + r() * 7).toFixed(1),
      delay: +(-r() * 8).toFixed(1)
    };
  });
})();

const BLOBS = [
  { cls: 'left-[-15vw] top-[-20vh] w-[65vw] h-[65vw]', a: 0.13, d: 0.3, dur: 30 },
  { cls: 'right-[-18vw] bottom-[-25vh] w-[55vw] h-[55vw]', a: 0.09, d: 0.5, dur: 36 },
  { cls: 'left-[30vw] top-[35vh] w-[40vw] h-[40vw]', a: 0.05, d: 0.2, dur: 42 }
];

export default function SpaceBackground() {
  const logoRefs = useRef([]);
  const blobRefs = useRef([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const m = { x: 0, y: 0, tx: 0, ty: 0 };
    let sy = window.scrollY;
    let raf;

    const place = () => {
      const vw = window.innerWidth, vh = window.innerHeight;
      const span = vh + 160;
      ITEMS.forEach((it, i) => {
        const el = logoRefs.current[i];
        if (!el) return;
        const x = it.fx * vw - m.x * it.depth * 44;
        const raw = it.fy * vh - sy * it.depth * 0.12 - m.y * it.depth * 30;
        const y = ((raw % span) + span) % span - 80; // wraps around, off-screen
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      BLOBS.forEach((b, i) => {
        const el = blobRefs.current[i];
        if (!el) return;
        el.style.transform = `translate3d(${(-m.x * b.d * 60).toFixed(1)}px, ${(-m.y * b.d * 40 - sy * b.d * 0.05).toFixed(1)}px, 0)`;
      });
    };

    const loop = () => {
      m.x += (m.tx - m.x) * 0.06;
      m.y += (m.ty - m.y) * 0.06;
      place();
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => { m.tx = (e.clientX / window.innerWidth) * 2 - 1; m.ty = (e.clientY / window.innerHeight) * 2 - 1; };
    const onScroll = () => { sy = window.scrollY; if (reduce) place(); };

    place();
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      window.addEventListener('mousemove', onMove, { passive: true });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', place);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', place);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none print:hidden" aria-hidden="true">
      <style>{`
        @keyframes bgFloat { 0%,100% { transform: translateY(0) rotate(-5deg); } 50% { transform: translateY(-16px) rotate(5deg); } }
        @keyframes bgDrift { from { transform: translate(0,0) scale(1); } to { transform: translate(4vw,3vh) scale(1.1); } }
        @media (prefers-reduced-motion: reduce) { .bg-float, .bg-drift { animation: none !important; } }
      `}</style>

      {/* aurora glow */}
      {BLOBS.map((b, i) => (
        <div key={i} ref={(el) => (blobRefs.current[i] = el)} className={`absolute ${b.cls} will-change-transform`}>
          <div
            className="bg-drift w-full h-full rounded-full"
            style={{
              background: `radial-gradient(circle, rgb(var(--ac) / ${b.a}), transparent 65%)`,
              animation: `bgDrift ${b.dur}s ease-in-out infinite alternate`
            }}
          />
        </div>
      ))}

      {/* floating logos */}
      {ITEMS.map((it, i) => (
        <div key={i} ref={(el) => (logoRefs.current[i] = el)} className="absolute left-0 top-0 will-change-transform">
          <div
            className="bg-float text-slate-200"
            style={{
              opacity: it.opacity,
              filter: it.blur ? `blur(${it.blur}px)` : undefined,
              animation: `bgFloat ${it.dur}s ease-in-out ${it.delay}s infinite`
            }}
          >
            <MaskLogo slugs={it.slugs} size={it.size} />
          </div>
        </div>
      ))}
    </div>
  );
}