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
  icon: PracticeIcon;
}

export const PRACTICES: PracticeArea[] = [
  {
    id: 'criminal',
    title: 'Criminal Law & Defence',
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
    icon: 'gavel',
  },
  {
    id: 'corporate',
    title: 'Corporate & Commercial Law',
    summary: 'Legal support for starting, running and growing a business, including CAC registration, contracts, compliance and disputes between owners.',
    handles: [
      'Company, business name and incorporated trustees (NGO) registration with the CAC',
      'Annual returns and other CAC compliance filings',
      'Shareholder and partnership agreements',
      'Commercial contracts, terms of service and vendor agreements',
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
    icon: 'building',
  },
  {
    id: 'civil',
    title: 'Civil Litigation & Debt Recovery',
    summary: 'Representation in civil disputes, including unpaid debts, tenancy problems, workplace claims and defamation.',
    handles: [
      'Debt recovery, demand letters and enforcement of judgments',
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
    whoWeHelp: ['Individuals owed money', 'Landlords and tenants', 'Employees and employers', 'Small businesses'],
    icon: 'scale',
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
    icon: 'home',
  },
  {
    id: 'entertainment',
    title: 'Entertainment & Sports Law',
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
    icon: 'shield',
  },
];

export const getPractice = (slug: string) => PRACTICES.find((x) => x.id === slug);
