import React, { useRef, useState, useEffect } from 'react';
import { GraduationCap, Code2, User, Printer, ArrowUpRight, MapPin, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal, Magnetic, TiltCard } from './Effects';

/* How far the viewer has scrolled through an element (0 → 1) */
function useScrollFill(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.65;
      setP(Math.max(0, Math.min(1, (start - r.top) / r.height)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ref]);
  return p;
}

/* One full-width "chapter": big sticky title on the left, content on the right */
function Chapter({ no, icon: Icon, kicker, title, blurb, children }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 py-20 md:py-28 border-t border-white/[0.06]">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <Reveal>
            <span className="block font-mono text-7xl md:text-8xl font-bold ac-text opacity-25 leading-none select-none">{no}</span>
            <p className="mt-5 text-xs uppercase tracking-widest ac-text flex items-center gap-1.5">
              <Icon className="w-3.5 h-3.5" />
              {kicker}
            </p>
            <h3 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-slate-50">{title}</h3>
            <p className="mt-4 text-sm md:text-base text-slate-400 leading-relaxed max-w-sm">{blurb}</p>
          </Reveal>
        </div>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </div>
  );
}

function EducationTimeline() {
  const ref = useRef(null);
  const p = useScrollFill(ref);
  const list = PROFILE.education;

  return (
    <div ref={ref} className="relative pl-10 md:pl-14">
      <span className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-px bg-white/10" />
      <span
        className="absolute left-[11px] md:left-[15px] top-2 w-px ac-bg"
        style={{ height: `calc((100% - 1rem) * ${p})`, boxShadow: '0 0 12px rgb(var(--ac))' }}
      />
      {list.map((edu, i) => {
        const on = p > i / list.length + 0.02;
        const current = /present/i.test(edu.period);
        return (
          <Reveal key={i} delay={i * 80}>
            <div className="relative pb-14 last:pb-0">
              <span
                className={`absolute -left-10 md:-left-14 top-2 w-6 h-6 md:w-8 md:h-8 rounded-full border-2 transition-all duration-500 ${
                  on ? 'ac-bg border-transparent scale-110' : 'bg-[#0B0D12] border-white/20'
                } ${current && on ? 'animate-pulse' : ''}`}
              />
              <TiltCard max={3} className="p-7 md:p-10">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-medium bg-white/[0.06] ac-text">{edu.period}</span>
                <h4 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight text-slate-50 leading-snug">{edu.degree}</h4>
                <p className="mt-2 text-lg text-slate-300">{edu.institution}</p>
                <p className="mt-1 text-sm text-slate-500 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{edu.location}</p>
                <p className="mt-5 text-base text-slate-400 leading-relaxed">{edu.highlights}</p>
              </TiltCard>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

function SkillGroups() {
  return (
    <div className="space-y-6">
      {Object.entries(PROFILE.skills).map(([group, items], gi) => (
        <Reveal key={group} delay={gi * 80}>
          <TiltCard max={3} className="p-7 md:p-10">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h4 className="text-xl md:text-2xl font-semibold tracking-tight text-slate-50">{group}</h4>
              <span className="font-mono text-xs text-slate-500">{String(items.length).padStart(2, '0')} items</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {items.map((s) => (
                <span
                  key={s}
                  className="px-4 py-2.5 rounded-xl text-sm md:text-base font-mono bg-[#0E1118] text-slate-200 border border-white/[0.08] transition-all duration-200 hover:-translate-y-1 hover:-rotate-1 hover:border-[rgb(var(--ac)/0.6)] hover:text-[rgb(var(--ac))] cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}

function BiodataList() {
  return (
    <dl>
      {PROFILE.biodata.map((item, i) => (
        <Reveal key={item.label} delay={i * 50}>
          <div className="group flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8 py-6 md:py-7 border-b border-white/[0.08] transition-all duration-300 hover:pl-3">
            <dt className="sm:w-40 shrink-0 text-xs uppercase tracking-widest text-slate-500 group-hover:text-[rgb(var(--ac))] transition-colors">
              {item.label}
            </dt>
            <dd className="text-xl md:text-2xl font-medium tracking-tight text-slate-100 leading-snug">
              {item.label === 'GitHub' ? (
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-[rgb(var(--ac))] transition-colors inline-flex items-center gap-2">
                  {item.value}<ArrowUpRight className="w-5 h-5" />
                </a>
              ) : (
                item.value
              )}
            </dd>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}

export default function ResumeSection() {
  return (
    <section id="resume" className="pt-16 md:pt-20 pb-10">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-widest ac-text mb-2 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />Curriculum Vitae
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-50">Education, Skills &amp; Biodata</h2>
          </div>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-medium transition-all hover:border-[rgb(var(--ac)/0.4)] self-start sm:self-auto cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 ac-text" /><span>Save / Print Clean CV</span>
          </button>
        </div>
      </Reveal>

      <Chapter no="01" icon={GraduationCap} kicker="Academic Background" title="Where I’m learning." blurb="The timeline fills in as you scroll. Each stop is a step in how I got into building software.">
        <EducationTimeline />
      </Chapter>

      <Chapter no="02" icon={Code2} kicker="Technical Stack" title="What I build with." blurb="Frontend, backend, mobile, and the everyday tools that keep it all moving. Hover the tags.">
        <SkillGroups />
      </Chapter>

      <Chapter no="03" icon={User} kicker="Personal Biodata" title="The quick facts." blurb="Everything on one page, with no tiny boxes to squint at.">
        <BiodataList />
      </Chapter>

      {/* Closing call-to-action */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl card-surface p-10 md:p-16 text-center">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full ac-glow blur-3xl opacity-40" />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-widest ac-text mb-4">Open to internship &amp; collaboration</p>
            <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-50 leading-tight">
              Let’s build something{' '}
              <span className="font-serif italic font-normal ac-text">together.</span>
            </h3>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Magnetic
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl ac-bg text-slate-950 font-medium text-sm"
                style={{ boxShadow: '0 10px 30px -10px rgb(var(--ac) / .6)' }}
              >
                <span>See my code on GitHub</span>
                <ExternalLink className="w-4 h-4" />
              </Magnetic>
              <Magnetic
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#13161F] border border-white/10 text-sm font-medium cursor-pointer hover:border-[rgb(var(--ac)/0.4)]"
              >
                <Printer className="w-4 h-4 ac-text" /><span>Download CV</span>
              </Magnetic>
              <Magnetic
                href="#top"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#13161F] border border-white/10 text-sm font-medium hover:border-[rgb(var(--ac)/0.4)]"
              >
                <span>Back to top</span><ArrowUpRight className="w-4 h-4 ac-text -rotate-45" />
              </Magnetic>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}