import { ATTORNEYS } from './data/attorneys';
import { INSIGHTS } from './data/insights';

/**
 * Single source of truth for firm details.
 * Everything marked CLIENT must be replaced with the client's real information before launch.
 * Optional blocks (stats, recognitions, memberships, testimonials) render ONLY when non-empty,
 * so nothing unverifiable is ever shown by default.
 */
export const SITE = {
  name: 'Knox & Associates', // CLIENT
  nameCaps: 'KNOX & ASSOCIATES', // CLIENT
  tagline: 'Barristers & Solicitors', // CLIENT
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://knox.associates').replace(/\/$/, ''), // CLIENT (domain)
  description:
    'Knox & Associates is a trusted law firm in Nigeria, providing a full range of legal services to individuals and businesses.', // CLIENT
  phone: { display: '+234 808 108 6047', tel: '+2348081086047' }, // CLIENT: same number as WhatsApp; change if the firm has a separate office line
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || '2348081086047').replace(/\D/g, ''), // CLIENT: digits only with country code, e.g. '2348012345678'. Set here or via the NEXT_PUBLIC_WHATSAPP build variable. Empty hides all WhatsApp buttons and the widget.
  email: 'info@knox.associates', // CLIENT
  // CLIENT: all three mailboxes must exist before launch.
  emails: ['info@knox.associates', 'customer@knox.associates', 'principal@knox.associates'],
  careersEmail: 'Info@knox.associates', // CLIENT (shown on careers page; delivery address lives in wrangler.jsonc)
  // CLIENT: add the firm's office address(es) here once confirmed; every page hides the address until then.
  offices: [] as { id: string; city: string; label: string; address: string; region: string; mapQuery: string }[],
  social: {
    linkedin: '', // CLIENT: full URL. Empty hides the icon.
    instagram: '',
    x: '',
    facebook: '',
  },
  hours: '', // CLIENT: e.g. 'Mon–Fri, 8:00am–5:00pm WAT'. Empty hides it.

  // ---- Optional trust blocks: leave empty until the client can substantiate each item ----
  stats: [] as { value: string; label: string; note?: string }[],
  recognitions: [] as { name: string; detail?: string; url?: string }[], // e.g. { name: 'Chambers Global 2026', detail: 'Band 2, Corporate/M&A' }
  memberships: [] as { name: string; url?: string }[], // e.g. { name: 'Nigerian Bar Association' }
  testimonials: [] as { quote: string; attribution: string }[],
} as const;

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/practice-areas', label: 'Practice Areas' },
  // Team and insights appear only once the firm has real profiles / articles (see lib/data).
  ...(ATTORNEYS.length ? [{ href: '/attorneys', label: 'Our Team' }] : []),
  ...(INSIGHTS.length ? [{ href: '/insights', label: 'Why You Need a Good Lawyer' }] : []),
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export const ENQUIRY_HREF = '/contact/#enquiry';

export const whatsappHref = (text = 'Hello, I would like to make an enquiry.') =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : '';

/** Standard Nigerian-bar-friendly disclaimer shown beside every form. */
export const FORM_DISCLAIMER =
  'Submitting this form does not create a lawyer–client relationship. Please do not send confidential or time-critical information until we have confirmed that we can act for you.';
