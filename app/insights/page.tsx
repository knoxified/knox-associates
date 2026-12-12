import type { Metadata } from 'next';
import { withSocial } from '../../lib/seo';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PageHeader from '../../components/PageHeader';
import InsightsList from '../../components/InsightsList';
import { INSIGHTS } from '../../lib/data/insights';

export const metadata: Metadata = withSocial({
  robots: INSIGHTS.length ? undefined : { index: false, follow: true }, // keep the empty page out of search until it has articles,
  title: 'Insights',
  description: 'Stories from real Nigerian cases, with plain-language advice on the law and what could have been done, from Knox & Associates.',
  alternates: { canonical: '/insights/' },
});

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <PageHeader eyebrow="Insights" title="Real Cases, Real Lessons" intro="Stories from publicly reported Nigerian cases, with plain-language advice on what the law says and what could have been done. General information, not legal advice." />
        <div className="mt-12">{INSIGHTS.length ? <InsightsList items={INSIGHTS} /> : <p className="font-sans-legal text-sm text-[var(--text-secondary)]">Articles will be published here soon.</p>}</div>
      </main>
      <Footer />
    </div>
  );
}
