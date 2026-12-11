import type { Metadata } from 'next';
import { withSocial } from '../../../lib/seo';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import PageHeader from '../../../components/PageHeader';
import PracticeIcon from '../../../components/PracticeIcon';
import EnquiryCta from '../../../components/EnquiryCta';
import JsonLd from '../../../components/JsonLd';
import { PRACTICES, getPractice } from '../../../lib/data/practices';
import { INSIGHTS } from '../../../lib/data/insights';
import { SITE, whatsappHref, ENQUIRY_HREF } from '../../../lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => PRACTICES.map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPractice((await params).slug);
  if (!p) return {};
  return withSocial({ title: `${p.title} in Nigeria`, description: `${p.summary} Matters include ${p.handles.slice(0, 3).join('; ').toLowerCase()}.`.slice(0, 300), alternates: { canonical: `/practice-areas/${p.id}/` } });
}

// Hand-picked internal links between neighbouring areas (helps visitors and search engines).
const RELATED: Record<string, string[]> = {
  criminal: ['human-rights', 'civil', 'family'],
  corporate: ['ip', 'property', 'data-privacy'],
  civil: ['property', 'corporate', 'criminal'],
  property: ['civil', 'estates', 'corporate'],
  entertainment: ['ip', 'corporate', 'civil'],
  ip: ['entertainment', 'corporate', 'data-privacy'],
  estates: ['property', 'family', 'civil'],
  'data-privacy': ['corporate', 'human-rights', 'ip'],
  family: ['estates', 'civil', 'human-rights'],
  'human-rights': ['criminal', 'family', 'data-privacy'],
};

const h2 = 'font-cinzel text-xl font-bold text-white';
const li = 'flex items-start gap-2.5 font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]';

export default async function PracticePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPractice((await params).slug);
  if (!p) notFound();

  const wa = whatsappHref(`Hello ${SITE.name}, I would like to make an enquiry about ${p.title}.`);
  // Match insights that mention one of this area's statute acronyms, e.g. "(CAMA 2020)" -> "CAMA".
  const acronyms = p.statutes.map((x) => x.match(/\(([A-Z]{2,7})\b/)?.[1]).filter((x): x is string => !!x);
  const related = INSIGHTS.filter((i) => acronyms.some((a) => `${i.title} ${i.abstract} ${i.citation}`.includes(a))).slice(0, 2);

  const neighbours = (RELATED[p.id] ?? []).map((id) => getPractice(id)).filter((x): x is NonNullable<typeof x> => !!x);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content">
        <JsonLd data={{
          '@context': 'https://schema.org', '@type': 'Service', name: p.title, description: p.summary,
          provider: { '@id': `${SITE.url}/#firm` }, areaServed: 'NG', serviceType: p.title, url: `${SITE.url}/practice-areas/${p.id}/`,
        }} />
        <JsonLd data={{
          '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }} />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <PageHeader
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Practice Areas', href: '/practice-areas/' }, { label: p.title }]}
            eyebrow="Practice Area" title={p.title} intro={p.summary}
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-3">
            <div className="space-y-10 lg:col-span-2">
              <section>
                <h2 className={h2}>Matters We Handle</h2>
                <ul className="mt-4 space-y-3">{p.handles.map((m) => <li key={m} className={li}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />{m}</li>)}</ul>
              </section>
              <section>
                <h2 className={h2}>Key Laws &amp; Regulators</h2>
                <ul className="mt-4 space-y-3">{p.statutes.map((s) => <li key={s} className={li}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />{s}</li>)}</ul>
              </section>
              <section>
                <h2 className={h2}>Common Questions</h2>
                <div className="mt-4 space-y-3">
                  {p.faqs.map((f) => (
                    <details key={f.q} className="group rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 open:border-[var(--border-prominent)]">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-cinzel text-sm font-bold text-white [&::-webkit-details-marker]:hidden">
                        {f.q}
                        <span aria-hidden="true" className="text-xl text-[var(--accent-gold)] transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="px-4 pb-4 font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">{f.a}</p>
                    </details>
                  ))}
                </div>
                <p className="mt-3 font-sans-legal text-[11px] text-[var(--text-muted)]">General information only, not legal advice. Every matter depends on its own facts.</p>
              </section>
              {related.length > 0 && (
                <section>
                  <h2 className={h2}>Related Insights</h2>
                  <ul className="mt-4 space-y-3">{related.map((i) => <li key={i.id}><Link href={`/insights/${i.id}/`} className="font-sans-legal text-sm text-[var(--accent-gold)] hover:underline">{i.title}</Link></li>)}</ul>
                </section>
              )}
              {neighbours.length > 0 && (
                <section>
                  <h2 className={h2}>Related Areas of Practice</h2>
                  <ul className="mt-4 flex flex-wrap gap-3">
                    {neighbours.map((n) => (
                      <li key={n.id}><Link href={`/practice-areas/${n.id}/`} className="inline-block rounded-sm border border-[var(--border-prominent)] px-4 py-2 font-sans-legal text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]">{n.title}</Link></li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
            <aside className="space-y-6">
              <div className="rounded-sm border border-[var(--border-prominent)] bg-[var(--bg-secondary)] p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-prominent)] text-[var(--accent-gold)]"><PracticeIcon name={p.icon} className="h-5 w-5" /></div>
                <h2 className="font-sans-legal text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Who We Help</h2>
                <ul className="mt-2 space-y-1.5 font-sans-legal text-sm text-[var(--text-secondary)]">{p.whoWeHelp.map((c) => <li key={c}>{c}</li>)}</ul>
                <div className="mt-6 flex flex-col gap-3">
                  <Link href={ENQUIRY_HREF} className="rounded-sm bg-[var(--accent-gold)] px-4 py-3 text-center font-sans-legal text-xs font-bold uppercase tracking-wider text-[#0b0c10] hover:bg-[var(--accent-gold-light)]">Request a consultation</Link>
                  {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-sm border border-[var(--border-prominent)] px-4 py-3 text-center font-sans-legal text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-gold)]">Chat on WhatsApp</a>}
                </div>
              </div>
            </aside>
          </div>
        </div>
        <EnquiryCta title={`Need advice on ${p.title.split(/[,&]/)[0].trim().toLowerCase()}?`} />
      </main>
      <Footer />
    </div>
  );
}
