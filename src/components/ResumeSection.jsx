import React, { useRef, useState, useEffect } from 'react';
import { GraduationCap, Code2, User, Printer, ArrowUpRight, MapPin, Award } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal, Magnetic, TiltCard } from './Effects';
import { TechTile } from './TechLogo';
import SocialLinks from './SocialLinks';
import Certificates from './Certificates';
import ContactForm from './ContactForm';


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
    <div ref={ref} className="relative">
      {/* hairline + scroll-filled line (aligned with the dot column) */}
      <span className="absolute top-3 bottom-3 w-px bg-white/10 left-[11.5px] sm:left-[calc(9rem+27.5px)]" />
      <span
        className="absolute top-3 w-px ac-bg left-[11.5px] sm:left-[calc(9rem+27.5px)]"
        style={{ height: `calc((100% - 1.5rem) * ${p})` }}
      />

      {list.map((edu, i) => {
        const on = p > i / list.length + 0.02;
        const [from, to] = edu.period.split(/\s*[–-]\s*/);
        const current = /present/i.test(edu.period);
        return (
          <div
            key={i}
            className="group grid grid-cols-[24px_1fr] sm:grid-cols-[9rem_24px_1fr] gap-x-4 pb-14 last:pb-0 transition-all duration-700"
            style={{ opacity: on ? 1 : 0.4, transform: on ? 'none' : 'translateY(10px)' }}
          >
            {/* years */}
            <div className="hidden sm:block text-right pt-0.5">
              <p className="text-2xl font-semibold tracking-tight text-slate-100">{from}</p>
              <p className="mt-0.5 text-xs font-mono uppercase tracking-wider text-slate-500">
                {current ? 'to present' : `to ${to}`}
              </p>
            </div>

            {/* dot */}
            <div className="flex justify-center pt-2">
              <span
                className={`block w-3 h-3 rounded-full transition-all duration-500 ${
                  on ? 'ac-bg ring-4 ring-[rgb(var(--ac)/0.2)]' : 'bg-[#070d18] border border-white/25'
                }`}
              />
            </div>

            {/* details */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="sm:hidden text-xs font-mono ac-text">{edu.period}</span>
                {edu.level && <span className="text-[11px] uppercase tracking-[0.18em] ac-text">{edu.level}</span>}
                {current && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full border border-[rgb(var(--ac)/0.4)] text-slate-300">Currently studying</span>
                )}
              </div>
              <h4 className="mt-2 text-xl md:text-2xl font-semibold tracking-tight text-slate-50 leading-snug">{edu.institution}</h4>
              {edu.program && <p className="mt-1 text-base text-slate-300">{edu.program}</p>}
              <p className="mt-2 text-sm text-slate-500 flex items-start gap-1.5 max-w-prose">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />{edu.location}
              </p>
              {edu.highlights && <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-prose">{edu.highlights}</p>}
            </div>
          </div>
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
              <span className="font-mono text-xs text-slate-500">{String(items.length).padStart(2, '0')}</span>
            </div>
            <div className="flex flex-wrap gap-4 pt-6">
              {items.map((s) => <TechTile key={s} name={s} size={38} />)}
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
            <Printer className="w-3.5 h-3.5 ac-text" /><span>Save / Print CV</span>
          </button>
        </div>
      </Reveal>

      <Chapter no="01" icon={GraduationCap} kicker="Academic Background" title="Educational Background." blurb="Everything about my academic journey.">
        <EducationTimeline />
      </Chapter>

      <Chapter no="02" icon={Code2} kicker="Technical Stack" title="What I build with." blurb="Here are the tools I have used to build my projects, and the ones I am currently learning.">
        <SkillGroups />
      </Chapter>

      <Chapter no="03" icon={User} kicker="Personal Biodata" title="The quick facts." blurb="Here's a quick overview of my personal information, including my contact details.">
        <BiodataList />
      </Chapter>

      <Chapter no="04" icon={Award} kicker="Certificate" title="Proof of the journey." blurb="Our certificate from the HCDC Cebu Educational Tour. ">
        <Certificates />
      </Chapter>

      {/* Closing call-to-action */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl card-surface p-8 sm:p-10 md:p-14 text-center lg:text-left">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full ac-glow blur-3xl opacity-40" />
          <div className="relative grid lg:grid-cols-2 gap-12 lg:gap-14 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest ac-text mb-4">Open to internship &amp; collaboration</p>
            <h3 className="text-3xl md:text-4xl xl:text-5xl font-semibold tracking-tight text-slate-50 leading-tight">
              Let’s build something{' '}
              <span className="font-serif italic font-normal ac-text">together.</span>
            </h3>
            <p className="mt-9 text-sm text-slate-400">Find me here</p>
            <SocialLinks size="lg" className="mt-4 justify-center lg:justify-start flex-wrap" />
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Magnetic
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111925] border border-white/10 text-sm font-medium cursor-pointer hover:border-[rgb(var(--ac)/0.4)]"
              >
                <Printer className="w-4 h-4 ac-text" /><span>Download CV</span>
              </Magnetic>
              <Magnetic
                href="#top"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111925] border border-white/10 text-sm font-medium hover:border-[rgb(var(--ac)/0.4)]"
              >
                <span>Back to top</span><ArrowUpRight className="w-4 h-4 ac-text -rotate-45" />
              </Magnetic>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0b1220]/70 border border-white/10 p-5 sm:p-7">
            <ContactForm />
          </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}