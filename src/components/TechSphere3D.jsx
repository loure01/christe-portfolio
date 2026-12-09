import React, { useState, useEffect, useRef, useMemo } from 'react';
import { TechLogo } from './TechLogo';

const R = 140; // globe radius in px

/* Globe grid on a unit sphere: 5 parallels + 12 meridians */
function buildGrid() {
  const D = Math.PI / 180;
  const lines = [];
  [-60, -30, 0, 30, 60].forEach((lat) => {
    const pts = [];
    for (let t = 0; t <= 360; t += 10) {
      const p = lat * D, th = t * D;
      pts.push([Math.cos(p) * Math.cos(th), Math.sin(p), Math.cos(p) * Math.sin(th)]);
    }
    lines.push(pts);
  });
  for (let k = 0; k < 12; k++) {
    const th = k * 30 * D;
    const pts = [];
    for (let l = -90; l <= 90; l += 10) {
      const p = l * D;
      pts.push([Math.cos(p) * Math.cos(th), Math.sin(p), Math.cos(p) * Math.sin(th)]);
    }
    lines.push(pts);
  }
  return lines;
}

export default function TechSphere3D({ skills }) {
  const [rot, setRot] = useState({ x: 0.25, y: 0.4 });
  const drag = useRef({ active: false, lx: 0, ly: 0, vx: 0.004, vy: 0.008 });
  const grid = useMemo(buildGrid, []);

  const tags = useMemo(() => {
    const list = Object.values(skills).flat();
    const n = list.length;
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden-angle distribution
    return list.map((label, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      return { label, x: Math.cos(theta) * radiusAtY, y, z: Math.sin(theta) * radiusAtY };
    });
  }, [skills]);

  useEffect(() => {
    let raf;
    const animate = () => {
      if (!drag.current.active) {
        drag.current.vx *= 0.96;
        drag.current.vy = drag.current.vy * 0.96 + 0.0055 * 0.04;
        setRot((r) => ({ x: r.x + drag.current.vx, y: r.y + drag.current.vy }));
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onDown = (e) => { drag.current.active = true; drag.current.lx = e.clientX; drag.current.ly = e.clientY; };
  const onMove = (e) => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.lx;
    const dy = e.clientY - drag.current.ly;
    drag.current.lx = e.clientX;
    drag.current.ly = e.clientY;
    drag.current.vy = dx * 0.006;
    drag.current.vx = -dy * 0.006;
    setRot((r) => ({ x: r.x + drag.current.vx, y: r.y + drag.current.vy }));
  };
  const onUp = () => { drag.current.active = false; };

  const sinX = Math.sin(rot.x), cosX = Math.cos(rot.x);
  const sinY = Math.sin(rot.y), cosY = Math.cos(rot.y);

  // rotate a unit-sphere point: around Y, then X (same math as the logo tiles)
  const project = (p) => {
    const x1 = p[0] * cosY - p[2] * sinY;
    const z1 = p[2] * cosY + p[0] * sinY;
    const y2 = p[1] * cosX - z1 * sinX;
    const z2 = z1 * cosX + p[1] * sinX;
    return [x1 * R, y2 * R, z2];
  };

  // globe lines: front-facing segments bright, back-facing segments faint
  let front = '';
  let back = '';
  grid.forEach((line) => {
    const pr = line.map(project);
    for (let i = 0; i < pr.length - 1; i++) {
      const a = pr[i], b = pr[i + 1];
      const seg = `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
      if ((a[2] + b[2]) / 2 > 0) front += seg; else back += seg;
    }
  });

  const pad = 14;
  const size = (R + pad) * 2;

  return (
    <div className="mt-12 flex flex-col items-center select-none print:hidden">
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        className="relative w-full max-w-[420px] h-[340px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
      >
        <div className="pointer-events-none absolute w-60 h-60 rounded-full ac-glow blur-3xl opacity-30" />

        {/* globe lines */}
        <svg
          width={size}
          height={size}
          viewBox={`${-R - pad} ${-R - pad} ${size} ${size}`}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          fill="none"
          strokeLinecap="round"
        >
          <circle r={R} style={{ stroke: 'rgb(var(--ac) / 0.35)' }} strokeWidth="1.2" />
          <path d={back} strokeWidth="0.8" style={{ stroke: 'rgb(var(--ac) / 0.09)' }} />
          <path d={front} strokeWidth="1" style={{ stroke: 'rgb(var(--ac) / 0.32)' }} />
        </svg>

        {tags.map((t) => {
          const x1 = t.x * cosY - t.z * sinY;
          const z1 = t.z * cosY + t.x * sinY;
          const y2 = t.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + t.y * sinX;

          const depth = (z2 + 1) / 2; // 0 (back) to 1 (front)
          const scale = 0.68 + depth * 0.48;
          const opacity = 0.25 + depth * 0.75;

          return (
            <span
              key={t.label}
              style={{
                transform: `translate3d(${(x1 * R).toFixed(1)}px, ${(y2 * R).toFixed(1)}px, 0) scale(${scale.toFixed(2)})`,
                opacity: opacity.toFixed(2),
                zIndex: Math.round(depth * 40) + 2
              }}
              className={`absolute w-11 h-11 rounded-2xl flex items-center justify-center border transition-colors ${
                depth > 0.72
                  ? 'bg-[#13161F] border-[rgb(var(--ac)/0.6)] shadow-lg'
                  : 'bg-[#0E1118]/90 border-white/10'
              }`}
            >
              <TechLogo name={t.label} size={22} />
            </span>
          );
        })}
      </div>
    
    </div>
  );
}