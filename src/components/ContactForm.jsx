import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

/* Messages are delivered straight to your inbox, no setup needed.*/
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
const MY_EMAIL = 'christemae.castillon@hcdc.edu.ph';

const field =
  'w-full rounded-xl bg-[#0d1626] border border-white/10 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-[rgb(var(--ac))]';

export default function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [note, setNote] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (d.botcheck) return;

    setStatus('sending');
    setNote('');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);
    try {
      const web3 = !!ACCESS_KEY;
      const res = await fetch(web3 ? 'https://api.web3forms.com/submit' : `https://formsubmit.co/ajax/${MY_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify(
          web3
            ? {
                access_key: ACCESS_KEY,
                subject: `Portfolio message from ${d.name}`,
                from_name: 'Portfolio contact form',
                name: d.name,
                email: d.email,
                message: d.message,
                botcheck: ''
              }
            : {
                name: d.name,
                email: d.email,
                message: d.message,
                _subject: `Portfolio message from ${d.name}`,
                _template: 'table',
                _captcha: 'false'
              }
        )
      });
      const json = await res.json();
      const ok = res.ok && (json.success === true || json.success === 'true');
      if (!ok) throw new Error(json.message || 'Something went wrong.');
      form.reset();
      setStatus('sent');
      setNote('Thank you! Your message was sent and I will reply by email.');
    } catch (err) {
      console.warn('Contact form:', err);
      setStatus('error');
      setNote('Your message could not be sent. Please try again or email me directly.');
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const mailto = `mailto:${MY_EMAIL}`;

  return (
    <form onSubmit={onSubmit} className="text-left space-y-3.5" aria-label="Contact form">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" />

      <div>
        <p className="font-mono text-xs uppercase tracking-widest ac-text">Send me a message</p>
      </div>

      <label className="block">
        <span className="sr-only">Your name</span>
        <input name="name" required maxLength={80} autoComplete="name" placeholder="Your name" className={field} />
      </label>
      <label className="block">
        <span className="sr-only">Your email</span>
        <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="Your email" className={field} />
      </label>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea name="message" required minLength={10} maxLength={2000} rows={5} placeholder="Your message" className={`${field} resize-y min-h-[120px]`} />
      </label>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl ac-bg text-slate-950 text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer disabled:cursor-wait"
      >
        {status === 'sending' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>

      <div aria-live="polite" className="min-h-[1.25rem] text-sm">
        {status === 'sent' && (
          <p className="flex items-start gap-2 text-emerald-300"><CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />{note}</p>
        )}
        {status === 'error' && (
          <p className="flex items-start gap-2 text-rose-300">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{note} <a href={mailto} className="underline">{MY_EMAIL}</a></span>
          </p>
        )}
      </div>
    </form>
  );
}
