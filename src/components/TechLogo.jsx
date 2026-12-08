import React, { useState, useEffect } from 'react';
import { Network, Database, Smartphone, HardDrive, Workflow, LayoutDashboard, Monitor, Plug, Code2 } from 'lucide-react';


const siUrl = (slug) => `https://cdn.simpleicons.org/${slug}`;

function useFirstWorking(slugs) {
  const key = slugs.join('|');
  const [state, setState] = useState({ src: null, failed: false });

  useEffect(() => {
    let dead = false;
    const list = key.split('|');
    const tryAt = (i) => {
      if (dead) return;
      if (i >= list.length) { setState({ src: null, failed: true }); return; }
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => !dead && setState({ src: siUrl(list[i]), failed: false });
      img.onerror = () => tryAt(i + 1);
      img.src = siUrl(list[i]);
    };
    setState({ src: null, failed: false });
    tryAt(0);
    return () => { dead = true; };
  }, [key]);

  return state;
}

/* Paints a brand silhouette in whatever text color its parent has */
export function MaskLogo({ slugs, size = 24, Fallback = Code2 }) {
  const { src, failed } = useFirstWorking(slugs);
  const box = { width: size, height: size };

  if (failed) return <Fallback style={box} strokeWidth={1.6} className="shrink-0" aria-hidden="true" />;
  if (!src) return <span style={box} className="shrink-0" aria-hidden="true" />;

  const mask = `url("${src}") center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className="shrink-0"
      style={{ ...box, display: 'inline-block', backgroundColor: 'currentColor', WebkitMask: mask, mask }}
    />
  );
}

const L = (...slugs) => ({ slugs });
const I = (icon) => ({ icon });

/* label (as written in portfolioData.js)  →  logo(s) */
export const TECH = {
  // skills
  'HTML5': [L('html5')],
  'CSS3': [L('css3', 'css')],
  'Tailwind CSS': [L('tailwindcss')],
  'JavaScript (ES6+)': [L('javascript')],
  'React': [L('react')],
  'Responsive Design': [I(Monitor)],
  'PHP': [L('php')],
  'MySQL': [L('mysql')],
  'Kotlin (Android)': [L('kotlin')],
  'RESTful Architecture': [I(Network)],
  'CRUD Systems': [I(Database)],
  'Git & GitHub': [L('git'), L('github')],
  'VS Code': [L('visualstudiocode')],
  'Vite': [L('vite')],
  'Android Studio': [L('androidstudio')],
  'XAMPP / Apache': [L('xampp'), L('apache')],
  // project tags
  'HTML/CSS': [L('html5'), L('css3', 'css')],
  'JavaScript': [L('javascript')],
  'Kotlin': [L('kotlin')],
  'Android SDK': [L('android')],
  'Mobile UI': [I(Smartphone)],
  'Local Storage': [I(HardDrive)],
  'API Integration': [I(Plug)],
  'Algorithms': [I(Workflow)],
  'UI Architecture': [I(LayoutDashboard)]
};

function Glyph({ g, size }) {
  if (g.icon) {
    const Icon = g.icon;
    return <Icon style={{ width: size, height: size }} strokeWidth={1.6} className="shrink-0" aria-hidden="true" />;
  }
  return <MaskLogo slugs={g.slugs} size={size} />;
}

/* Just the logo(s), no box */
export function TechLogo({ name, size = 24 }) {
  const logos = TECH[name] || [I(Code2)];
  return (
    <span className="inline-flex items-center gap-1.5 text-slate-200" title={name} aria-label={name}>
      {logos.map((g, i) => <Glyph key={i} g={g} size={size} />)}
    </span>
  );
}

/* Logo in a tile; the name appears as a tooltip on hover / tap / keyboard focus */
export function TechTile({ name, size = 28 }) {
  const logos = TECH[name] || [I(Code2)];
  return (
    <span
      tabIndex={0}
      title={name}
      aria-label={name}
      style={{ padding: Math.round(size * 0.42) }}
      className="group relative inline-flex items-center justify-center gap-1.5 rounded-xl text-slate-200 bg-[#0E1118] border border-white/[0.08] transition-all duration-200 hover:-translate-y-1.5 hover:rotate-2 hover:border-[rgb(var(--ac)/0.6)] hover:shadow-lg focus:-translate-y-1.5 focus:border-[rgb(var(--ac)/0.6)] cursor-default outline-none"
    >
      {logos.map((g, i) => <Glyph key={i} g={g} size={size} />)}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap bg-[#0B0D12] text-slate-200 border border-white/10 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus:opacity-100 group-focus:translate-y-0 z-30"
      >
        {name}
      </span>
    </span>
  );
}

/* A row of small logo tiles, for project cards */
export function TechChips({ list, size = 20 }) {
  return (
    <div className="flex flex-wrap gap-2">
      {list.map((t) => <TechTile key={t} name={t} size={size} />)}
    </div>
  );
}