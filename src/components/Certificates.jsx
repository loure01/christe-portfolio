import React, { useState, useEffect } from 'react';
import { Award, Maximize2, X } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';
import { Reveal, TiltCard } from './Effects';

function CertificateCard({ cert, onZoom }) {
  const [err, setErr] = useState(false);
  return (
    <TiltCard max={3} className="p-4 sm:p-5">
      <button
        onClick={() => !err && onZoom(cert)}
        disabled={err}
        aria-label={`View ${cert.title} full size`}
        className={`group relative block w-full rounded-lg overflow-hidden border border-white/10 bg-[#0E1118] ${err ? 'cursor-default' : 'cursor-zoom-in'}`}
      >
        {!err ? (
          <>
            <img src={cert.src} alt={cert.title} onError={() => setErr(true)} className="w-full h-auto block" />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ac-bg text-slate-950 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <Maximize2 className="w-3.5 h-3.5" /> View full size
            </span>
          </>
        ) : (
          <div className="aspect-[4/3] flex flex-col items-center justify-center gap-3 text-center px-6 border-2 border-dashed border-white/10 rounded-lg">
            <Award className="w-10 h-10 ac-text" strokeWidth={1.4} />
            <p className="text-[11px] font-mono text-slate-600">{cert.src}</p>
          </div>
        )}
      </button>
      <div className="mt-4 flex items-center gap-3">
        <span className="p-2 rounded-lg bg-white/[0.05]"><Award className="w-4 h-4 ac-text" /></span>
        <div>
          <p className="text-sm font-semibold text-slate-100">{cert.title}</p>
          <p className="text-xs text-slate-500">{cert.issuer}</p>
        </div>
      </div>
    </TiltCard>
  );
}

export default function Certificates() {
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    if (!zoom) return;
    const k = (e) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [zoom]);

  return (
    <>
      <div className="space-y-6">
        {CERTIFICATES.map((c, i) => (
          <Reveal key={c.id} delay={i * 80}><CertificateCard cert={c} onZoom={setZoom} /></Reveal>
        ))}
      </div>

      {zoom && (
        <div onClick={() => setZoom(null)} className="fixed inset-0 z-[95] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 print:hidden">
          <div onClick={(e) => e.stopPropagation()} className="pop relative max-w-5xl w-full">
            <img src={zoom.src} alt={zoom.title} className="w-full max-h-[85vh] object-contain rounded-xl" />
            <button onClick={() => setZoom(null)} aria-label="Close" className="icon-btn absolute top-3 right-3"><X className="w-4 h-4" /></button>
          </div>
        </div>
      )}
    </>
  );
}