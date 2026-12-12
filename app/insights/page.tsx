import type { Metadata } from 'next';
import { withSocial } from '../../lib/seo';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PageHeader from '../../components/PageHeader';
import InsightsList from '../../components/InsightsList';
import { INSIGHTS } from '../../lib/data/insights';

export const metadata: Metadata = withSocial({
  robots: INSIGHTS.length ? undefined : { index: false, follow: true }, // keep the empty page out of search until it has articles,
  title: 'Why You Need a Good Lawyer',
  description: 'Real Nigerian cases told as stories, showing the moves a lawyer can make under the law to protect your position and where the other side’s case is weak.',
  alternates: { canonical: '/insights/' },
});

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <PageHeader eyebrow="Do I Need a Lawyer?" title="Why You Need a Good Lawyer" intro="Real Nigerian cases, told as stories. In each one we show what went wrong, the moves a lawyer can make under the law to protect a person’s position, and where the other side’s case is weak. Find the story closest to your situation." />
        <div className="mt-12">{INSIGHTS.length ? <InsightsList items={INSIGHTS} /> : <p className="font-sans-legal text-sm text-[var(--text-secondary)]">Articles will be published here soon.</p>}</div>
      </main>
      <Footer />
    </div>
  );
}
