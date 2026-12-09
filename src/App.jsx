import React, { useState, useEffect, useMemo } from 'react';
import {
  ExternalLink, MapPin, FolderGit2, Camera, X,
  ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, Palette
} from 'lucide-react';
import { PROFILE, PROJECTS, TOUR_TAKEAWAYS, TOUR_PHOTOS, THEMES } from './data/portfolioData';
import PrintableCV from './components/PrintableCV';
import ResumeSection from './components/ResumeSection';
import JournalSection from './components/JournalSection';
import SocialLinks from './components/SocialLinks';
import { TechChips } from './components/TechLogo';
import { IntroLoader, MobileDock, ThemeToggle, useThemeMode, LIGHT_THEMES } from './components/Extras';
import TiltPortrait from './components/TiltPortrait';
import TechSphere3D from './components/TechSphere3D';
import { ScatteredTourDeck, Lightbox } from './components/ScatteredTourDeck';
import {
  Reveal, NavAvatar, Magnetic, TiltCard, ParticleField, CursorFollower
} from './components/Effects';

function GithubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

/* One shared style so every project title uses exactly the same font */
const TITLE_STYLE = {
  fontFamily: "'Space Grotesk', system-ui, -apple-system, sans-serif",
  fontWeight: 600,
  letterSpacing: '-0.01em',
  textTransform: 'none',
  fontVariantNumeric: 'normal'
};

export default function App() {
  const [selectedDay, setSelectedDay] = useState('All');
  const [takeaway, setTakeaway] = useState('all');
  const [projFilter, setProjFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [photoIdx, setPhotoIdx] = useState(null);
  const [theme, setTheme] = useState('Indigo');
  const [mode, toggleMode] = useThemeMode();
  const accent = (mode === 'light' ? LIGHT_THEMES : THEMES)[theme];
  const [progress, setProgress] = useState(0);
  const [section, setSection] = useState('top');
  const [mouse, setMouse] = useState({ x: -500, y: -500 });


  const days = ['All', 'Day 1', 'Day 2', 'Day 3', 'Free Time'];
  const activeTakeaway = TOUR_TAKEAWAYS.find((t) => t.id === takeaway) || TOUR_TAKEAWAYS[0];
  const filteredPhotos = useMemo(() => {
    return TOUR_PHOTOS.filter((p) => {
      const dayMatch = selectedDay === 'All' || p.day === selectedDay;
      const companyMatch = !activeTakeaway.company || p.company === activeTakeaway.company;
      return dayMatch && companyMatch;
    });
  }, [selectedDay, activeTakeaway]);

  const cats = ['All', ...new Set(PROJECTS.map((p) => p.category))];
  const projects = projFilter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === projFilter);

  useEffect(() => {
    const mv = (e) => setMouse({ x: e.clientX, y: e.clientY });
    const sc = () => {
      const h = document.documentElement;
      setProgress((h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100);
    };
    const kd = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('mousemove', mv, { passive: true });
    window.addEventListener('scroll', sc, { passive: true });
    window.addEventListener('keydown', kd);
    return () => { window.removeEventListener('mousemove', mv); window.removeEventListener('scroll', sc); window.removeEventListener('keydown', kd); };
  }, []);

  useEffect(() => {
    const ids = ['top', 'projects', 'tour', 'journal', 'resume'];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setSection(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    ids.forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);

  const nextTheme = () => { const k = Object.keys(THEMES); setTheme(k[(k.indexOf(theme) + 1) % k.length]); };

  const navItems = [['projects', 'Projects'], ['tour', 'Cebu Tour'], ['journal', 'Journal'], ['resume', 'CV & Biodata']];

  return (
    <div style={{ '--ac': accent }} className="min-h-screen bg-[#0B0D12] text-slate-200 selection:bg-[rgb(var(--ac)/0.3)] relative overflow-x-clip print:bg-white print:text-slate-900 print:overflow-visible">
      <IntroLoader name={PROFILE.name} portrait={PROFILE.portrait} accent={THEMES[theme]} />
      <PrintableCV />

      <div className="print:hidden">
        <CursorFollower />
        <ParticleField rgb={accent} />

        <div className="fixed top-0 left-0 right-0 h-[3px] z-[60]">
          <div className="h-full ac-bg" style={{ width: `${progress}%`, boxShadow: '0 0 12px rgb(var(--ac))' }} />
        </div>

        <div className="pointer-events-none fixed inset-0 z-0"
          style={{ background: `radial-gradient(650px circle at ${mouse.x}px ${mouse.y}px, rgb(var(--ac) / 0.07), transparent 60%)` }} />

        <header className="sticky top-0 z-40 bg-[#0B0D12]/80 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
            <a href="#top" className="text-sm font-semibold tracking-tight text-slate-100 flex items-center gap-2">
              <NavAvatar src={PROFILE.portrait} name={PROFILE.name} />
              Christe Mae Castillon
            </a>

            <nav className="hidden sm:flex items-center gap-1 text-xs font-medium relative">
              {navItems.map(([id, label]) => (
                <a key={id} href={`#${id}`} className={`px-3 py-1.5 rounded-full transition-all ${section === id ? 'bg-white/[0.08] text-slate-50' : 'text-slate-400 hover:text-slate-100'}`}>
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {/* phones: contacts are hidden, so the display controls live here */}
              <div className="flex sm:hidden items-center gap-2">
                <ThemeToggle mode={mode} onToggle={toggleMode} />
                <button onClick={nextTheme} aria-label={`Accent: ${theme}. Click to change`} title={`Accent: ${theme}`} className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-[rgb(var(--ac)/0.5)] transition-all cursor-pointer">
                  <Palette className="w-4 h-4 ac-text" />
                </button>
              </div>
              <SocialLinks size="sm" tip="bottom" className="hidden md:flex" />
            </div>
          </div>
        </header>

        <main id="top" className="relative z-10 max-w-5xl mx-auto px-6">
          <section className="py-16 md:py-24 border-b border-white/[0.06]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-14 items-center">
              <div className="md:col-span-7 space-y-6">
                <div>
                  <p className="flex items-center gap-3 font-mono text-xs sm:text-sm uppercase tracking-[0.2em] ac-text">
                    <span className="h-px w-8 ac-bg opacity-70" />
                    BSIT Student
                  </p>
                  <h1 className="mt-5 text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.02] text-slate-50">
                    Christe Mae
                    <br />
                    <span className="bg-gradient-to-r from-slate-50 from-30% to-[rgb(var(--ac))] bg-clip-text text-transparent">
                      Castillon
                    </span>
                  </h1>
                  <p className="mt-5 flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin className="w-3.5 h-3.5" />
                    Davao City, Philippines
                  </p>
                </div>
                <p className="text-base text-slate-400 leading-relaxed max-w-xl">{PROFILE.bio}</p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Magnetic href="#projects" className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl ac-bg text-slate-950 font-medium text-sm shadow-lg" style={{ boxShadow: '0 10px 30px -10px rgb(var(--ac) / .6)' }}>
                    <span>View Projects</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Magnetic>
                  <Magnetic href="#tour" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#13161F] border border-white/10 text-sm font-medium hover:border-[rgb(var(--ac)/0.4)]">
                    <Camera className="w-4 h-4 ac-text" /><span>Cebu Tour</span>
                  </Magnetic>
                </div>
              </div>
              <div className="md:col-span-5">
                <TiltPortrait src={PROFILE.portrait} name={PROFILE.name} />
              </div>
            </div>

            {/* Interactive 3D Draggable Tech Sphere */}
            <TechSphere3D skills={PROFILE.skills} />
          </section>

          <section id="projects" className="py-16 md:py-20 border-b border-white/[0.06]">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-widest ac-text mb-2 flex items-center gap-1.5"><FolderGit2 className="w-3.5 h-3.5" />Projects</p>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-slate-100">Software &amp; Academic Projects</h2>
                </div>
                
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {cats.map((c) => (
                  <button key={c} onClick={() => setProjFilter(c)} className={`pill ${projFilter === c ? 'on' : ''}`}>
                    {c}{c !== 'All' && <span className="ml-1.5 opacity-60">{PROJECTS.filter((p) => p.category === c).length}</span>}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {projects.map((project, i) => (
                <Reveal key={project.id} delay={i * 70}>
                  <TiltCard onClick={() => setActiveProject(project)} className="p-6 cursor-pointer group h-full">
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <span className="text-xs font-medium ac-text">{project.label}</span>
                          <span className="p-1.5 rounded-lg bg-white/[0.04] text-slate-400 group-hover:ac-bg group-hover:text-slate-950 transition-all group-hover:rotate-45">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                        <h3 style={TITLE_STYLE} className="text-lg text-slate-50 mb-2">{project.title}</h3>
                        <p className="text-sm text-slate-400 leading-relaxed mb-5">{project.summary}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.05]">
                        <TechChips list={project.tech} />
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="tour" className="py-16 md:py-20 border-b border-white/[0.06]">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                  <p className="text-xs uppercase tracking-widest ac-text mb-2 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />Industry Immersion</p>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-slate-100">HCDC Cebu Educational Tour</h2>
                  <p className="text-sm text-slate-400 mt-1">Hover any card to reveal the full photograph, or click to inspect in fullscreen.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {days.map((d) => (
                    <button key={d} onClick={() => { setSelectedDay(d); setTakeaway('all'); }} className={`pill ${selectedDay === d && takeaway === 'all' ? 'on' : ''}`}>
                      {d}<span className="ml-1.5 opacity-60">{d === 'All' ? TOUR_PHOTOS.length : TOUR_PHOTOS.filter((p) => p.day === d).length}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6 p-4 rounded-2xl card-surface space-y-3">
                <div className="flex flex-wrap gap-2">
                  {TOUR_TAKEAWAYS.map((t) => (
                    <button key={t.id} onClick={() => { setTakeaway(t.id); if (t.id !== 'all') setSelectedDay('All'); }} className={`pill ${takeaway === t.id ? 'on' : ''}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-400">
                  <span className="font-semibold ac-text">Field Note:</span> {activeTakeaway.summary}
                </p>
              </div>
            </Reveal>

            <ScatteredTourDeck key={selectedDay + takeaway} photos={filteredPhotos} onOpen={setPhotoIdx} />
          </section>

          <JournalSection />

          <ResumeSection />
        </main>

        <footer className="relative z-10 border-t border-white/[0.06] pt-8 pb-28 sm:pb-8 mt-8 text-xs text-slate-500">
          <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} Christe Mae Castillon • BSIT, Holy Cross of Davao College</p>
            <SocialLinks size="sm" />
          </div>
        </footer>

        {/* Display controls: floating, separate from contacts (hidden on phones; they're in the header there) */}
        <div className="hidden sm:flex fixed bottom-6 right-6 z-50 items-center gap-1.5 p-1.5 rounded-2xl bg-[#13161F]/90 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/30">
          <ThemeToggle mode={mode} onToggle={toggleMode} />
          <span className="w-px h-5 bg-white/10" />
          <button onClick={nextTheme} aria-label={`Accent: ${theme}. Click to change`} title={`Accent color: ${theme}`} className="flex items-center gap-2 pl-2 pr-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-[rgb(var(--ac)/0.5)] transition-all cursor-pointer">
            <Palette className="w-4 h-4 ac-text" />
            <span className="w-2.5 h-2.5 rounded-full ac-bg" />
          </button>
        </div>

        <MobileDock active={section} />

        {activeProject && (
          <div onClick={() => setActiveProject(null)} className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
            <div onClick={(e) => e.stopPropagation()} className="pop w-full max-w-lg rounded-2xl card-surface p-6 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-auto">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium ac-text mb-1">{activeProject.label}</p>
                  <h3 style={TITLE_STYLE} className="text-xl text-slate-50">{activeProject.title}</h3>
                </div>
                <button onClick={() => setActiveProject(null)} aria-label="Close" className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 text-slate-400 hover:text-slate-100 cursor-pointer"><X className="w-4 h-4" /></button>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{activeProject.summary}</p>
              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">Key Implementation Highlights</p>
                <ul className="space-y-2">
                  {activeProject.details.map((p, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 reveal in" style={{ animation: `pop .3s ${i * 90}ms both` }}>
                      <CheckCircle2 className="w-4 h-4 ac-text shrink-0 mt-0.5" /><span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <TechChips list={activeProject.tech} size={26} />
              <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-3">
                <div className="flex gap-2">
                  {[-1, 1].map((d) => (
                    <button key={d} aria-label={d < 0 ? 'Previous project' : 'Next project'}
                      onClick={() => { const i = PROJECTS.findIndex((p) => p.id === activeProject.id); setActiveProject(PROJECTS[(i + d + PROJECTS.length) % PROJECTS.length]); }}
                      className="icon-btn">{d < 0 ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}</button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {activeProject.demo && (
                    <a href={activeProject.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-100">
                      <ExternalLink className="w-3.5 h-3.5 ac-text" /><span>Live Demo</span>
                    </a>
                  )}
                  <a href={activeProject.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium ac-bg text-slate-950">
                    <GithubIcon className="w-3.5 h-3.5" /><span>View on GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {photoIdx !== null && filteredPhotos[photoIdx] && (
          <Lightbox photos={filteredPhotos} index={photoIdx} setIndex={setPhotoIdx} onClose={() => setPhotoIdx(null)} />
        )}
      </div>
    </div>
  );
}