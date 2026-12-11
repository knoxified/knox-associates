import type { Metadata } from 'next';
import { withSocial } from '../../lib/seo';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PageHeader from '../../components/PageHeader';
import EnquiryCta from '../../components/EnquiryCta';
import { FAQS } from '../../lib/data/faqs';
import { SITE } from '../../lib/site';

export const metadata: Metadata = withSocial({
  title: 'Frequently Asked Questions',
  description: `Answers to common questions about working with ${SITE.name}: areas of practice, how to get started, fees, confidentiality and what to do if you or a relative is arrested.`,
  alternates: { canonical: '/faq/' },
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <PageHeader
            crumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            intro="Straight answers to the questions people ask us most. If yours is not here, just message us."
          />
          <div className="mt-12 max-w-3xl space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 open:border-[var(--border-prominent)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-cinzel text-base font-bold text-white [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-xl text-[var(--accent-gold)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <EnquiryCta />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Footer />
    </div>
  );
}
