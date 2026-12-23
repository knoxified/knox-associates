import React from 'react';
import Link from 'next/link';
import { ArrowRight, Award, Quote, MessageCircle, ShieldCheck, Scale, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import PracticeIcon from '../components/PracticeIcon';
import { SITE, ENQUIRY_HREF, whatsappHref } from '../lib/site';
import { PRACTICES } from '../lib/data/practices';
import { ATTORNEYS } from '../lib/data/attorneys';
import { INSIGHTS } from '../lib/data/insights';

const eyebrow = 'font-sans-legal text-xs uppercase tracking-widest text-[var(--accent-gold)]';
const h2 = 'font-cinzel text-3xl font-bold text-white sm:text-4xl';
const more = 'inline-flex items-center gap-2 font-sans-legal text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)] hover:text-[var(--accent-gold-light)]';

const SITUATIONS: { text: string; area: string }[] = [
  { text: 'I or a relative has been arrested or invited by the police', area: 'criminal' },
  { text: 'Someone owes me money', area: 'debt-recovery' },
  { text: 'I have a problem with a landlord, tenant or employer', area: 'civil' },
  { text: 'I have a business contract to draft, sign or enforce', area: 'commercial' },
  { text: 'I want to register a company, business name or NGO', area: 'corporate' },
  { text: 'I am buying, selling or leasing land or a house', area: 'property' },
  { text: 'I want to protect my brand name, logo, music or invention', area: 'ip' },
  { text: 'I have a contract to sign as an artist, athlete, creator or gamer', area: 'entertainment' },
  { text: 'I need a will, or a loved one has died', area: 'estates' },
  { text: 'I am facing divorce or a child custody issue', area: 'family' },
  { text: 'My rights have been violated, or my data has been misused', area: 'human-rights' },
];

const SCENARIOS = [
  { title: 'You have paid for land', body: 'The seller has your money, and now another person says the land is theirs. A title check before paying is far cheaper than a court case after.' },
  { title: 'The police have invited you', body: 'You are not sure why, or what to say. Speak to a lawyer before you make a statement.' },
  { title: 'A friend will not repay you', body: 'You have chats and transfer receipts but no written agreement. You may still have a claim, and how you ask for the money matters.' },
  { title: 'You are about to sign', body: 'A record deal, a job offer or a business contract looks exciting. Read what you are giving away before your signature is on it.' },
  { title: 'Your landlord wants you out', body: 'The locks are changed or the notice is very short. Tenants have rights, and so do landlords. Know yours before you act.' },
  { title: 'A loved one has died', body: 'The family is already arguing over the house and the accounts. Early advice can keep grief from becoming a long dispute.' },
];

const STEPS = [
  { n: '01', title: 'Tell us what is happening', body: 'Message us on WhatsApp, call, email or use the enquiry form. A few lines is enough to start.' },
  { n: '02', title: 'We review and advise', body: 'We look at your matter, tell you whether we can act, and explain your options in plain language.' },
  { n: '03', title: 'Scope and fees in writing', body: 'Before we take action, we agree the work and the fees with you in writing, so there are no surprises.' },
];

export default function HomePage() {
  const wa = whatsappHref();
  const leaders = ATTORNEYS.slice(0, 3);
  const latest = INSIGHTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content">
        <Hero />

        {SITE.recognitions.length > 0 && (
          <section aria-label="Recognition" className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-8">
            <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 font-sans-legal text-xs text-[var(--text-secondary)]">
              {SITE.recognitions.map((r) => (
                <li key={r.name} className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span><strong className="text-[var(--text-primary)]">{r.name}</strong>{r.detail && ` · ${r.detail}`}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-label="Why clients choose us" className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <ul className="mx-auto grid max-w-7xl gap-px px-4 py-6 font-sans-legal text-xs text-[var(--text-secondary)] sm:grid-cols-3 sm:px-6 lg:px-8">
            {[
              { Icon: ShieldCheck, t: 'Confidential and professional', d: 'Your matter stays between you and us. What you tell us is handled with care and discretion.' },
              { Icon: Scale, t: 'Plain-language advice', d: 'Clear options, not legal jargon.' },
              { Icon: Clock, t: 'Easy to reach', d: 'Your one stop for legal advice, by WhatsApp, phone or email.' },
            ].map(({ Icon, t, d }) => (
              <li key={t} className="flex items-start gap-3 p-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                <span><strong className="block text-[var(--text-primary)]">{t}</strong>{d}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-b border-[var(--border-subtle)] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className={eyebrow}>Practice Areas</div>
                <h2 className={`mt-2 ${h2}`}>Where We Advise</h2>
              </div>
              <Link href="/practice-areas" className={more}>All practice areas <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PRACTICES.map((p) => (
                <Link key={p.id} href={`/practice-areas/${p.id}/`} className="group space-y-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-7 transition-colors hover:border-[var(--accent-gold)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[var(--border-prominent)] bg-[var(--bg-primary)] text-[var(--accent-gold)]">
                    <PracticeIcon name={p.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="font-cinzel text-lg font-bold text-white transition-colors group-hover:text-[var(--accent-gold)]">{p.title}</h3>
                  <p className="font-sans-legal text-xs leading-relaxed text-[var(--text-secondary)]">{p.summary}</p>
                  <span className={more}>Read more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {leaders.length > 0 && (
        <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className={eyebrow}>Our Team</div>
                <h2 className={`mt-2 ${h2}`}>Leadership</h2>
              </div>
              <Link href="/attorneys" className={more}>Meet the full team <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {leaders.map((a) => (
                <Link key={a.id} href={`/attorneys/${a.id}/`} className="group space-y-3 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 transition-colors hover:border-[var(--accent-gold)]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-sm border border-[var(--border-prominent)] bg-[var(--bg-secondary)] font-cinzel text-lg font-bold text-[var(--accent-gold)]" aria-hidden="true">
                    {a.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </div>
                  <h3 className="font-cinzel text-lg font-bold text-white group-hover:text-[var(--accent-gold)]">
                    {a.name} {a.honorific && <span className="text-[var(--accent-gold)]">{a.honorific}</span>}
                  </h3>
                  <div className="font-sans-legal text-xs text-[var(--accent-gold)]">{a.title}</div>
                  <p className="font-sans-legal text-xs leading-relaxed text-[var(--text-secondary)]">{a.focus}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
        )}

        {SITE.testimonials.length > 0 && (
          <section className="border-b border-[var(--border-subtle)] py-20">
            <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
              {SITE.testimonials.map((t) => (
                <figure key={t.attribution} className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
                  <Quote className="mb-3 h-5 w-5 text-[var(--accent-gold)]" aria-hidden="true" />
                  <blockquote className="font-sans-legal text-sm leading-relaxed text-[var(--text-primary)]">{t.quote}</blockquote>
                  <figcaption className="mt-4 font-sans-legal text-xs text-[var(--text-muted)]">{t.attribution}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl border-b border-[var(--border-subtle)] pb-10">
              <div className={eyebrow}>Not sure where to start?</div>
              <h2 className={`mt-2 ${h2}`}>How Can We Help?</h2>
              <p className="mt-4 font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">Pick the situation closest to yours and we will point you to the right area of law.</p>
            </div>
            <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {SITUATIONS.map((x) => (
                <li key={x.text}>
                  <Link href={`/practice-areas/${x.area}/`} className="group flex h-full items-start justify-between gap-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 font-sans-legal text-sm leading-relaxed text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)]">
                    <span>{x.text}</span>
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-[var(--border-subtle)] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl border-b border-[var(--border-subtle)] pb-10">
              <div className={eyebrow}>Our Approach</div>
              <h2 className={`mt-2 ${h2}`}>How We Work</h2>
              <p className="mt-4 font-sans-legal text-sm"><Link href="/faq" className={more}>Read our FAQ <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
            </div>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {STEPS.map((x) => (
                <li key={x.n} className="space-y-3 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-7">
                  <div className="font-cinzel text-3xl font-bold text-[var(--accent-gold)]">{x.n}</div>
                  <h3 className="font-cinzel text-lg font-bold text-white">{x.title}</h3>
                  <p className="font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">{x.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {latest.length > 0 && (
        <section className="border-b border-[var(--border-subtle)] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className={eyebrow}>Do I Need a Lawyer?</div>
                <h2 className={`mt-2 ${h2}`}>Why You Need a Good Lawyer</h2>
              </div>
              <Link href="/insights" className={more}>All insights <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SCENARIOS.map((x) => (
                <div key={x.title} className="border-l-2 border-[var(--accent-gold)] pl-5">
                  <h3 className="font-cinzel text-base font-bold text-white">{x.title}</h3>
                  <p className="mt-2 font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">{x.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {latest.map((i) => (
                <Link key={i.id} href={`/insights/${i.id}/`} className="group flex flex-col justify-between gap-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-6 transition-colors hover:border-[var(--accent-gold)]">
                  <div className="space-y-3">
                    <div className="font-sans-legal text-[11px] uppercase tracking-wider text-[var(--accent-gold)]">{i.category}</div>
                    <h3 className="font-cinzel text-base font-bold leading-snug text-white group-hover:text-[var(--accent-gold)]">{i.title}</h3>
                    <p className="font-sans-legal text-xs leading-relaxed text-[var(--text-secondary)]">{i.abstract}</p>
                  </div>
                  <div className="font-sans-legal text-[11px] text-[var(--text-muted)]">{i.date} · {i.readTime}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        )}

        <section className="bg-[var(--bg-secondary)] py-20 md:py-24">
          <div className="mx-auto max-w-4xl space-y-6 px-4 text-center">
            <h2 className={h2}>Speak to a Lawyer</h2>
            <p className="mx-auto max-w-xl font-sans-legal text-sm leading-relaxed text-[var(--text-secondary)]">
              Tell us about your matter and we will respond as soon as we can. Messaging us does not create a lawyer–client relationship.
            </p>
            <Link href={ENQUIRY_HREF} className="inline-flex items-center gap-2 rounded-sm bg-[var(--accent-gold)] px-8 py-3.5 font-sans-legal text-xs font-bold uppercase tracking-wider text-[#0b0c10] hover:bg-[var(--accent-gold-light)]">
              Request a Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="ml-0 mt-3 inline-flex items-center gap-2 rounded-sm border border-[var(--border-prominent)] px-8 py-3.5 font-sans-legal text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-gold)] sm:ml-3 sm:mt-0">
                <MessageCircle className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" /> Chat on WhatsApp
              </a>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
