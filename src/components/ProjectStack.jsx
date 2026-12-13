import React from 'react';
import { ArrowRight } from 'lucide-react';

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function ProjectStack({ projects, onOpen }) {
  const n = projects.length;
  return (
    <div className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        {projects.map((p, i) => (
          <article
            key={p.id}
            className="sticky mb-12 last:mb-0 grid md:grid-cols-2 gap-5 rounded-2xl bg-[#13161F] border border-white/[0.08] p-4 sm:p-5 shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.6)]"
            style={{ top: `calc(5rem + ${i * 1.5}rem)`, marginInline: `${(n - 1 - i) * 1.1}rem` }}
          >
            <div className="order-2 md:order-1 flex flex-col items-start justify-between gap-6 p-2 sm:p-4">
              <span className="w-10 h-10 flex items-center justify-center rounded-full border border-white/15 text-xs text-slate-400">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="text-xs ac-text">{p.label}</p>
                <h3 className="mt-2 font-serif text-3xl leading-tight text-slate-50">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400 max-w-sm">{p.summary}</p>
              </div>
              <button
                onClick={() => onOpen(p)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/15 text-xs font-medium text-slate-100 hover:bg-[rgb(var(--ac))] hover:text-slate-950 hover:border-transparent transition-colors cursor-pointer"
              >
                View details<ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="relative order-1 md:order-2 h-52 md:h-[340px] rounded-xl overflow-hidden bg-[#0B0D12]">
              <img
                src={p.image}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover"
                style={{ filter: 'grayscale(1) contrast(1.2) brightness(0.75)' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{ backgroundImage: GRAIN, opacity: 0.45, mixBlendMode: 'overlay' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0B0D12]/80 to-transparent"
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}