import React, { useState } from 'react';
import { Users, Camera, Mail } from 'lucide-react';

/*Edit contact links here */
export const CONTACTS = [
  { id: 'github', label: 'GitHub', handle: '@loure01', href: 'https://github.com/loure01', brand: '148 163 184' },
  { id: 'facebook', label: 'Facebook', handle: 'Christe Mae on Facebook', href: 'https://www.facebook.com/christiemae24', brand: '24 119 242', src: 'https://cdn.simpleicons.org/facebook/1877F2', Fallback: Users },
  { id: 'instagram', label: 'Instagram', handle: '@xhriste', href: 'https://www.instagram.com/xhriste/', brand: '228 64 95', src: 'https://cdn.simpleicons.org/instagram/E4405F', Fallback: Camera },
  { id: 'email', label: 'Email', handle: 'christemae.castillon@hcdc.edu.ph', href: 'mailto:christemae.castillon@hcdc.edu.ph', brand: '234 67 53', src: 'https://cdn.simpleicons.org/gmail/EA4335', Fallback: Mail }
];

function GithubMark({ size }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className="text-slate-100" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function ContactLogo({ c, size }) {
  const [err, setErr] = useState(false);
  if (c.id === 'github') return <GithubMark size={size} />;
  if (err) {
    const F = c.Fallback;
    return <F style={{ width: size, height: size }} className="ac-text" strokeWidth={1.6} aria-hidden="true" />;
  }
  return <img src={c.src} alt="" draggable={false} width={size} height={size} onError={() => setErr(true)} style={{ width: size, height: size }} />;
}

/* size="sm" for header/footer, size="lg" for the big contact banner */
export default function SocialLinks({ size = 'sm', className = '', tip = 'top' }) {
  const lg = size === 'lg';
  const box = lg ? 68 : 38;
  const icon = lg ? 32 : 18;

  return (
    <ul className={`flex items-center ${lg ? 'gap-4 sm:gap-5' : 'gap-2'} ${className}`}>
      {CONTACTS.map((c) => (
        <li key={c.id}>
          <a
            href={c.href}
            target={c.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={`${c.label}: ${c.handle}`}
            style={{ width: box, height: box, '--brand': c.brand }}
            className={`group relative flex items-center justify-center border border-white/10 bg-white/[0.04] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgb(var(--brand)/0.7)] hover:bg-[rgb(var(--brand)/0.1)] hover:shadow-[0_12px_30px_-10px_rgb(var(--brand)/0.8)] ${lg ? 'rounded-2xl' : 'rounded-xl'}`}
          >
            <span className="transition-transform duration-300 group-hover:scale-110">
              <ContactLogo c={c} size={icon} />
            </span>
            <span
              role="tooltip"
              className={`pointer-events-none absolute ${tip === 'bottom' ? 'top-full mt-2 -translate-y-1' : '-top-10 translate-y-1'} left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap bg-[#0B0D12] text-slate-200 border border-white/10 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 z-30`}
            >
              {c.handle}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}