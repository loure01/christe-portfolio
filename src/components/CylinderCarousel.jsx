import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, Maximize2, MapPin } from 'lucide-react';



const MIN_CARDS = 9;
const GAP = 18; // space between cards, in px
export default function CylinderCarousel({ photos, onOpen, speed = 9 }) {
  const wrap = useRef(null);
  const ring = useRef(null);
  const cardEls = useRef([]);
  const st = useRef({
    angle: 0, vel: 0, target: null, dragging: false, hover: false, manual: false,
    visible: true, startX: 0, lastX: 0, lastT: 0, moved: 0, downIdx: null, step: 40, w: 240, front: 0
  });

  const [w, setW] = useState(240);
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const [imgErr, setImgErr] = useState({});

  const n = photos.length;
  const count = Math.max(n, MIN_CARDS);
  const cards = useMemo(
    () => (n ? Array.from({ length: count }, (_, i) => ({ photo: photos[i % n], idx: i % n })) : []),
    [photos, n, count]
  );

  const step = 360 / count;
  const h = Math.round(w * 0.75);
  const R = Math.round((w / 2) / Math.tan(Math.PI / count) + GAP);

  // card size follows the container width
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => setW(Math.round(Math.min(280, Math.max(150, el.clientWidth * 0.3))));
    measure();
    if (!('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // pause while off-screen
  useEffect(() => {
    const el = wrap.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => { st.current.visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // animation loop
  useEffect(() => {
    if (!n) return;
    const s = st.current;
    s.step = step;
    s.w = w;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf;
    let last = performance.now();

    const apply = () => {
      if (ring.current) ring.current.style.transform = `translateZ(${-R}px) rotateY(${-s.angle}deg)`;
      for (let i = 0; i < count; i++) {
        const el = cardEls.current[i];
        if (!el) continue;
        const yaw = ((((i * step - s.angle) % 360) + 540) % 360) - 180;
        const c = Math.max(0, Math.cos((yaw * Math.PI) / 180));
        el.style.opacity = (0.35 + 0.65 * c).toFixed(2);
      }
      const f = ((Math.round(s.angle / step) % count) + count) % count;
      if (f !== s.front) { s.front = f; setFront(f); }
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!s.visible && !s.dragging) return;

      if (!s.dragging) {
        if (s.target !== null) {
          s.angle += (s.target - s.angle) * 0.14;
          if (Math.abs(s.target - s.angle) < 0.05) { s.angle = s.target; s.target = null; }
          s.vel = 0;
        } else if (Math.abs(s.vel) > 3) {
          s.angle += s.vel * dt;
          s.vel *= Math.pow(0.04, dt);
        } else {
          s.vel = 0;
          if (!reduce && !s.hover && !s.manual) s.angle += speed * dt;
        }
      }
      apply();
    };

    apply();
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [n, count, step, w, R, speed]);

  // ---- drag / click ----
  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const s = st.current;
    s.dragging = true;
    s.startX = s.lastX = e.clientX;
    s.lastT = performance.now();
    s.moved = 0;
    s.vel = 0;
    s.target = null;
    const card = e.target.closest ? e.target.closest('[data-card]') : null;
    s.downIdx = card ? Number(card.dataset.idx) : null;

    const move = (ev) => {
      const now = performance.now();
      const dx = ev.clientX - s.lastX;
      s.lastX = ev.clientX;
      s.moved += Math.abs(dx);
      const dAng = -dx * (s.step / (s.w + GAP));
      s.angle += dAng;
      const dtm = Math.max(1, now - s.lastT) / 1000;
      s.lastT = now;
      s.vel = s.vel * 0.6 + (dAng / dtm) * 0.4;
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      s.dragging = false;
      if (s.moved < 6 && s.downIdx !== null) onOpen(s.downIdx);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };

  const togglePause = () => {
    const s = st.current;
    s.manual = !s.manual;
    setPaused(s.manual);
  };

  const stepBy = (d) => {
    const s = st.current;
    s.vel = 0;
    s.target = (Math.round(s.angle / s.step) + d) * s.step;
  };

  const onKeyDown = (e) => {
    if (e.code === 'Space') { e.preventDefault(); togglePause(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepBy(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepBy(1); }
  };

  if (!n) return null;
  const current = cards[front] ? cards[front].photo : photos[0];

  return (
    <div className="select-none print:hidden">
      <div
        ref={wrap}
        tabIndex={0}
        role="group"
        aria-label="Tour photo carousel. Press space to pause, arrow keys to step."
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') st.current.hover = true; }}
        onPointerLeave={() => { st.current.hover = false; }}
        className="relative w-full cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--ac)/0.6)] rounded-2xl"
        style={{
          height: h + 90,
          perspective: Math.max(900, Math.round(R * 1.7)),
          touchAction: 'pan-y',
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0, #000 14%, #000 86%, transparent 100%)',
          maskImage: 'linear-gradient(90deg, transparent 0, #000 14%, #000 86%, transparent 100%)'
        }}
      >
        <div ref={ring} className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
          {cards.map((c, i) => (
            <div
              key={i}
              data-card
              data-idx={c.idx}
              ref={(el) => (cardEls.current[i] = el)}
              className="absolute left-1/2 top-1/2 rounded-2xl overflow-hidden border border-white/15 bg-[#11141D] shadow-2xl shadow-black/50"
              style={{
                width: w,
                height: h,
                marginLeft: -w / 2,
                marginTop: -h / 2,
                transform: `rotateY(${i * step}deg) translateZ(${R}px)`,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              {!imgErr[c.photo.id] ? (
                <img
                  src={c.photo.src}
                  alt={c.photo.title}
                  draggable={false}
                  loading="lazy"
                  onError={() => setImgErr((e) => ({ ...e, [c.photo.id]: true }))}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#10131C]" />
              )}
              <div className="absolute inset-x-0 bottom-0 px-3 pt-8 pb-2.5 bg-gradient-to-t from-[#0B0D12]/90 to-transparent">
                <p className="text-[11px] font-medium text-slate-100 truncate">{c.photo.title}</p>
              </div>
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#0B0D12]/80 backdrop-blur ac-text border border-white/10">
                {c.photo.day}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* what's in front */}
      <div className="mt-2 flex flex-col items-center text-center px-4">
        <p className="text-[11px] uppercase tracking-widest ac-text flex items-center gap-1.5">
          <MapPin className="w-3 h-3" />{current.location}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold text-slate-100">{current.title}</h3>
        <p className="mt-1 text-sm text-slate-400 max-w-xl leading-relaxed line-clamp-2">{current.description}</p>

        <div className="mt-4 flex items-center gap-3">
          <button onClick={togglePause} aria-label={paused ? 'Play rotation' : 'Pause rotation'} className="icon-btn">
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            onClick={() => onOpen(cards[front] ? cards[front].idx : 0)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium ac-bg text-slate-950 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />View full size
          </button>
        </div>
      </div>
    </div>
  );
}