'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { SITE, whatsappHref } from '../lib/site';
import { getPractice } from '../lib/data/practices';
import WhatsAppIcon from './WhatsAppIcon';

/**
 * Floating "Chat on WhatsApp" widget. Renders nothing until SITE.whatsapp is set.
 * On practice-area pages the pre-filled message names the area being viewed.
 * Sits above the mobile action bar on small screens.
 */
export default function WhatsAppWidget() {
  const pathname = usePathname() || '/';
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // auto-closes on navigation
  const [teaser, setTeaser] = useState(false);

  // Gentle, one-time nudge after a few seconds. Never reopens once dismissed.
  useEffect(() => {
    try {
      if (sessionStorage.getItem('wa-teaser-seen')) return;
    } catch {
      /* storage unavailable: still show once per page load */
    }
    const t = setTimeout(() => setTeaser(true), 6000);
    return () => clearTimeout(t);
  }, []);

  if (!SITE.whatsapp) return null;

  const m = pathname.match(/^\/practice-areas\/([^/]+)/);
  const area = m ? getPractice(m[1]) : undefined;
  const message = area
    ? `Hello ${SITE.name}, I would like to make an enquiry about ${area.title}.`
    : `Hello ${SITE.name}, I would like to make an enquiry.`;
  const href = whatsappHref(message);

  const dismissTeaser = () => {
    setTeaser(false);
    try {
      sessionStorage.setItem('wa-teaser-seen', '1');
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      className="fixed right-4 z-50 flex flex-col items-end gap-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-6 md:right-6"
    >
      {(open || teaser) && (
        <div
          role="dialog"
          aria-label="Chat on WhatsApp"
          className="w-72 max-w-[calc(100vw-2rem)] rounded-sm border border-[var(--border-prominent)] bg-[var(--bg-secondary)] p-4 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="font-cinzel text-sm font-semibold tracking-wide text-[var(--accent-gold)]">{SITE.name}</p>
            <button
              type="button"
              onClick={() => {
                setOpenOn(null);
                dismissTeaser();
              }}
              aria-label="Close"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">
            Need legal help? Message us on WhatsApp and we will respond as soon as we can.
          </p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={dismissTeaser}
            className="mt-4 flex items-center justify-center gap-2 rounded-sm bg-[#25D366] px-4 py-3 font-sans-legal text-xs font-semibold uppercase tracking-wider text-[#0b0c10] hover:brightness-110"
          >
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" /> Start chat
          </a>
          <p className="mt-3 font-sans-legal text-[11px] leading-snug text-[var(--text-muted)]">
            Messaging us does not create a lawyer–client relationship. Please avoid sending confidential details until we confirm we can act for you.
          </p>
        </div>
      )}
      <button
        type="button"
        onClick={() => {
          setOpenOn(open ? null : pathname);
          dismissTeaser();
        }}
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp chat' : 'Chat with us on WhatsApp'}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#0b0c10] shadow-xl transition hover:brightness-110"
      >
        {open ? <X className="h-6 w-6" aria-hidden="true" /> : <WhatsAppIcon className="h-7 w-7" aria-hidden="true" />}
      </button>
    </div>
  );
}
