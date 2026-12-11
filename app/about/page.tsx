import type { Metadata } from 'next';
import { withSocial } from '../../lib/seo';
import { MessageCircle, ShieldCheck, Scale, Users } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PageHeader from '../../components/PageHeader';
import EnquiryCta from '../../components/EnquiryCta';
import { SITE } from '../../lib/site';

export const metadata: Metadata = withSocial({
  title: 'About the Firm',
  description: `About ${SITE.name}: a full-service Nigerian law firm advising individuals and businesses across criminal, corporate, civil, property, entertainment, intellectual property, family and human rights matters.`,
  alternates: { canonical: '/about/' },
});

const VALUES = [
  { Icon: Scale, title: 'Sound, practical advice', body: 'We explain where you stand under Nigerian law, what your options are and what each is likely to involve, in plain language.' },
  { Icon: ShieldCheck, title: 'Integrity and confidentiality', body: 'We hold what you tell us in confidence and act within the Rules of Professional Conduct for Legal Practitioners in Nigeria.' },
  { Icon: MessageCircle, title: 'Easy to reach', body: 'You can start a conversation on WhatsApp, by phone, by email or through our enquiry form, whichever suits you.' },
  { Icon: Users, title: 'One firm for many needs', body: 'From a tenancy dispute to a company registration or a custody matter, you do not need to look for a new firm each time.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <PageHeader
            crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
            eyebrow="About the Firm"
            title={`About ${SITE.name}`}
            intro="A full-service law firm serving individuals, families, creators and businesses across Nigeria."
          />
          <div className="mt-12 max-w-3xl space-y-5 font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">
            <p>
              {SITE.name} is a law firm that does not limit itself to one niche. Our practice covers criminal law, corporate and commercial work,
              civil disputes and debt recovery, property, entertainment and sports, intellectual property, wills and probate, data protection,
              family law and human rights, and we are glad to discuss matters outside that list.
            </p>
            <p>
              Legal problems rarely arrive neatly labelled. A business owner may need a company registered, a trademark protected and a debt recovered.
              A family may face a bereavement and a property dispute together. We aim to be the firm you can bring all of it to, and to tell you
              honestly when a matter is better handled by someone else.
            </p>
            <p>
              Our approach is simple: listen carefully, explain clearly, agree the scope and fees in writing, and keep you informed as the matter moves.
            </p>
          </div>

          <div className="mt-16">
            <h2 className="font-cinzel text-2xl font-bold text-white">What You Can Expect</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {VALUES.map(({ Icon, title, body }) => (
                <div key={title} className="flex gap-5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-7">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-[var(--border-prominent)] bg-[var(--bg-primary)] text-[var(--accent-gold)]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-cinzel text-lg font-bold text-white">{title}</h3>
                    <p className="font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <EnquiryCta />
      </main>
      <Footer />
    </div>
  );
}
