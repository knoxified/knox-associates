import type { Metadata } from 'next';
import { withSocial } from '../../lib/seo';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PageHeader from '../../components/PageHeader';
import PracticeSearch from '../../components/PracticeSearch';
import EnquiryCta from '../../components/EnquiryCta';
import { PRACTICES } from '../../lib/data/practices';

export const metadata: Metadata = withSocial({
  title: 'Practice Areas',
  description: 'Criminal, corporate, civil and debt recovery, property, entertainment, intellectual property, wills and probate, data protection, family and human rights law in Nigeria.',
  alternates: { canonical: '/practice-areas/' },
});

export default function PracticeAreasPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <PageHeader eyebrow="Practice Areas" title="What We Do" intro="Select an area to see the matters we handle, the laws that apply and who we help." />
          <div className="mt-12"><PracticeSearch items={PRACTICES} /></div>
        </div>
        <EnquiryCta />
      </main>
      <Footer />
    </div>
  );
}
