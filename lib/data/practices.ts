/**
 * Practice areas for Knox & Associates, a general-practice firm.
 * One entry here automatically becomes one page at /practice-areas/<id>/.
 * Copy describes the kinds of matters handled. It makes no promise of outcome
 * (keep it that way: Nigerian professional conduct rules restrict advertising).
 * The "statutes" lists are a general guide and should be checked by the firm before launch.
 * If you add an area, also add its id to PRACTICE_IDS in worker/validate.js (a test enforces this).
 */
export type PracticeIcon =
  | 'building' | 'flame' | 'gavel' | 'landmark' | 'shield' | 'briefcase'
  | 'scale' | 'home' | 'music' | 'lightbulb' | 'scroll' | 'lock' | 'users' | 'heart';

export interface PracticeArea {
  id: string; // used as the URL slug
  title: string; // the text before the first "," or "&" is used as the short name in menus
  summary: string;
  handles: string[]; // matters we handle
  statutes: string[]; // key laws and regulators
  whoWeHelp: string[];
  faqs: { q: string; a: string }[]; // general information only; shown on the page and as FAQ schema
  icon: PracticeIcon;
}

export const PRACTICES: PracticeArea[] = [
  {
    id: 'criminal',
    title: 'Criminal Law & Advocacy',
    summary: 'Representation for people who have been arrested, charged or investigated, from the police station through to trial and appeal.',
    handles: [
      'Advice and representation on arrest, detention and police invitation',
      'Applications for bail at the police, magistrate and High Court stages',
      'Defence in criminal trials and appeals',
      'Fraud, cybercrime and financial-crime allegations',
      'Complaints against unlawful arrest or detention',
      'Private prosecution and assisting complainants',
    ],
    statutes: [
      'Constitution of the Federal Republic of Nigeria 1999 (fundamental rights of suspects)',
      'Administration of Criminal Justice Act 2015 and state criminal justice laws',
      'Criminal Code Act and Penal Code',
      'Cybercrimes (Prohibition, Prevention, etc.) Act 2015',
      'Police Act 2020',
    ],
    whoWeHelp: ['Individuals under arrest or investigation', 'Families seeking bail for a relative', 'Business owners and executives', 'Complainants and victims'],
    faqs: [
      { q: "Can I get bail after an arrest?", a: "In most cases a person who has been arrested can apply for bail, either at the police station or in court. Whether it is granted depends on the offence and the circumstances, and some serious offences are harder to get bail for. Contact a lawyer early, because bail applications are time-sensitive." },
      { q: "Do I have to answer police questions without a lawyer?", a: "You have the right to remain silent until you have consulted a legal practitioner of your choice. It is usually wise to speak to a lawyer before giving any statement, and not to sign anything you do not understand." },
    ],
    icon: 'gavel',
  },
  {
    id: 'corporate',
    title: 'Corporate Law',
    summary: 'Legal support for starting, running and growing a business, including CAC registration, governance, compliance and matters between owners.',
    handles: [
      'Company, business name and incorporated trustees (NGO) registration with the CAC',
      'Annual returns and other CAC compliance filings',
      'Shareholder and partnership agreements',
      'Corporate governance and board advice',
      'Business sales, restructuring and investor documentation',
      'Regulatory compliance and licensing',
    ],
    statutes: [
      'Companies and Allied Matters Act 2020 (CAMA)',
      'Corporate Affairs Commission (CAC) rules and regulations',
      'Federal Competition and Consumer Protection Act 2018 (FCCPA)',
      'Sector regulators such as the CBN, SEC and NCC, where applicable',
    ],
    whoWeHelp: ['Start-ups and founders', 'Small and medium-sized businesses', 'Non-profits and associations', 'Investors and company directors'],
    faqs: [
      { q: "What do I need to register a company?", a: "Typically you need a proposed company name, details of the directors and shareholders, a registered address, the company's objects and information about its share capital. Exact requirements depend on the type of company." },
      { q: "What is the difference between a business name and a limited company?", a: "A business name is generally used by sole proprietors and partnerships and does not create a separate legal entity. A limited company is a separate legal person and its members' liability is generally limited. The right choice depends on your plans, risks and tax position." },
    ],
    icon: 'building',
  },
  {
    id: 'commercial',
    title: 'Commercial Law',
    summary: 'Advice on the contracts and dealings a business depends on, from supply and service agreements to commercial disputes.',
    handles: [
      'Commercial contracts, terms of service and vendor agreements',
      'Supply, distribution, agency and franchise agreements',
      'Contract review and negotiation',
      'Consumer protection compliance',
      'Commercial disputes and settlement',
    ],
    statutes: [
      'Sale of Goods Act and state sale of goods laws',
      'Federal Competition and Consumer Protection Act 2018 (FCCPA)',
      'Arbitration and Mediation Act 2023',
    ],
    whoWeHelp: ['Traders and suppliers', 'Small and medium-sized businesses', 'Distributors and franchisees'],
    faqs: [
      { q: "Is a verbal business agreement binding?", a: "Many verbal agreements can be binding, but their terms are harder to prove, and some transactions must be in writing. Putting the agreement in writing before money or goods move is much safer." },
    ],
    icon: 'briefcase',
  },
  {
    id: 'civil',
    title: 'Civil Litigation',
    summary: 'Representation in civil disputes, including tenancy problems, workplace claims and defamation.',
    handles: [
      'Landlord and tenant matters: notices, recovery of premises, rent disputes',
      'Employment claims such as unlawful dismissal and unpaid wages or entitlements',
      'Defamation, including libel and slander',
      'Breach of contract and other commercial disputes',
      'Negotiation, mediation and settlement',
    ],
    statutes: [
      'Sheriffs and Civil Process Act',
      'Labour Act and Employee’s Compensation Act 2010',
      'National Industrial Court Act 2006',
      'State tenancy laws (for example the Lagos State Tenancy Law 2011)',
      'State defamation laws and High Court civil procedure rules',
    ],
    whoWeHelp: ['Landlords and tenants', 'Employees and employers', 'Small businesses'],
    faqs: [
      { q: "Can a landlord evict a tenant without notice?", a: "Generally, no. Landlords are normally required to give the proper notices and follow a legal process to recover premises. The rules differ by state and by type of tenancy, so get advice on your specific situation." },
    ],
    icon: 'scale',
  },
  {
    id: 'debt-recovery',
    title: 'Debt Recovery',
    summary: 'Recovering money owed to individuals and businesses, through demand, negotiation and court action.',
    handles: [
      'Demand letters and negotiation',
      'Repayment and settlement agreements',
      'Court claims for unpaid debts, including summary procedures',
      'Enforcement of judgments',
    ],
    statutes: [
      'Sheriffs and Civil Process Act',
      'High Court and Magistrate Court civil procedure rules',
      'Limitation laws of the relevant state',
    ],
    whoWeHelp: ['Individuals owed money', 'Businesses with unpaid invoices', 'Lenders and cooperatives'],
    faqs: [
      { q: "How do I recover money someone owes me?", a: "The usual route starts with a written demand, then negotiation, and if that fails a court claim. The right approach depends on the amount, any written agreement and the evidence you hold, so keep messages, receipts and agreements safe." },
    ],
    icon: 'landmark',
  },
  {
    id: 'property',
    title: 'Property & Real Estate Law',
    summary: 'Advice on buying, selling, leasing and protecting land and buildings, with attention to title and documentation before money changes hands.',
    handles: [
      'Title investigation and due diligence on land and property',
      'Sale, purchase and lease agreements',
      'Deeds of assignment, Governor’s consent and land registration',
      'Land and boundary disputes',
      'Property development agreements and joint ventures',
      'Advice to landlords, tenants and estate managers',
    ],
    statutes: [
      'Land Use Act 1978',
      'Property and Conveyancing Law and state land registration laws',
      'State tenancy laws (for example the Lagos State Tenancy Law 2011)',
      'Stamp duties and registration requirements',
    ],
    whoWeHelp: ['Home buyers and sellers', 'Landlords and tenants', 'Developers and estate agents', 'Families dealing with inherited land'],
    faqs: [
      { q: "What checks should I do before buying land?", a: "Verify the seller's title documents, search at the relevant land registry, confirm the survey details, check for any government acquisition or encumbrance, and confirm the seller's authority to sell. Avoid paying in full before these checks are done." },
      { q: "What is Governor's consent?", a: "Under the Land Use Act, transfers of statutory rights of occupancy generally need the Governor's consent to be valid. We can advise on when it applies to your transaction and how to apply for it." },
    ],
    icon: 'home',
  },
  {
    id: 'entertainment',
    title: 'Entertainment Law',
    summary: 'Contracts and rights protection for people in music, fashion, sports, the arts, e-gaming and film.',
    handles: [
      'Artist, management, record label and distribution agreements',
      'Film and television production, licensing and distribution agreements',
      'Fashion brand collaborations, endorsements and licensing',
      'Athlete representation, sponsorship and club contracts',
      'E-gaming and esports team, player and tournament agreements',
      'Royalty, copyright and licensing disputes',
      'Brand protection for creators and talent',
    ],
    statutes: [
      'Copyright Act 2022 and Nigerian Copyright Commission regulations',
      'National Film and Video Censors Board Act',
      'Nigerian Broadcasting Commission Act and Broadcasting Code',
      'Trade Marks Act (brand and stage-name protection)',
    ],
    whoWeHelp: ['Musicians, producers and labels', 'Filmmakers and production companies', 'Designers and fashion brands', 'Athletes and gaming professionals'],
    faqs: [
      { q: "Should I get a lawyer before signing a record or management deal?", a: "Yes, ideally. These agreements can affect who owns your work, how royalties are shared, whether you are tied exclusively to one party and for how long. It is much easier to negotiate before you sign than to fix problems afterwards." },
      { q: "Who owns the copyright in a song or film?", a: "The author is generally the first owner, but ownership can change through employment, commissioning arrangements or a written assignment. The contracts you have signed matter, so review them before assuming you own your work." },
    ],
    icon: 'music',
  },
  {
    id: 'ip',
    title: 'Intellectual Property & Trademarks',
    summary: 'Protection for names, logos, creative work and inventions, from registration to enforcement against infringement.',
    handles: [
      'Trademark searches, registration and renewals',
      'Copyright advice and licensing',
      'Patent and industrial design applications',
      'Cease-and-desist letters and infringement claims',
      'IP clauses in employment, contractor and licensing agreements',
      'Brand and domain-name protection strategy',
    ],
    statutes: [
      'Trade Marks Act',
      'Patents and Designs Act',
      'Copyright Act 2022',
      'Trademarks, Patents and Designs Registry procedures',
    ],
    whoWeHelp: ['Business owners and start-ups', 'Creators and artists', 'Inventors and developers', 'Brands facing copying or counterfeiting'],
    faqs: [
      { q: "How do I protect my business name or logo?", a: "Register it as a trademark with the Trademarks Registry in the right classes. Registration gives stronger rights than simply using a name, and a search beforehand reduces the risk of refusal or conflict." },
      { q: "Do I have to register copyright?", a: "Copyright generally arises automatically when an eligible original work is created. Registering or notifying the Nigerian Copyright Commission does not create the right, but it can help you prove ownership if there is a dispute." },
    ],
    icon: 'lightbulb',
  },
  {
    id: 'estates',
    title: 'Wills, Trusts & Probate',
    summary: 'Planning for the transfer of assets, and guidance for families on administering an estate after a death.',
    handles: [
      'Drafting and updating wills',
      'Setting up and advising on trusts',
      'Applications for probate and letters of administration',
      'Administration and distribution of estates',
      'Disputes over wills and inheritance',
      'Estate planning for families and business owners',
    ],
    statutes: [
      'Wills Act 1837 and state wills laws (for example the Lagos State Wills Law 2015)',
      'State administration of estates laws',
      'State trustee laws and the Trustee Investments Act',
      'Probate Registry procedures',
    ],
    whoWeHelp: ['Individuals planning their estate', 'Executors and administrators', 'Beneficiaries and family members', 'Business owners planning succession'],
    faqs: [
      { q: "Do I need a will?", a: "A valid will lets you decide who inherits your assets and who administers your estate. Without one, your estate is generally shared under the intestacy rules of the applicable law, which may not match your wishes." },
      { q: "What is probate?", a: "Probate is the court process that confirms a will is valid and that the executor has authority to administer the estate. If there is no will, a similar process called letters of administration is used instead." },
    ],
    icon: 'scroll',
  },
  {
    id: 'data-privacy',
    title: 'Data Protection & Privacy',
    summary: 'Help for organisations that collect personal data to comply with Nigerian law, and for individuals whose privacy has been breached.',
    handles: [
      'Data protection compliance reviews and privacy policies',
      'Data processing agreements and cross-border data transfers',
      'Data protection impact assessments',
      'Advice on breach response and regulator notifications',
      'Representation before the Nigeria Data Protection Commission',
      'Claims by individuals for misuse of personal data',
    ],
    statutes: [
      'Nigeria Data Protection Act 2023 (NDPA)',
      'Regulations and directives of the Nigeria Data Protection Commission',
      'Cybercrimes (Prohibition, Prevention, etc.) Act 2015',
      'Section 37 of the Constitution (right to privacy)',
    ],
    whoWeHelp: ['Tech companies and fintechs', 'Schools, clinics and other data handlers', 'Employers', 'Individuals whose data has been misused'],
    faqs: [
      { q: "Does the Nigeria Data Protection Act apply to my business?", a: "It generally applies to organisations that collect or process the personal data of individuals in Nigeria, including small businesses. Duties include having a lawful basis for processing, keeping data secure and, for some organisations, registering with the Nigeria Data Protection Commission." },
      { q: "What should we do after a data breach?", a: "Contain the breach, work out what data and which people are affected, and consider your duty to notify the regulator and affected individuals within the required timelines, which can be as short as 72 hours in some cases. Get legal advice quickly." },
    ],
    icon: 'lock',
  },
  {
    id: 'family',
    title: 'Family Law',
    summary: 'Careful, confidential advice on divorce, child custody and other family matters.',
    handles: [
      'Divorce and dissolution of marriage',
      'Child custody, access and maintenance',
      'Adoption',
      'Domestic violence protection and remedies',
      'Division of matrimonial property',
      'Mediation and negotiated settlement agreements',
    ],
    statutes: [
      'Matrimonial Causes Act 1970',
      'Marriage Act',
      'Child’s Rights Act 2003 and state child rights laws',
      'Violence Against Persons (Prohibition) Act 2015',
      'Customary and Islamic personal law, where applicable',
    ],
    whoWeHelp: ['Spouses seeking advice on separation', 'Parents in custody or maintenance disputes', 'Prospective adoptive parents', 'Survivors of domestic abuse'],
    faqs: [
      { q: "How do I file for divorce?", a: "For a statutory marriage, divorce is started by petition to the High Court under the Matrimonial Causes Act, on the ground that the marriage has broken down irretrievably. A marriage generally needs to be at least two years old before a petition is filed, unless the court gives leave. Customary and Islamic marriages follow different routes." },
      { q: "Who gets custody of the children after a separation?", a: "Courts decide based on the best interests of the child, and no rule automatically favours either parent. Arrangements agreed between the parents can be written down and, in some cases, approved by the court." },
    ],
    icon: 'heart',
  },
  {
    id: 'human-rights',
    title: 'Human Rights Law',
    summary: 'Enforcement of fundamental rights against the state and other bodies, and advice on rights-based claims.',
    handles: [
      'Fundamental rights enforcement applications',
      'Unlawful arrest, detention, torture and degrading treatment',
      'Freedom of expression, assembly and association',
      'Discrimination and equal-treatment claims',
      'Public-interest and strategic litigation',
      'Complaints to regional and international human rights bodies',
    ],
    statutes: [
      'Constitution of the Federal Republic of Nigeria 1999, Chapter IV',
      'Fundamental Rights (Enforcement Procedure) Rules 2009',
      'African Charter on Human and Peoples’ Rights (Ratification and Enforcement) Act',
      'Anti-Torture Act 2017',
      'Discrimination Against Persons with Disabilities (Prohibition) Act 2018',
    ],
    whoWeHelp: ['Individuals whose rights have been violated', 'Journalists, activists and community groups', 'Persons with disabilities', 'Non-governmental organisations'],
    faqs: [
      { q: "How do I enforce my fundamental rights?", a: "By an application to the High Court under the Fundamental Rights (Enforcement Procedure) Rules 2009, which allow these cases to start quickly. Protected rights include the rights to life, dignity, personal liberty, fair hearing and private life." },
      { q: "Can I take action over unlawful detention?", a: "Yes. You may apply to court for a declaration that the detention was unlawful, together with compensation and other remedies. Time matters, and details such as dates, places and witnesses help." },
    ],
    icon: 'shield',
  },
];

export const getPractice = (slug: string) => PRACTICES.find((x) => x.id === slug);
