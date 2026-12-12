import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import PageHeader from '../../../components/PageHeader';
import RichText from '../../../components/RichText';
import EnquiryCta from '../../../components/EnquiryCta';
import JsonLd from '../../../components/JsonLd';
import { INSIGHTS, getInsight } from '../../../lib/data/insights';
import { getPractice } from '../../../lib/data/practices';
import { SITE, ENQUIRY_HREF, whatsappHref } from '../../../lib/site';

// Static export rejects an empty list, so a placeholder slug is used while there are no articles; it renders the 404 page.
export const generateStaticParams = () => (INSIGHTS.length ? INSIGHTS.map((i) => ({ slug: i.id })) : [{ slug: 'none' }]);
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = getInsight((await params).slug);
  if (!i) return {};
  const url = `${SITE.url}/insights/${i.id}/`;
  return {
    title: i.title,
    description: i.abstract,
    alternates: { canonical: `/insights/${i.id}/` },
    openGraph: {
      type: 'article', siteName: SITE.name, locale: 'en_NG', title: `${i.title} | ${SITE.name}`, description: i.abstract, url,
      publishedTime: i.iso, authors: [SITE.name], section: i.category,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: { card: 'summary_large_image', title: i.title, description: i.abstract, images: ['/og.png'] },
  };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = getInsight((await params).slug);
  if (!i) notFound();
  const area = getPractice(i.sector);
  const wa = whatsappHref(`Hello ${SITE.name}, I read your article "${i.title}" and would like to make an enquiry.`);
  const more = INSIGHTS.filter((x) => x.id !== i.id).sort((a, b) => Number(b.sector === i.sector) - Number(a.sector === i.sector)).slice(0, 3);
  const url = `${SITE.url}/insights/${i.id}/`;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content">
        <JsonLd data={{
          '@context': 'https://schema.org', '@type': 'Article', headline: i.title, description: i.abstract,
          datePublished: i.iso, dateModified: i.iso, inLanguage: 'en-NG', articleSection: i.category,
          author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
          publisher: { '@id': `${SITE.url}/#firm` },
          image: `${SITE.url}/og.png`,
          mainEntityOfPage: url,
          citation: i.sources.map((s) => s.url),
        }} />
        <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
          <PageHeader
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Why You Need a Good Lawyer', href: '/insights/' }, { label: i.category }]}
            eyebrow={i.category} title={i.title}
          />
          <p className="mt-4 font-sans-legal text-xs text-[var(--text-muted)]">
            {SITE.name} · <time dateTime={i.iso}>{i.date}</time> · {i.readTime}
          </p>
          <p className="mt-6 rounded-sm bg-[var(--bg-secondary)] px-4 py-3 font-sans-legal text-sm text-[var(--text-primary)]">
            <strong className="mr-1 text-[var(--accent-gold)]">Does this sound like you?</strong>{i.hook}
          </p>
          <p className="mt-8 border-l-2 border-[var(--accent-gold)] pl-4 font-sans-legal text-base font-light italic leading-relaxed text-[var(--text-primary)]">{i.abstract}</p>
          <p className="mt-6 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 font-sans-legal text-xs leading-relaxed text-[var(--text-secondary)]">
            This article is based on publicly reported cases. We do not name private individuals, we describe allegations as allegations, and the sources are listed at the end. It explains in general terms what lawyers can do under the law. Every case turns on its own facts, and nothing here promises any outcome.
          </p>
          <div className="mt-8"><RichText text={i.content} /></div>

          <section className="mt-12 rounded-sm border border-[var(--accent-gold)]/60 bg-[var(--bg-secondary)]/80 p-6 md:p-8">
            <h2 className="font-cinzel text-xl font-bold text-[var(--accent-gold)]">Where a Lawyer Changes the Outcome</h2>
            <div className="mt-4"><RichText text={i.leverage} /></div>
          </section>

          {i.laws.length > 0 && (
            <section className="mt-10 rounded-sm border border-[var(--border-prominent)] bg-[var(--bg-secondary)]/80 p-6">
              <h2 className="font-cinzel text-lg font-bold text-white">Law at a Glance</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)] marker:text-[var(--accent-gold)]">
                {i.laws.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </section>
          )}

          {area && (
            <section className="mt-8 rounded-sm border border-[var(--border-subtle)] p-6">
              <h2 className="font-cinzel text-lg font-bold text-white">Talk to a Lawyer About Your Situation</h2>
              <p className="mt-2 font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">
                Does your situation look like this one? Tell us what has happened and a lawyer will explain your options under the law.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Link href={ENQUIRY_HREF} className="rounded-sm bg-[var(--accent-gold)] px-5 py-3 text-center font-sans-legal text-xs font-bold uppercase tracking-wider text-[#0b0c10] hover:bg-[var(--accent-gold-light)]">Request a consultation</Link>
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-sm border border-[var(--border-prominent)] px-5 py-3 font-sans-legal text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-gold)]">
                    <MessageCircle className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" /> Chat on WhatsApp
                  </a>
                )}
                <Link href={`/practice-areas/${area.id}/`} className="px-2 py-3 text-center font-sans-legal text-xs font-semibold text-[var(--accent-gold)] hover:underline">About {area.title}</Link>
              </div>
            </section>
          )}

          {i.sources.length > 0 && (
            <section className="mt-10 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="font-cinzel text-lg font-bold text-white">Sources</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 font-sans-legal text-xs leading-relaxed text-[var(--text-muted)]">
                {i.sources.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="break-words text-[var(--text-secondary)] underline decoration-[var(--border-prominent)] underline-offset-2 hover:text-[var(--accent-gold)]">{s.label}</a></li>
                ))}
              </ol>
              <p className="mt-3 font-sans-legal text-[11px] text-[var(--text-muted)]">External links lead to other websites. Court decisions can be appealed or varied, so please check the current position before relying on them.</p>
            </section>
          )}

          {more.length > 0 && (
            <div className="mt-12 space-y-3">
              <h2 className="font-cinzel text-lg font-bold text-white">Keep Reading</h2>
              <ul className="space-y-2">{more.map((m) => <li key={m.id}><Link href={`/insights/${m.id}/`} className="font-sans-legal text-sm text-[var(--accent-gold)] hover:underline">{m.title}</Link></li>)}</ul>
            </div>
          )}
        </article>
        <EnquiryCta />
      </main>
      <Footer />
    </div>
  );
}
