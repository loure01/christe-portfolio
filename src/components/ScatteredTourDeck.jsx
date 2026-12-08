import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Calendar, ChevronLeft, ChevronRight, X, Play, Pause, Maximize2 } from 'lucide-react';

export function ScatteredTourDeck({ photos, onOpen }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [imgErr, setImgErr] = useState({});
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0 });
  const sx = useRef(null);

  const safeActive = Math.min(active, Math.max(0, photos.length - 1));
  const go = useCallback(
    (d) => {
      if (!photos.length) return;
      setActive((i) => (i + d + photos.length) % photos.length);
    },
    [photos.length]
  );

  useEffect(() => {
    const k = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [go]);

  if (!photos.length) return null;

  const SLOTS = [
    { x: 0, y: 58, rot: 0, scale: 1.06, z: 30, depth: 55, dim: 1 },
    { x: -165, y: 12, rot: -3.5, scale: 0.92, z: 24, depth: 36, dim: 0.92 },
    { x: 165, y: 14, rot: 3.5, scale: 0.92, z: 23, depth: 36, dim: 0.92 },
    { x: -285, y: -46, rot: -6, scale: 0.82, z: 18, depth: 20, dim: 0.85 },
    { x: 285, y: -42, rot: 5.5, scale: 0.82, z: 17, depth: 20, dim: 0.85 },
    { x: -375, y: -120, rot: -11, scale: 0.72, z: 12, depth: 6, dim: 0.78 },
    { x: 375, y: -118, rot: 11, scale: 0.72, z: 11, depth: 6, dim: 0.78 },
    { x: 0, y: -36, rot: 1.5, scale: 0.84, z: 15, depth: 14, dim: 0.82 },
    { x: -120, y: -96, rot: -5, scale: 0.74, z: 10, depth: 2, dim: 0.72 },
    { x: 125, y: -94, rot: 4.5, scale: 0.74, z: 9, depth: 2, dim: 0.72 }
  ];

  const visibleCount = Math.min(photos.length, SLOTS.length);
  const deck = Array.from({ length: visibleCount }, (_, slotIdx) => {
    const photoIndex = (safeActive + slotIdx) % photos.length;
    return { photo: photos[photoIndex], photoIndex, slot: SLOTS[slotIdx], slotIdx };
  });

  const handleStageMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setStageTilt({
      rx: Number((-ny * 8).toFixed(2)),
      ry: Number((nx * 10).toFixed(2))
    });
  };

  return (
    <div className="select-none print:hidden">
      <div
        onPointerDown={(e) => (sx.current = e.clientX)}
        onPointerUp={(e) => {
          if (sx.current === null) return;
          const d = e.clientX - sx.current;
          if (Math.abs(d) > 45) go(d < 0 ? 1 : -1);
          sx.current = null;
        }}
        onMouseMove={handleStageMove}
        onMouseLeave={() => setStageTilt({ rx: 0, ry: 0 })}
        style={{
          transform: `perspective(1200px) rotateX(${stageTilt.rx}deg) rotateY(${stageTilt.ry}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 220ms ease-out'
        }}
        className="relative h-[430px] sm:h-[520px] w-full flex items-center justify-center overflow-visible"
      >
        <div
          style={{ transform: 'translateZ(-20px)' }}
          className="pointer-events-none absolute w-[480px] h-[300px] rounded-full ac-glow blur-3xl opacity-30"
        />

        {deck.map(({ photo, photoIndex, slot, slotIdx }) => {
          const isHovered = hovered === photo.id;
          const isHero = slotIdx === 0 && hovered === null;

          const spreadX = typeof window !== 'undefined' && window.innerWidth < 640 ? slot.x * 0.42 : slot.x;
          const spreadY = typeof window !== 'undefined' && window.innerWidth < 640 ? slot.y * 0.65 : slot.y;

          const transform = isHovered
            ? `translate3d(calc(-50% + ${spreadX * 0.65}px), calc(-50% + ${spreadY * 0.55 - 14}px), 90px) rotate(0deg) scale(1.16)`
            : `translate3d(calc(-50% + ${spreadX}px), calc(-50% + ${spreadY}px), ${slot.depth}px) rotate(${slot.rot}deg) scale(${slot.scale})`;

          return (
            <div
              key={photo.id}
              data-hover
              onMouseEnter={() => setHovered(photo.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                if (slotIdx === 0 || isHovered) {
                  onOpen(photoIndex);
                } else {
                  setActive(photoIndex);
                }
              }}
              style={{
                left: '50%',
                top: '56%',
                transform,
                zIndex: isHovered ? 60 : slot.z,
                opacity: isHovered ? 1 : slot.dim,
                transition: 'transform 420ms cubic-bezier(0.2, 0.85, 0.25, 1), opacity 300ms ease, box-shadow 300ms ease, border-color 300ms ease',
                boxShadow: isHovered
                  ? '0 32px 70px -12px rgba(0,0,0,0.85), 0 0 36px -6px rgb(var(--ac) / 0.55)'
                  : isHero
                  ? '0 28px 60px -15px rgba(0,0,0,0.8), 0 0 28px -10px rgb(var(--ac) / 0.35)'
                  : '0 18px 40px -14px rgba(0,0,0,0.75)'
              }}
              className={`absolute w-[250px] sm:w-[370px] rounded-2xl overflow-hidden bg-[#11141D] border cursor-pointer ${
                isHovered || isHero ? 'border-[rgb(var(--ac)/0.65)]' : 'border-white/15'
              }`}
            >
              <div className="px-3.5 py-2 bg-[#0B0D12]/95 border-b border-white/[0.08] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="text-[11px] font-medium text-slate-200 truncate max-w-[160px] sm:max-w-[230px] ml-1">
                    {photo.title}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/[0.06] ac-text shrink-0">
                  {photo.day}
                </span>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#090B10] overflow-hidden">
                {!imgErr[photo.id] ? (
                  <img
                    src={photo.src}
                    alt={photo.title}
                    draggable={false}
                    onError={() => setImgErr((e) => ({ ...e, [photo.id]: true }))}
                    className={`w-full h-full transition-all duration-300 ${
                      isHovered ? 'object-contain bg-[#090B10]' : 'object-cover'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full bg-[#10131C]" />
                )}

                <div
                  className={`absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0B0D12]/95 via-[#0B0D12]/75 to-transparent transition-opacity duration-200 flex items-end justify-between gap-2 ${
                    isHovered || isHero ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-wider ac-text">{photo.location}</p>
                    <p className="text-xs text-slate-200 line-clamp-1">{photo.description}</p>
                  </div>
                  <span className="p-1.5 rounded-lg ac-bg text-slate-950 shrink-0" title="Open Fullscreen">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col items-center gap-3">
        <div className="flex items-center justify-center gap-4">
          <button onClick={() => go(-1)} aria-label="Previous slide" className="icon-btn">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={() => go(1)} aria-label="Next slide" className="icon-btn">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5 max-w-md">
          {photos.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setActive(idx)}
              aria-label={`Go to slide ${idx + 1}: ${p.title}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === safeActive ? 'w-6 ac-bg' : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Lightbox({ photos, index, setIndex, onClose }) {
  const item = photos[index];
  const [auto, setAuto] = useState(false);
  const prev = useCallback(() => setIndex((i) => (i - 1 + photos.length) % photos.length), [photos.length, setIndex]);
  const next = useCallback(() => setIndex((i) => (i + 1) % photos.length), [photos.length, setIndex]);

  useEffect(() => {
    const k = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [prev, next, onClose]);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(next, 2800);
    return () => clearInterval(t);
  }, [auto, next]);

  const touch = useRef(0);
  if (!item) return null;

  return (
    <div onClick={onClose} className="fixed inset-0 z-[95] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 print:hidden">
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(d) > 50) d > 0 ? prev() : next();
        }}
        className="pop w-full max-w-3xl rounded-2xl card-surface overflow-hidden shadow-2xl"
      >
        <div className="relative aspect-[16/10] bg-[#0B0D12]">
          <img key={item.id} src={item.src} alt={item.title} onError={(e) => (e.currentTarget.style.display = 'none')} className="w-full h-full object-contain fade-img" />
          <button onClick={prev} aria-label="Previous photo" className="nav-btn left-3"><ChevronLeft className="w-5 h-5" /></button>
          <button onClick={next} aria-label="Next photo" className="nav-btn right-3"><ChevronRight className="w-5 h-5" /></button>
          <div className="absolute top-3 right-3 flex gap-2">
            <button onClick={() => setAuto((a) => !a)} aria-label="Toggle slideshow" className="icon-btn">{auto ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}</button>
            <button onClick={onClose} aria-label="Close" className="icon-btn"><X className="w-4 h-4" /></button>
          </div>
          <span className="absolute bottom-3 left-3 text-xs px-2.5 py-1 rounded-full bg-black/60 border border-white/10">{index + 1} / {photos.length}</span>
          {auto && <div key={'bar' + index} className="absolute bottom-0 left-0 h-0.5 ac-bg bar-run" />}
        </div>
        <div className="p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-xs ac-text"><Calendar className="w-3.5 h-3.5" /><span>{item.day}</span><span>•</span><span>{item.location}</span></div>
          <h3 className="text-xl font-semibold text-slate-100">{item.title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
          <p className="text-[11px] text-slate-600 pt-1">Use ← → keys or swipe to browse</p>
        </div>
      </div>
    </div>
  );
}