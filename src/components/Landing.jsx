import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Camera, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Magnetic } from './Effects';
import TiltPortrait from './TiltPortrait';

/* Your name made of dots: they fly in, scatter from the mouse, then regroup */
function StippleName({ lines }) {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const m = { x: -999, y: -999 };
    let dots = [], w = 0, h = 0, raf, dead = false;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth;
      if (!w) return;
      const font = (s) => `700 ${s}px 'Space Grotesk', system-ui, sans-serif`;
      ctx.font = font(100);
      const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
      const fs = Math.min(128, (w / widest) * 98);
      h = Math.ceil(fs * 2.3);
      c.style.height = `${h}px`;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = font(fs);
      ctx.textBaseline = 'top';
      lines.forEach((l, i) => ctx.fillText(l, 0, fs * (0.1 + i * 1.05)));
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      const gap = Math.max(2.6, fs / 30);
      dots = [];
      for (let y = 0; y < h; y += gap)
        for (let x = 0; x < w; x += gap) {
          if (data[(Math.floor(y * dpr) * c.width + Math.floor(x * dpr)) * 4 + 3] < 128) continue;
          dots.push({
            hx: x, hy: y,
            x: still ? x : Math.random() * w,
            y: still ? y : Math.random() * h,
            vx: 0, vy: 0, r: gap * (0.3 + Math.random() * 0.18), blue: y > h * 0.48
          });
        }
    };

    const draw = () => {
      const light = document.documentElement.dataset.theme === 'light';
      const top = light ? '#0f172a' : '#e2e8f0';
      const bottom = light ? '#1d4ed8' : '#bfdbfe';
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const dx = d.x - m.x, dy = d.y - m.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 90) {
          const f = (1 - dist / 90) * 4;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx = (d.vx + (d.hx - d.x) * 0.035) * 0.84;
        d.vy = (d.vy + (d.hy - d.y) * 0.035) * 0.84;
        d.x += d.vx;
        d.y += d.vy;
        ctx.fillStyle = d.blue ? bottom : top;
        ctx.fillRect(d.x - d.r, d.y - d.r, d.r * 2, d.r * 2);
      }
      raf = requestAnimationFrame(draw);
    };

    const move = (e) => {
      const r = c.getBoundingClientRect();
      m.x = e.clientX - r.left;
      m.y = e.clientY - r.top;
    };

    let lastW = 0;
    const resize = () => { if (c.clientWidth !== lastW) { lastW = c.clientWidth; build(); } };

    (document.fonts?.load("700 100px 'Space Grotesk'") || Promise.resolve()).catch(() => {}).then(() => {
      if (dead) return;
      resize();
      draw();
    });
    window.addEventListener('resize', resize);
    if (!still) window.addEventListener('pointermove', move, { passive: true });
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, [lines]);

  return <canvas ref={ref} aria-hidden="true" className="block w-full" />;
}

const NAME = ['Christe Mae', 'Castillon'];

export default function Landing() {
  return (
    <section className="min-h-[calc(100svh-4rem)] flex items-center py-12 border-b border-white/[0.06]">
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-8 min-w-0">
          <h1 className="sr-only">{NAME.join(' ')}</h1>
          <StippleName lines={NAME} />
          <p className="mt-6 text-lg text-slate-200">BSIT student at Holy Cross of Davao College</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-400">
            <MapPin className="w-3.5 h-3.5" />Davao City, Philippines
          </p>
          <p className="mt-4 text-base text-slate-400 leading-relaxed max-w-xl">{PROFILE.bio}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic href="#projects" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ac-bg text-slate-950 font-medium text-sm">
              <span>View projects</span><ArrowUpRight className="w-4 h-4" />
            </Magnetic>
            <Magnetic href="#tour" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#13161F] border border-white/10 text-sm font-medium">
              <Camera className="w-4 h-4 ac-text" /><span>Cebu tour</span>
            </Magnetic>
          </div>
        </div>
        <div className="md:col-span-4">
          <TiltPortrait src={PROFILE.portrait} name={PROFILE.name} />
        </div>
      </div>
    </section>
  );
}