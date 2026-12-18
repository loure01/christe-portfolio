import React, { useState, useRef } from 'react';

const FEATHER = 'radial-gradient(ellipse 64% 68% at 50% 44%, #000 58%, transparent 100%)';

export default function TiltPortrait({ src, name }) {
  const ref = useRef(null);
  const [tf, setTf] = useState('perspective(900px) rotateX(0) rotateY(0)');
  const [g, setG] = useState({ x: 50, y: 50, o: 0 });
  const [err, setErr] = useState(false);
  const [rt, setRt] = useState({ x: 0, y: 0 });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setRt({ x: (y / r.height - 0.5) * -22, y: (x / r.width - 0.5) * 34 });
    setTf(`perspective(900px) rotateX(${(((y - r.height / 2) / (r.height / 2)) * -9).toFixed(2)}deg) rotateY(${(((x - r.width / 2) / (r.width / 2)) * 9).toFixed(2)}deg) scale3d(1.03,1.03,1.03)`);
    setG({ x: (x / r.width) * 100, y: (y / r.height) * 100, o: 0.25 });
  };

  return (
    <div className="relative w-full max-w-[320px] mx-auto group">
      <div className="absolute -inset-4 rounded-[2rem] ac-glow blur-3xl opacity-20 animate-pulse pointer-events-none" />

      <div
        ref={ref}
        onMouseMove={move}
        onMouseLeave={() => {
          setTf('perspective(900px) rotateX(0) rotateY(0)');
          setG((p) => ({ ...p, o: 0 }));
          setRt({ x: 0, y: 0 });
        }}
        style={{ transform: tf, transition: 'transform 160ms ease-out' }}
        className="relative aspect-[4/5] select-none"
      >
        <div className="absolute inset-0" style={{ WebkitMaskImage: FEATHER, maskImage: FEATHER }}>
          {!err ? (
            <img src={src} alt={name} onError={() => setErr(true)} className="w-full h-full object-cover" draggable={false} />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#171B26] to-[#0E1118]" />
          )}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{ opacity: g.o, background: `radial-gradient(circle at ${g.x}% ${g.y}%, rgb(var(--ac) / 0.5), transparent 60%)` }}
          />
        </div>
      </div>

      <div className="mt-3 text-center" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.85)' }}>
        <p className="text-sm font-medium text-slate-100">{name}</p>
        <p className="text-xs ac-text">BSIT • Holy Cross of Davao College</p>
      </div>

      <div className="pointer-events-none absolute left-0 top-0 w-full aspect-[4/5] hidden sm:block print:hidden" style={{ perspective: '1000px' }}>
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: `rotateX(${-14 + rt.x}deg) rotateY(${rt.y}deg)`, transition: 'transform 200ms ease-out' }}>
          <div className="orbit absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
            {['PHP', 'Kotlin', 'React', 'MySQL', 'Tailwind', 'Git', 'JavaScript', 'Android'].map((t, i) => (
              <span key={t} className="orbit-chip" style={{ transform: `rotateY(${i * 45}deg) translateZ(185px)` }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}