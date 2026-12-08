import React, { useState } from 'react';
import { Network, Database, Smartphone, HardDrive, Workflow, LayoutDashboard, Monitor, Plug, Code2 } from 'lucide-react';

/* Real brand logos load from the Devicon + Simple Icons CDNs.
   If one ever fails to load, it falls back to a neutral icon (never breaks). */
const DEV = (n) => ({ src: `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${n}/${n}-original.svg` });
const SI = (n, hex) => ({ src: `https://cdn.simpleicons.org/${n}/${hex}` });
const ICON = (icon) => ({ icon });

const HTML = DEV('html5');
const CSS = DEV('css3');
const JS = DEV('javascript');
const KOTLIN = DEV('kotlin');

/* label (as written in portfolioData.js)  →  logo(s) */
export const TECH = {
  // skills
  'HTML5': [HTML],
  'CSS3': [CSS],
  'Tailwind CSS': [DEV('tailwindcss')],
  'JavaScript (ES6+)': [JS],
  'React': [DEV('react')],
  'Responsive Design': [ICON(Monitor)],
  'PHP': [DEV('php')],
  'MySQL': [DEV('mysql')],
  'Kotlin (Android)': [KOTLIN],
  'RESTful Architecture': [ICON(Network)],
  'CRUD Systems': [ICON(Database)],
  'Git & GitHub': [DEV('git'), { ...DEV('github'), mono: true }],
  'VS Code': [DEV('vscode')],
  'Vite': [DEV('vitejs')],
  'Android Studio': [DEV('androidstudio')],
  'XAMPP / Apache': [SI('xampp', 'FB7A24'), DEV('apache')],
  // project tags
  'HTML/CSS': [HTML, CSS],
  'JavaScript': [JS],
  'Kotlin': [KOTLIN],
  'Android SDK': [DEV('android')],
  'Mobile UI': [ICON(Smartphone)],
  'Local Storage': [ICON(HardDrive)],
  'API Integration': [ICON(Plug)],
  'Algorithms': [ICON(Workflow)],
  'UI Architecture': [ICON(LayoutDashboard)]
};

function Glyph({ g, size }) {
  const [err, setErr] = useState(false);
  const box = { width: size, height: size };
  if (g.icon || err) {
    const I = g.icon || Code2;
    return <I style={box} className="ac-text shrink-0" strokeWidth={1.6} aria-hidden="true" />;
  }
  return (
    <img
      src={g.src}
      alt=""
      draggable={false}
      loading="lazy"
      onError={() => setErr(true)}
      style={{ ...box, objectFit: 'contain' }}
      className={`shrink-0 ${g.mono ? 'logo-mono' : ''}`}
    />
  );
}

/* Just the logo(s), no box */
export function TechLogo({ name, size = 24 }) {
  const logos = TECH[name] || [ICON(Code2)];
  return (
    <span className="inline-flex items-center gap-1.5" title={name} aria-label={name}>
      {logos.map((g, i) => <Glyph key={i} g={g} size={size} />)}
    </span>
  );
}

/* Logo in a tile; the name appears as a tooltip on hover / tap / keyboard focus */
export function TechTile({ name, size = 28 }) {
  const logos = TECH[name] || [ICON(Code2)];
  return (
    <span
      tabIndex={0}
      title={name}
      aria-label={name}
      style={{ padding: Math.round(size * 0.42) }}
      className="group relative inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0E1118] border border-white/[0.08] transition-all duration-200 hover:-translate-y-1.5 hover:rotate-2 hover:border-[rgb(var(--ac)/0.6)] hover:shadow-lg focus:-translate-y-1.5 focus:border-[rgb(var(--ac)/0.6)] cursor-default outline-none"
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
