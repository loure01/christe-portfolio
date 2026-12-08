import React, { useState, useRef } from 'react';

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
    setG({ x: (x / r.width) * 100, y: (y / r.height) * 100, o: 0.3 });
  };

  return (
    <div className="relative w-full max-w-[320px] mx-auto group">
      <div className="absolute -inset-4 rounded-[2rem] ac-glow blur-2xl opacity-40 animate-pulse" />
      <div
        ref={ref}
        onMouseMove={move}
        onMouseLeave={() => {
          setTf('perspective(900px) rotateX(0) rotateY(0)');
          setG((p) => ({ ...p, o: 0 }));
          setRt({ x: 0, y: 0 });
        }}
        style={{ transform: tf, transition: 'transform 160ms ease-out' }}
        className="relative aspect-[4/5] rounded-2xl card-surface overflow-hidden shadow-2xl shadow-black/60 select-none"
      >
        {!err ? (
          <img src={src} alt={name} onError={() => setErr(true)} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#171B26] to-[#0E1118]" />
        )}
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0B0D12]/95 to-transparent">
          <p className="text-sm font-medium text-slate-100">{name}</p>
          <p className="text-xs ac-text">BSIT • Holy Cross of Davao College</p>
        </div>
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ opacity: g.o, background: `radial-gradient(circle at ${g.x}% ${g.y}%, rgb(var(--ac) / 0.6), transparent 60%)` }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 hidden sm:block print:hidden" style={{ perspective: '1000px' }}>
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