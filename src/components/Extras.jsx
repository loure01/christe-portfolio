import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { flushSync } from 'react-dom';
import { Sun, Moon, Home, FolderGit2, Camera, BookOpen, User } from 'lucide-react';

/* Darker accents so colored text stays readable on a white background */
export const LIGHT_THEMES = {
  Indigo: '79 70 229',
  Mint: '5 150 105',
  Rose: '225 29 72',
  Amber: '217 119 6'
};

/* ---------------------------------------------------------------- *
 * 1. LIGHT / DARK MODE
 *    - remembers the choice
 *    - circular "wipe" from the button (falls back to an instant swap)
 * ---------------------------------------------------------------- */
export function useThemeMode() {
  const [mode, setMode] = useState(() => {
    try { return localStorage.getItem('theme-mode') || 'dark'; } catch { return 'dark'; }
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = mode;
    try { localStorage.setItem('theme-mode', mode); } catch { /* ignore */ }
  }, [mode]);

  const toggle = useCallback((e) => {
    const next = mode === 'dark' ? 'light' : 'dark';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduce) { setMode(next); return; }

    const rect = e?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const t = document.startViewTransition(() => {
      document.documentElement.dataset.theme = next;
      flushSync(() => setMode(next));
    });
    t.ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
      )
    ).catch(() => {});
  }, [mode]);

  return [mode, toggle];
}

export function ThemeToggle({ mode, onToggle }) {
  const dark = mode === 'dark';
  return (
    <button
      onClick={onToggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-[rgb(var(--ac)/0.5)] transition-all cursor-pointer"
    >
      <span className="relative block w-4 h-4">
        <Sun className={`absolute inset-0 w-4 h-4 ac-text transition-all duration-500 ${dark ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'}`} />
        <Moon className={`absolute inset-0 w-4 h-4 ac-text transition-all duration-500 ${dark ? '-rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
      </span>
    </button>
  );
}

/* ---------------------------------------------------------------- *
 * 2. MOBILE BOTTOM DOCK
 *    - phones only, sliding highlight follows the section you're in
 *    - hides when you scroll down, returns when you scroll up
 * ---------------------------------------------------------------- */
const DOCK_ITEMS = [
  { id: 'top', label: 'Home', Icon: Home },
  { id: 'projects', label: 'Projects', Icon: FolderGit2 },
  { id: 'tour', label: 'Tour', Icon: Camera },
  { id: 'journal', label: 'Journal', Icon: BookOpen },
  { id: 'resume', label: 'CV', Icon: User }
];

export function MobileDock({ active }) {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - last.current;
      if (Math.abs(d) > 8) {
        setHidden(d > 0 && y > 200);
        last.current = y;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const idx = Math.max(0, DOCK_ITEMS.findIndex((i) => i.id === active));

  return (
    <nav
      aria-label="Primary"
      className="sm:hidden print:hidden fixed left-1/2 z-50 w-[min(92vw,380px)] rounded-2xl border border-white/10 bg-[#13161F]/90 backdrop-blur-xl shadow-2xl shadow-black/40 transition-transform duration-500"
      style={{
        bottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)',
        transform: `translateX(-50%) translateY(${hidden ? '170%' : '0'})`
      }}
    >
      <div className="relative flex p-1.5">
        <span
          className="absolute top-1.5 bottom-1.5 left-1.5 rounded-xl bg-[rgb(var(--ac)/0.16)] border border-[rgb(var(--ac)/0.4)] transition-transform duration-300"
          style={{
            width: `calc((100% - 0.75rem) / ${DOCK_ITEMS.length})`,
            transform: `translateX(${idx * 100}%)`,
            transitionTimingFunction: 'cubic-bezier(.3,1.3,.5,1)'
          }}
        />
        {DOCK_ITEMS.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => navigator.vibrate?.(8)}
            className={`relative z-10 flex-1 flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors ${
              active === id ? 'ac-text' : 'text-slate-400'
            }`}
          >
            <Icon className={`w-5 h-5 transition-transform duration-300 ${active === id ? '-translate-y-0.5 scale-110' : ''}`} />
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

/* ---------------------------------------------------------------- *
 * 3. INTRO ANIMATION
 *    portrait ring draws → name letters rise → % counter → curtain
 *    opens. Plays once per browser tab; click to skip.
 * ---------------------------------------------------------------- */
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

export function IntroLoader({ name, portrait, accent = '129 140 248' }) {
  const [phase, setPhase] = useState(() => {
    try {
      if (sessionStorage.getItem('intro-seen')) return 'done';
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    } catch { /* ignore */ }
    return 'run';
  });
  const [pct, setPct] = useState(0);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    if (phase !== 'run') return;
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const DURATION = 2000;
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / DURATION);
      setPct(Math.round(easeOut(p) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setPhase('exit');
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'exit') return;
    const t = setTimeout(() => {
      document.body.style.overflow = '';
      try { sessionStorage.setItem('intro-seen', '1'); } catch { /* ignore */ }
      setPhase('done');
    }, 950);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => () => { document.body.style.overflow = ''; }, []);

  if (phase === 'done') return null;

  const exit = phase === 'exit';
  const ac = `rgb(${accent})`;
  const C = 2 * Math.PI * 58;
  const panel = {
    position: 'absolute', left: 0, right: 0, height: '50.5%', background: '#0B0D12',
    transition: 'transform .9s cubic-bezier(.76,0,.24,1)'
  };
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');

  return (
    <div onClick={() => setPhase('exit')} className="fixed inset-0 z-[200] cursor-pointer print:hidden" role="status" aria-label="Loading portfolio">
      <div style={{ ...panel, top: 0, transform: exit ? 'translateY(-101%)' : 'none' }} />
      <div style={{ ...panel, bottom: 0, transform: exit ? 'translateY(101%)' : 'none' }} />

      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-7 px-6"
        style={{ opacity: exit ? 0 : 1, transform: exit ? 'scale(1.08)' : 'none', transition: 'opacity .45s ease, transform .6s ease' }}
      >
        <div className="relative w-36 h-36">
          <div className="absolute inset-0 rounded-full blur-2xl opacity-40" style={{ background: `radial-gradient(circle, ${ac}, transparent 70%)` }} />
          <svg viewBox="0 0 128 128" className="absolute inset-0 -rotate-90">
            <circle cx="64" cy="64" r="58" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="2" />
            <circle cx="64" cy="64" r="58" fill="none" stroke={ac} strokeWidth="2.5" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} />
          </svg>
          <div className="absolute inset-[10px] rounded-full overflow-hidden bg-[#13161F] flex items-center justify-center">
            {!imgErr ? (
              <img src={portrait} alt="" onError={() => setImgErr(true)} className="w-full h-full object-cover object-top" style={{ animation: 'introPop .8s cubic-bezier(.2,.9,.3,1.2) both' }} />
            ) : (
              <span className="text-3xl font-semibold" style={{ color: ac }}>{initials}</span>
            )}
          </div>
        </div>

        <div className="text-center" style={{ color: '#f1f5f9' }}>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight flex flex-wrap justify-center" style={{ perspective: 600 }}>
            {name.split('').map((ch, i) => (
              <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', animation: `introUp .65s cubic-bezier(.2,.8,.2,1) ${250 + i * 40}ms both` }}>
                {ch}
              </span>
            ))}
          </h1>
          <p className="mt-3 font-mono text-xs tracking-widest uppercase" style={{ color: ac, animation: 'introUp .6s ease 1.1s both' }}>
            BSIT Student • Holy Cross of Davao College
          </p>
        </div>

        <div className="w-56">
          <div className="h-px w-full" style={{ background: 'rgba(255,255,255,.1)' }}>
            <div className="h-full" style={{ width: `${pct}%`, background: ac, boxShadow: `0 0 10px ${ac}` }} />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[11px]" style={{ color: '#64748b' }}>
            <span>click to skip</span>
            <span style={{ color: '#cbd5e1' }}>{String(pct).padStart(3, '0')}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}