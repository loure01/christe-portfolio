import React from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

export default function PrintableCV() {
  return (
    <div className="hidden print:block bg-white text-slate-900 font-sans max-w-[8.2in] mx-auto px-6 py-4 leading-snug">
      <header className="border-b-2 border-slate-900 pb-3 mb-4 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 uppercase">
            {PROFILE.name}
          </h1>
          <p className="text-sm font-medium text-slate-700 mt-0.5">
            {PROFILE.role} • {PROFILE.school}
          </p>
        </div>
        <div className="text-right text-xs text-slate-600 space-y-0.5">
          <p>{PROFILE.location}</p>
          <p>github.com/loure01</p>
          <p>Open to Internship &amp; Junior Developer Roles</p>
        </div>
      </header>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-1.5">
          Professional Summary
        </h2>
        <p className="text-xs text-slate-700 leading-relaxed">{PROFILE.bio}</p>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Education
        </h2>
        <div className="space-y-2.5">
          {PROFILE.education.map((edu, idx) => (
            <div key={idx}>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-xs font-bold text-slate-900">{edu.degree}</h3>
                <span className="text-[11px] font-medium text-slate-600 shrink-0">{edu.period}</span>
              </div>
              <p className="text-xs text-slate-700 font-medium">
                {edu.institution} — <span className="font-normal text-slate-600">{edu.location}</span>
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">{edu.highlights}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Technical Skills
        </h2>
        <div className="space-y-1 text-xs">
          {Object.entries(PROFILE.skills).map(([group, items]) => (
            <div key={group} className="flex flex-wrap gap-x-1.5">
              <span className="font-bold text-slate-900">{group}:</span>
              <span className="text-slate-700">{items.join(', ')}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2">
          Selected Software &amp; Academic Projects
        </h2>
        <div className="space-y-2.5">
          {PROJECTS.map((proj) => (
            <div key={proj.id}>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-xs font-bold text-slate-900">
                  {proj.title}{' '}
                  <span className="font-normal text-slate-600">({proj.label})</span>
                </h3>
                <span className="text-[11px] font-medium text-slate-600 shrink-0">
                  {proj.tech.join(' • ')}
                </span>
              </div>
              <ul className="list-disc list-inside text-[11px] text-slate-700 mt-0.5 space-y-0.5">
                {proj.details.slice(0, 2).map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-12 gap-4 pt-1">
        <section className="col-span-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-1.5">
            Industry Immersion
          </h2>
          <p className="text-xs font-bold text-slate-900">HCDC BSIT Cebu Educational Tour</p>
          <p className="text-[11px] text-slate-700 mt-0.5 leading-relaxed">
            Completed technical visits and industry briefings at Mata Technologies Inc. (VR &amp; 360° mapping), Mariosoft Solutions, Sansan Global Development, Cubeworks, and Rivan IT npmu.
          </p>
        </section>

        <section className="col-span-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-1.5">
            Personal Biodata
          </h2>
          <dl className="grid grid-cols-1 gap-y-0.5 text-[11px]">
            {PROFILE.biodata.map((item) => (
              <div key={item.label} className="flex gap-1.5">
                <dt className="font-bold text-slate-800 shrink-0">{item.label}:</dt>
                <dd className="text-slate-700">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}