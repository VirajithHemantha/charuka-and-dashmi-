import React, { useEffect, useRef, useState } from 'react';
import { WEDDING } from '../weddingConfig';

const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
type Prefix = (typeof PREFIXES)[number];

/**
 * Builds the guest's display name.
 * "Dear" is a message-style option: it adds nothing to the name, because the
 * greeting already starts with "Dear" (avoids "Dear Dear Sanjaya").
 */
export const getDisplayName = (prefix: Prefix, guestName: string): string => {
  const name = guestName.trim().replace(/\s+/g, ' ');
  switch (prefix) {
    case 'Family':
      return `${name} and Family`;
    case 'Dear':
      return name;
    default:
      return `${prefix} ${name}`;
  }
};

/** The greeting line is built separately so "Dear" is never hard-coded into the display name. */
export const getGreeting = (displayName: string) => `Dear ${displayName} ❤️`;

export const buildInviteLink = (displayName: string, baseUrl = window.location.origin) =>
  `${baseUrl.replace(/\/$/, '')}/${encodeURIComponent(displayName)}`;

export const buildMessage = (displayName: string, link: string) =>
  `${getGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.groomName} & ${WEDDING.brideName}`;

const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Fallback for browsers/contexts without the async clipboard API.
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
  }
};

export const AdminPage: React.FC = () => {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [name, setName] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const showToast = (text: string) => {
    setToast(text);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2000);
  };

  const handleGenerate = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!name.trim()) return;
    const dn = getDisplayName(prefix, name);
    const link = buildInviteLink(dn);
    setDisplayName(dn);
    setGeneratedLink(link);
    setGeneratedMessage(buildMessage(dn, link));
  };

  const handleCopy = async (text: string, label: string) => {
    if (!text) return;
    await copyText(text);
    showToast(label);
  };

  const hasLink = Boolean(generatedLink);
  const livePreview = name.trim() ? getGreeting(getDisplayName(prefix, name)) : '';

  return (
    <div className="relative min-h-screen bg-[#111111] flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ background: 'radial-gradient(circle at center, #A68846 0%, transparent 70%)' }} />

      <div className="bg-[#1a1a1a] p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-[#A68846]/30 relative z-10">
        <h1 className="text-3xl font-serif text-[#A68846] mb-1 text-center" style={{ textShadow: '0 0 20px rgba(166,136,70,0.5)' }}>
          Generate Invitation
        </h1>
        <p className="text-center text-[#A0A0A0] text-xs uppercase tracking-[0.3em] mb-8">
          {WEDDING.groomName} &amp; {WEDDING.brideName}
        </p>

        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="prefix" className="block text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold">Select Prefix</label>
              <select
                id="prefix"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value as Prefix)}
                className="w-full bg-black/50 border border-[#A68846]/50 text-[#A68846] rounded-lg p-3 focus:outline-none focus:border-[#A68846] transition-colors cursor-pointer"
              >
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="guestName" className="block text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold">Guest Name</label>
              <input
                id="guestName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sanjaya"
                autoComplete="off"
                className="w-full bg-black/50 border border-[#A68846]/50 text-[#A68846] rounded-lg p-3 focus:outline-none focus:border-[#A68846] transition-colors placeholder:text-[#A68846]/30"
              />
            </div>
          </div>

          {livePreview && (
            <p className="text-sm text-[#E0E0E0]">
              <span className="text-[#A0A0A0] text-xs uppercase tracking-widest font-bold mr-2">Greeting:</span>
              {livePreview}
            </p>
          )}

          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full py-3 bg-gradient-to-r from-[#A68846] to-[#91763A] text-[#111111] font-extrabold uppercase tracking-[0.2em] text-sm rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity shadow-[0_0_15px_rgba(166,136,70,0.3)]"
          >
            Generate Link
          </button>
        </form>

        <div className="mt-8 p-5 bg-black/60 border border-[#A68846]/30 rounded-lg space-y-5">
          <div>
            <p className="text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold">Invitation Link</p>
            <div className="text-[#A68846] text-sm break-all bg-black/40 p-3 rounded border border-white/5 min-h-[2.75rem] selection:bg-[#A68846] selection:text-[#111111]">
              {generatedLink || <span className="text-[#A0A0A0]/50">Click “Generate Link” to create the invitation link</span>}
            </div>
          </div>

          {hasLink && (
            <>
              <div>
                <p className="text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold">On the invitation</p>
                <p className="text-[#E0E0E0] text-sm italic bg-black/40 p-3 rounded border border-white/5">
                  We cordially invite <span className="text-[#A68846] not-italic font-semibold">{displayName}</span> to celebrate our special day with us.
                </p>
              </div>
              <div>
                <p className="text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold">Message Preview</p>
                <div className="text-[#E0E0E0] text-sm whitespace-pre-wrap leading-relaxed p-4 bg-black/40 rounded border border-white/5">
                  {generatedMessage}
                </div>
              </div>
            </>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              disabled={!hasLink}
              onClick={() => handleCopy(generatedLink, 'Link copied!')}
              className="py-3 border border-[#A68846] text-[#A68846] font-bold uppercase tracking-wider text-xs rounded-lg hover:bg-[#A68846]/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
            >
              Copy Link Only
            </button>
            <button
              type="button"
              disabled={!hasLink}
              onClick={() => handleCopy(generatedMessage, 'Message copied!')}
              className="py-3 bg-[#A68846] text-[#111111] font-bold uppercase tracking-wider text-xs rounded-lg hover:bg-[#91763A] transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#A68846]"
            >
              Copy Full Message
            </button>
          </div>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#A68846] text-[#111111] text-sm font-bold shadow-lg transition-all duration-300 ${
          toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        ✓ {toast ?? ''}
      </div>
    </div>
  );
};
