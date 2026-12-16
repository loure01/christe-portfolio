import React, { useState } from 'react';
import { BookOpen, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { JOURNAL, TOUR_PHOTOS } from '../data/portfolioData';
import { Reveal } from './Effects';

const byId = Object.fromEntries(TOUR_PHOTOS.map((p) => [p.id, p]));


function Stop({ stop, first }) {
  
  const photos = stop.notes
    ? stop.notes.map((src, n) => ({ id: src, src, title: `${stop.name} notes, page ${n + 1}` }))
    : stop.photos.map((id) => byId[id]).filter(Boolean);
  const [i, setI] = useState(0);
  const [err, setErr] = useState({});
  const main = photos[i];
  if (!main) return null;

  return (
    <Reveal>
      <div className={`grid md:grid-cols-2 gap-6 md:gap-10 items-center py-10 ${first ? 'pt-0' : 'border-t border-white/[0.06]'}`}>
        <div>
          <div className={`relative rounded-2xl overflow-hidden card-surface ${stop.notes ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
            {!err[main.id] ? (
              <a href={main.src} target="_blank" rel="noreferrer" title="Open full size">
              <img
                key={main.id}
                src={main.src}
                alt={main.title}
                loading="lazy"
                onError={() => setErr((e) => ({ ...e, [main.id]: true }))}
                className={`fade-img w-full h-full ${stop.notes ? 'object-contain bg-white' : 'object-cover'}`}
              />
              </a>
            ) : (
              <div className="w-full h-full bg-[#0d1626]" />
            )}
          </div>
          {photos.length > 1 && (
            <div className="mt-3 flex gap-2">
              {photos.map((p, n) => (
                <button
                  key={p.id}
                  onClick={() => setI(n)}
                  aria-label={`Show photo ${n + 1} of ${photos.length}`}
                  className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    n === i ? 'border-[rgb(var(--ac))] opacity-100' : 'border-transparent opacity-50 hover:opacity-90'
                  }`}
                >
                  {!err[p.id] && <img src={p.src} alt="" loading="lazy" className="w-full h-full object-cover" />}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-widest ac-text flex items-center gap-1.5">
            <MapPin className="w-3 h-3 shrink-0" />{stop.place}
          </p>
          <h4 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 leading-snug">{stop.name}</h4>
          <div className="mt-4 space-y-3">
            {stop.story.map((line, n) => (
              <p key={n} className="font-serif text-lg leading-relaxed text-slate-300">{line}</p>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function JournalSection({ open, onToggle }) {
  const hide = () => {
    onToggle();
    requestAnimationFrame(() => document.getElementById('journal')?.scrollIntoView());
  };

  return (
    <section id="journal" className="py-16 md:py-20 border-b border-white/[0.06]">
      <Reveal>
        <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 ${open ? 'mb-14' : ''}`}>
          <div>
          <p className="text-xs uppercase tracking-widest ac-text mb-2 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />Tour Journal
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50">Our Cebu journal</h2>
          <p className="text-sm text-slate-400 mt-2 max-w-xl">My notes from each day of the HCDC Cebu Educational Tour.</p>
          </div>
          <button
            onClick={onToggle}
            aria-expanded={open}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111925] border border-white/10 text-xs font-medium text-slate-100 hover:border-[rgb(var(--ac)/0.4)] self-start sm:self-auto shrink-0 cursor-pointer"
          >
            {open ? <ChevronUp className="w-4 h-4 ac-text" /> : <ChevronDown className="w-4 h-4 ac-text" />}
            {open ? 'Hide journal' : 'Open journal'}
          </button>
        </div>
      </Reveal>

      {open && (
      <>

      <div className="space-y-16 md:space-y-24">
        {JOURNAL.map((day, di) => (
          <div key={day.day} className="grid lg:grid-cols-12 gap-6 lg:gap-12">
            {/* day label stays in view while its stops scroll past */}
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono text-5xl md:text-6xl font-bold ac-text opacity-30 leading-none">{String(di + 1).padStart(2, '0')}</p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] ac-text">{day.day}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-100 leading-snug">{day.headline}</h3>
              </div>
            </div>
            <div className="lg:col-span-9">
              {day.stops.map((stop, n) => <Stop key={stop.name} stop={stop} first={n === 0} />)}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <button onClick={hide} className="pill">Hide journal</button>
      </div>
      </>
      )}
    </section>
  );
}