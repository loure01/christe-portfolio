import React, { useState, useEffect, useRef } from 'react';

export function useTypewriter(words, speed = 70, pause = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), pause);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDel(false);
          setI((v) => v + 1);
        }
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);

  return text;
}

export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setShow(true), io.disconnect()),
      { threshold: 0.12 }
    );
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${show ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function NavAvatar({ src, name }) {
  const [err, setErr] = useState(false);
  return (
    <span className="relative inline-flex w-9 h-9 shrink-0 rounded-full p-[2px] ac-bg transition-transform duration-300 hover:scale-110 hover:rotate-6">
      {!err ? (
        <img src={src} alt={name} onError={() => setErr(true)} className="w-full h-full rounded-full object-cover object-top border-2 border-[#0B0D12]" />
      ) : (
        <span className="w-full h-full rounded-full bg-[#13161F] border-2 border-[#0B0D12] flex items-center justify-center text-[11px] font-semibold ac-text">
          {name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
        </span>
      )}
    </span>
  );
}

export function Magnetic({ children, className = '', ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.35;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => (ref.current.style.transform = 'translate(0,0)');
  const Tag = rest.href ? 'a' : 'button';
  return (
    <Tag ref={ref} onMouseMove={move} onMouseLeave={leave} className={`magnetic ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function TiltCard({ children, className = '', onClick, max = 10 }) {
  const ref = useRef(null);
  const [s, setS] = useState({ t: '', x: 50, y: 50, o: 0 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setS({
      t: `perspective(950px) rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max).toFixed(2)}deg) translateY(-4px)`,
      x: px * 100,
      y: py * 100,
      o: 1
    });
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={move}
      onMouseLeave={() => setS({ t: '', x: 50, y: 50, o: 0 })}
      style={{ transform: s.t, transition: s.o ? 'transform 90ms linear' : 'transform 400ms ease-out' }}
      className={`relative rounded-2xl card-surface tilt-3d ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{ opacity: s.o, background: `radial-gradient(380px circle at ${s.x}% ${s.y}%, rgb(var(--ac) / 0.18), transparent 45%)` }}
      />
      <div className="relative z-10 h-full tilt-pop">{children}</div>
    </div>
  );
}

export function ParticleField({ rgb }) {
  const ref = useRef(null);
  const col = useRef(rgb);
  col.current = rgb.split(' ').join(',');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = ref.current;
    const ctx = c.getContext('2d');
    let w, h, raf, pts = [];
    const m = { x: -999, y: -999 };

    const size = () => {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
      pts = Array.from({ length: Math.min(70, Math.floor((w * h) / 20000)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35
      }));
    };

    const mv = (e) => { m.x = e.clientX; m.y = e.clientY; };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - m.x;
        const dy = p.y - m.y;
        const d = Math.hypot(dx, dy);
        if (d < 140) { p.x += (dx / d) * 1.6; p.y += (dy / d) * 1.6; }
        ctx.fillStyle = `rgba(${col.current},.55)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, 6.283);
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dd = Math.hypot(p.x - q.x, p.y - q.y);
          if (dd < 130) {
            ctx.strokeStyle = `rgba(${col.current},${0.16 * (1 - dd / 130)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        if (d < 180) {
          ctx.strokeStyle = `rgba(${col.current},${0.35 * (1 - d / 180)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      });
      raf = requestAnimationFrame(draw);
    };

    size();
    draw();
    window.addEventListener('resize', size);
    window.addEventListener('mousemove', mv, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('mousemove', mv);
    };
  }, []);

  return <canvas ref={ref} className="fixed inset-0 z-0 pointer-events-none print:hidden" />;
}

export function CursorFollower() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: -100, y: -100, rx: -100, ry: -100 });
  const [big, setBig] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const mv = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      setBig(!!e.target.closest('a,button,[data-hover]'));
    };
    let raf;
    const loop = () => {
      const p = pos.current;
      p.rx += (p.x - p.rx) * 0.16;
      p.ry += (p.y - p.ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate(${p.x}px, ${p.y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${p.rx}px, ${p.ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', mv, { passive: true });
    loop();
    return () => {
      window.removeEventListener('mousemove', mv);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="print:hidden hidden md:block pointer-events-none">
      <div
        ref={ring}
        className="fixed top-0 left-0 z-[90] -ml-5 -mt-5 w-10 h-10 rounded-full border ac-border transition-[width,height,margin,background] duration-200"
        style={big ? { width: 56, height: 56, marginLeft: -28, marginTop: -28, background: 'rgb(var(--ac) / 0.12)' } : {}}
      />
      <div ref={dot} className="fixed top-0 left-0 z-[90] -ml-[3px] -mt-[3px] w-1.5 h-1.5 rounded-full ac-bg" />
    </div>
  );
}