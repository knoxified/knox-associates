'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import PracticeIcon from './PracticeIcon';
import type { PracticeArea } from '../lib/data/practices';

/** Filters the practice areas as the visitor types (e.g. "divorce", "landlord", "trademark"). */
export default function PracticeSearch({ items }: { items: PracticeArea[] }) {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return items;
    return items.filter((p) => [p.title, p.summary, ...p.handles, ...p.whoWeHelp].join(' ').toLowerCase().includes(t));
  }, [q, items]);

  return (
    <div>
      <label htmlFor="practice-search" className="sr-only">Search practice areas</label>
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--accent-gold)]" aria-hidden="true" />
        <input
          id="practice-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search, e.g. divorce, landlord, trademark, bail"
          className="w-full rounded-sm border border-[var(--border-prominent)] bg-[var(--bg-secondary)] py-3 pl-11 pr-4 font-sans-legal text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
        />
      </div>
      <p className="sr-only" role="status" aria-live="polite">{shown.length} practice areas shown</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {shown.map((p) => (
          <Link key={p.id} href={`/practice-areas/${p.id}/`} className="group flex gap-5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-7 transition-colors hover:border-[var(--accent-gold)]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-[var(--border-prominent)] bg-[var(--bg-primary)] text-[var(--accent-gold)]">
              <PracticeIcon name={p.icon} className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h2 className="font-cinzel text-lg font-bold text-white group-hover:text-[var(--accent-gold)]">{p.title}</h2>
              <p className="font-sans-legal text-xs leading-relaxed text-[var(--text-secondary)]">{p.summary}</p>
              <span className="inline-flex items-center gap-1.5 font-sans-legal text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">Read more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
            </div>
          </Link>
        ))}
        {shown.length === 0 && (
          <p className="font-sans-legal text-sm text-[var(--text-secondary)] md:col-span-2">
            Nothing matches that search. Our list is not exhaustive, so please <Link href="/contact" className="text-[var(--accent-gold)] underline">get in touch</Link> about your matter.
          </p>
        )}
      </div>
    </div>
  );
}
