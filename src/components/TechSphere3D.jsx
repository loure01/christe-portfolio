import React, { useState, useEffect, useRef, useMemo } from 'react';
import { TechLogo } from './TechLogo';

export default function TechSphere3D({ skills }) {
  const [rot, setRot] = useState({ x: 0.25, y: 0.4 });
  const drag = useRef({ active: false, lx: 0, ly: 0, vx: 0.004, vy: 0.008 });

  const tags = useMemo(() => {
    const list = Object.values(skills).flat();
    const n = list.length;
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle distribution

    return list.map((label, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      return {
        label,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY
      };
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

  const onDown = (e) => {
    drag.current.active = true;
    drag.current.lx = e.clientX;
    drag.current.ly = e.clientY;
  };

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

  const onUp = () => {
    drag.current.active = false;
  };

  const radius = 128;
  const sinX = Math.sin(rot.x), cosX = Math.cos(rot.x);
  const sinY = Math.sin(rot.y), cosY = Math.cos(rot.y);

  return (
    <div className="mt-12 flex flex-col items-center select-none print:hidden">
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        className="relative w-full max-w-[380px] h-[290px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
      >
        <div className="pointer-events-none absolute w-56 h-56 rounded-full ac-glow blur-3xl opacity-35" />
        <div className="pointer-events-none absolute w-60 h-60 rounded-full border border-white/[0.06]" />

        {tags.map((t) => {
          // Rotate around Y then X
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
                transform: `translate3d(${(x1 * radius).toFixed(1)}px, ${(y2 * radius).toFixed(1)}px, 0) scale(${scale.toFixed(2)})`,
                opacity: opacity.toFixed(2),
                zIndex: Math.round(depth * 40)
              }}
              className={`absolute w-12 h-12 rounded-2xl flex items-center justify-center border transition-colors ${
                depth > 0.72
                  ? 'bg-[#13161F] border-[rgb(var(--ac)/0.6)] shadow-lg'
                  : 'bg-[#0E1118]/90 border-white/10'
              }`}
            >
              <TechLogo name={t.label} size={24} />
            </span>
          );
        })}
      </div>
    
    </div>
  );
}