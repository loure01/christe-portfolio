import React, { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';

export default function CommandPalette({ open, onClose, items }) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);
  const list = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQ('');
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setIdx(0), [q]);
  if (!open) return null;

  const run = (it) => { it.run(); onClose(); };
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, list.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && list[idx]) run(list[idx]);
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4 print:hidden">
      <div onClick={(e) => e.stopPropagation()} className="pop w-full max-w-md rounded-2xl card-surface shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 border-b border-white/[0.07]">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={key}
            placeholder="Jump to a project, section, or action…"
            className="flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-slate-500"
          />
          <kbd className="kbd">Esc</kbd>
        </div>
        <ul className="max-h-72 overflow-auto p-2">
          {list.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-slate-500">Nothing matches “{q}”. Try “projects” or “print”.</li>
          )}
          {list.map((it, n) => (
            <li key={it.label}>
              <button
                onMouseEnter={() => setIdx(n)}
                onClick={() => run(it)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm text-left ${
                  n === idx ? 'bg-white/[0.07] text-slate-50' : 'text-slate-400'
                }`}
              >
                <span>{it.label}</span>
                <span className="text-[11px] text-slate-500">{it.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}