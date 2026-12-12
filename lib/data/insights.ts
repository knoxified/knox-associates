/**
 * Articles (Insights). One entry becomes one page at /insights/<id>/ and an item in /feed.xml.
 *
 * Format for `content` (see components/RichText.tsx): blank line = new paragraph;
 * a short line ending in ":" = sub-heading; lines starting "1. " = numbered list.
 *
 * Editorial rules used for the story articles below:
 *  - Each tells a real, publicly reported Nigerian case or incident, using only facts from the cited sources.
 *  - Private individuals are not named; the sources (with case names) are listed at the end of each article.
 *  - Allegations are written as allegations. Nothing is added that the sources do not support.
 *  - The firm's lawyers should review every article before it is promoted.
 */
export type InsightCategory = string;

export interface Insight {
  id: string; // used as the URL slug
  sector: string; // id of the related practice area (see lib/data/practices.ts)
  category: InsightCategory;
  title: string;
  author: string;
  date: string; // display, e.g. 'December 2026'
  iso: string; // ISO date for search engines
  readTime: string;
  abstract: string;
  content: string;
  laws: string[]; // "Law at a glance"
  sources: { label: string; url: string }[];
}

const AUTHOR = 'Knox & Associates';
const mins = (s: string) => `${Math.max(3, Math.round(s.split(/\s+/).length / 210))} min read`;

type Draft = Omit<Insight, 'author' | 'date' | 'iso' | 'readTime'>;
const make = (d: Draft): Insight => ({ ...d, author: AUTHOR, date: 'December 2026', iso: '2026-12-12', readTime: mins(d.content) });

export const INSIGHTS: Insight[] = [
  make({
    id: 'arrested-in-place-of-his-son',
    sector: 'criminal',
    category: 'Criminal Law',
    title: 'Arrested in Place of His Son: What the Supreme Court Said About Proxy Arrests',
    abstract: 'A father was detained over a business deal he says he had nothing to do with. In January 2026 the Supreme Court confirmed that Nigerian police cannot arrest one person in place of another.',
    content: `What happened:

A business deal between a man and a pastor’s son fell apart. The man wanted his money. Instead of pursuing the son, he went to the pastor, the son’s father, who says he had no part in the deal at all.

According to the pastor’s account, which the courts accepted, he could not get his son to pay, and was then arrested and detained at the Delta State Police Command in Asaba, at the other man’s instigation, for longer than the law allows. He took the matter to court, saying his fundamental rights had been violated.

The Court of Appeal ruled in his favour, although it reduced the amount of compensation he had asked for. The other man appealed to the Supreme Court. On 30 January 2026 the Supreme Court dismissed that appeal. It noted that the sworn account given by the pastor had not been answered by the other man or by the police officers named in the case.

This is not a one-off. A news report in August 2026 described a Lagos father who was allegedly held for six days to force his daughter to appear over a trading dispute. Those are allegations, but they show how common the complaint is.

What the law says:

Section 7 of the Administration of Criminal Justice Act 2015 says plainly that a person shall not be arrested in place of a suspect. Section 36 of the Police Act 2020 says the same. Lagos State has a similar provision in its own criminal justice law.

Section 8(2) of the same Act adds that no one should be arrested merely because of a civil wrong or a breach of contract. A failed business deal is usually a civil matter, and the Police Act 2020 (section 32(2)) takes the same line.

Under section 35 of the Constitution, everyone has a right to personal liberty. Anyone arrested must be told the reasons in a language they understand and be brought before a court within a reasonable time. Section 35(6) gives a right to compensation and a public apology for unlawful arrest or detention.

What could have been done:

For the man who was owed money:

1. Treat it as a debt or contract dispute. A lawyer’s demand letter, negotiation or mediation, and if needed a civil claim, are the proper tools.
2. If he believed fraud had taken place, he could report it so that police investigate the person actually involved, not that person’s relatives.

For the father:

1. Do not go alone. Take a lawyer, or call one as soon as you are held.
2. Ask in plain words why you are being held, and ask for it in writing. Make clear you were not involved in the deal.
3. Keep a record of the date and time you were taken, so that anyone helping you can count the hours.
4. Have a lawyer write to the officer in charge and, if necessary, to the Commissioner of Police asking for your release.
5. If you are still held, or after you are freed, a lawyer can file a fundamental rights application in the High Court asking for a declaration that your arrest was unlawful, compensation and an apology.
6. Respond to everything. The Supreme Court relied heavily on the fact that the pastor’s account was never answered.

If this happens to you or your family:

Stay calm and polite, do not sign anything you do not understand, and contact a lawyer straight away. Keep a note of names, places and times. If a relative is being held because someone else is wanted, say clearly that this is not allowed by law.`,
    laws: [
      'Constitution of the Federal Republic of Nigeria 1999, section 35 (liberty) and section 46 (enforcement)',
      'Administration of Criminal Justice Act 2015, sections 7 and 8(2)',
      'Police Act 2020, sections 32(2) and 36',
      'Fundamental Rights (Enforcement Procedure) Rules 2009',
    ],
    sources: [
      { label: 'Supreme Court Bans Proxy Arrests (Lawyard), reporting Smart v Idiokita, SC/CV/747/2024', url: 'https://www.lawyard.org/?p=30960' },
      { label: 'Supreme Court Reaffirms Ban on Proxy Arrest (New Telegraph)', url: 'https://newtelegraphng.com/supreme-court-reaffirms-ban-on-proxy-arrest/' },
      { label: 'Smart v Idiokita and the Illegality of Arrest by Proxy (TheNigeriaLawyer)', url: 'https://thenigerialawyer.com/smart-v-idiokita-and-illegality-of-arrest-by-proxy-1/' },
      { label: 'Smart v Idiokita and the Illegality of Arrest by Proxy (ThisDay, 30 June 2026)', url: 'https://www.thisdaylive.com/2026/06/30/smart-v-idiokita-and-the-illegality-of-arrest-by-proxy/' },
      { label: 'Know Your Rights: It’s illegal for police to arrest you in place of another person (TheCable)', url: 'https://www.thecable.ng/?p=572672' },
      { label: 'Lagos Police Detain Father for Six Days (Sahara Reporters, 23 August 2026), allegations', url: 'https://saharareporters.com/2026/08/23/lagos-police-detain-father-six-days-force-daughters-appearance-over-alleged-n9million' },
    ],
  }),
  make({
    id: 'removed-as-director-without-knowing',
    sector: 'corporate',
    category: 'Corporate Law',
    title: 'She Found Out She Had Been Removed as a Director: Why You Should Check Your CAC Records',
    abstract: 'A shareholder-director in Abuja learned through a colleague that she had been taken off her company’s records. A Federal High Court later ruled in her favour. Here is what business owners can learn.',
    content: `What happened:

A woman was a shareholder and director of an energy company. In 2020, another director told her that she was no longer a director. When she looked into it, she found that forms had been filed with the Corporate Affairs Commission (CAC) on 25 March 2020 removing her as a director and as a shareholder. She says she knew nothing about it and had not agreed to it.

She went to the Federal High Court in Abuja at the end of 2021. The company and the other parties named in the case did not turn up to defend it. On 20 March 2025, the court ruled in her favour. It restored her as a director and shareholder, and ordered the company and others to pay her ₦300 million in damages. The court was reported to have found a breach of the duties owed to her and a disregard of the proper process.

From the first discovery to the judgment took about five years. Her case shows that the records at the CAC can change without a shareholder’s knowledge, and that fixing them can be slow.

What the law says:

Under the Companies and Allied Matters Act 2020 (CAMA), a company can remove a director, but it must follow the procedure: the usual route is a shareholders’ resolution with proper notice to the director concerned (section 288). Changes in directors and shareholders must also be filed with the CAC. A filing at the Commission does not by itself make a removal valid if the legal process behind it was not followed.

CAMA also protects members from conduct that is unfairly prejudicial or oppressive, and directors owe duties of good faith to the company.

What could have been done:

Before it happened:

1. Search your company’s record at the CAC regularly, at least a few times a year, and after any dispute among owners. A search shows who is registered as a director and shareholder.
2. Keep your own copies of the incorporation documents, the register of members, share certificates and board minutes.
3. Have a written shareholders’ agreement that says how directors can be appointed or removed and how shares can be transferred.
4. Ask that your company secretary or filing agent informs all directors whenever anything is filed, and keep control of the login or authorisation used for filings.

After finding out:

1. Get certified true copies of everything filed at the CAC, so you can see exactly what was submitted and by whom.
2. Write to the company and the CAC, stating that you did not consent and asking for the records to be corrected.
3. Act quickly. Where shares or company property are at risk, a lawyer can ask the court for urgent orders to stop further changes while the case is heard.
4. Do not ignore the court process. If the other side does not appear, as happened here, the court can still decide the case on the evidence put before it, so prepare and present yours properly.

If you suspect this is happening to you:

Do not wait. Run a CAC search today, keep every message and document, and speak to a lawyer who handles company disputes.`,
    laws: [
      'Companies and Allied Matters Act 2020, including section 288 (removal of directors) and the provisions on filing changes with the CAC',
      'CAMA 2020 protections for members against unfairly prejudicial or oppressive conduct',
      'Corporate Affairs Commission filing rules and forms',
    ],
    sources: [
      { label: 'Court reinstates shareholder-director and awards ₦300m damages (Premium Times via AllAfrica, 29 October 2025), suit FHC/ABJ/CS/1652/2021', url: 'https://allafrica.com/stories/202510290405.html' },
    ],
  }),
  make({
    id: 'tenant-harassed-and-police-used-ogun',
    sector: 'civil',
    category: 'Civil Law and Tenancy',
    title: 'Threatened With Police Over a Tenancy Dispute: What an Ogun Court Said',
    abstract: 'A tenant in Ogun State said her landlord used harassment and the police to pressure her in what was a civil dispute. In November 2026 a High Court awarded her damages and an apology.',
    content: `What happened:

A tenant in Ogun State complained that her landlord harassed and intimidated her during a dispute over her tenancy, and that police officers were used to pressure her. A dispute between a landlord and a tenant is a civil matter, to be settled under the tenancy agreement and the law.

After she complained, the state Attorney-General directed the Citizens’ Rights Department of the Ogun State Ministry of Justice to take up her case. On 26 November 2026, the High Court in Abeokuta (suit AB/97/2026) ruled in her favour, finding that her fundamental rights had been violated. It awarded her ₦750,000 in damages and ₦50,000 in costs, and ordered the landlord to give her a written apology within 21 days.

The sum is modest. But the reasons are important: a landlord who wants a tenant out cannot choose his own methods.

What the law says:

A landlord who wants possession must follow the legal process. In general that means giving the right written notice for the type of tenancy (the period depends on whether the tenancy runs weekly, monthly, yearly and so on, and on the law of the state), then going to court for an order for possession, and only then using the court’s officers to enforce it. Forcing a tenant out, changing locks or throwing out belongings without a court order is a self-help eviction, and the Supreme Court has held landlords liable in trespass for doing so.

Police should not be used to settle civil disputes. Section 8(2) of the Administration of Criminal Justice Act 2015 says a person should not be arrested merely on a civil wrong or a breach of contract, and the Police Act 2020 (section 32(2)) says the same. Unpaid rent or a disagreement over a tenancy is a civil matter.

The Constitution protects dignity (section 34) and personal liberty (section 35), and gives the courts power to award compensation for breaches (section 46).

What could have been done:

If you are the tenant:

1. Keep your tenancy agreement, rent receipts and every notice. Take photographs and keep messages.
2. Pay rent when due and keep proof. Rent arrears are a lawful ground for a landlord to start a case, so do not give him one.
3. Do not sign anything under pressure, and do not leave simply because you are threatened.
4. If police invite you, ask what the complaint is, tell them it is a tenancy matter, and ask for the complaint in writing. Take a lawyer with you.
5. Seek help early. As this case shows, state Ministry of Justice citizens’ rights offices and public defender schemes can act for people who cannot afford a lawyer.

If you are the landlord:

1. Serve the correct written notices for your type of tenancy.
2. If the tenant does not leave, file for recovery of possession and let the court’s officers enforce the order.
3. For unpaid rent, claim the arrears in court. Do not bring in the police.

If this happens to you:

Document everything, stay calm, and speak to a lawyer. A lawful route exists for both sides, and following it protects landlords from damages as well as tenants from harassment.`,
    laws: [
      'State tenancy laws, such as the Lagos State Tenancy Law 2011 (notice and recovery of premises procedures differ by state)',
      'Administration of Criminal Justice Act 2015, section 8(2)',
      'Police Act 2020, section 32(2)',
      'Constitution of the Federal Republic of Nigeria 1999, sections 34, 35 and 46',
    ],
    sources: [
      { label: 'Court awards ₦800,000 against Ogun landlord for harassing tenant (Gazette, 30 November 2026), suit AB/97/2026', url: 'https://gazettengr.com/?p=521078' },
      { label: 'Ogun court awards tenant ₦800,000, orders landlord to apologise (The Guardian)', url: 'https://guardian.ng/news/nigeria/metro/ogun-court-awards-tenant-n800000-orders-landlord-to-apologise/' },
      { label: 'Court orders Ogun landlord to pay tenant for harassment and misuse of police (TheNigeriaLawyer)', url: 'https://thenigerialawyer.com/?p=479892' },
      { label: 'Ogun Justice Ministry condemns use of police in civil disputes (AllAfrica, 19 February 2026)', url: 'https://allafrica.com/stories/202602190186.html' },
    ],
  }),
  make({
    id: 'plots-sold-with-forged-documents-abuja',
    sector: 'property',
    category: 'Property Law',
    title: 'Paid for Two Plots in Abuja, Got Forged Papers: How to Check Before You Pay',
    abstract: 'A man who sold plots of land in Abuja was convicted of fraud and forgery after a buyer who wanted a refund went to the EFCC. The case is a reminder of what to verify before paying for land.',
    content: `What happened:

A staff member of the Federal Capital Development Authority (FCDA) offered two plots of land in the Kubwa district of Abuja to his neighbour and fellow church member. According to the prosecution, he used his position at the FCDA to persuade the buyer that the plots were genuine, and presented two conveyance documents as proof of title. The buyer paid for the plots, which were never delivered.

The Economic and Financial Crimes Commission (EFCC) brought the case in March 2021. It began with three charges of obtaining money by false pretences, and two charges of using forged documents as genuine were added later. On 28 October 2026, the FCT High Court found the man guilty on all five counts. It sentenced him to seven years on each of the first three counts and two years on each of the others. Some headlines reported 25 years, which adds the sentences together, but reports say the terms run at the same time, so seven years is the longest he will serve.

The trial took more than five years. A conviction does not by itself return the buyer’s money.

What the law says:

Under the Land Use Act 1978, a transfer of land held under a statutory right of occupancy generally needs the approval of the Governor (the FCT authorities in Abuja) to be valid. A buyer who pays for land without that approval, or without a genuine title, is at risk.

Obtaining money by false pretences and using forged documents are crimes. The Advance Fee Fraud Act 2006 and the penal laws that apply in the area also cover such conduct. A buyer can also bring a civil claim to recover money paid.

What could have been done:

Before paying:

1. Do not treat the seller’s job or reputation as proof of title. Someone who works in a land office is not thereby the owner of the plot.
2. Ask to see the original title documents, such as the allocation, certificate of occupancy or registered deed, and check them at the official land registry yourself (in Abuja, through the FCT land records; in Lagos, the Lagos land registry). Do not rely on photocopies.
3. Get a survey plan and have it verified. Check whether the land is affected by any government acquisition, charge or court case.
4. Confirm that the seller has authority to sell and that any required consent is in place or will be obtained.
5. Have a lawyer review everything before you pay anything.
6. Pay only by traceable bank transfer to an account in the seller’s name, or through your lawyer, never in cash. Get a signed agreement and a receipt.

If you have already been defrauded:

1. Gather all documents, receipts, messages and bank records.
2. Send a written demand for a refund through a lawyer.
3. Report to the police or the EFCC with your evidence.
4. Consider a civil claim to recover the money in parallel. Criminal cases can take years and a conviction does not automatically bring your money back.

If you are about to buy land:

Slow down. Fraud works on trust and urgency. A careful check before payment is cheaper than any case afterwards.`,
    laws: [
      'Land Use Act 1978 (including the consent requirement for transfers)',
      'Advance Fee Fraud Act 2006',
      'Penal laws on cheating and forgery that apply in the place of the offence',
      'State and FCT land registration rules',
    ],
    sources: [
      { label: 'Court sentences FCDA official to 7 years over land racketeering (Nairametrics, 29 October 2026)', url: 'https://nairametrics.com/2026/10/29/court-sentences-fcda-official-to-7-years-imprisonment-over-land-racketeering/' },
      { label: 'Court jails FCDA official seven years for defrauding land buyer (Premium Times)', url: 'https://www.premiumtimesng.com/regional/north-central/921471-court-jails-fcda-official-seven-years-for-defrauding-land-buyer.html' },
      { label: 'FCDA staff convicted over sale of two Kubwa plots, Justice A.O. Musa, 28 October 2026 (TheNigeriaLawyer)', url: 'https://thenigerialawyer.com/?p=476299' },
      { label: 'FCT court jails FCDA employee for defrauding neighbour in failed land deal (Gazette)', url: 'https://gazettengr.com/fct-court-jails-fcda-employee-kingsley-eselebor-for-defrauding-neighbour-in-failed-land-deal/' },
      { label: 'Court jails FCDA staff for land fraud, sentences to run concurrently (Leadership)', url: 'https://leadership.ng/court-jails-fcda-staff-kingsley-eselebor-25-years-for-land-fraud/' },
    ],
  }),
  make({
    id: 'recording-deal-court-ruling-nigeria',
    sector: 'entertainment',
    category: 'Entertainment Law',
    title: 'A Recording Deal Signed in 2016, a Court Ruling in 2026: What Artists and Labels Can Learn',
    abstract: 'A Nigerian recording artist and his former label spent about a decade in disputes. In July 2026 an Abuja court held the artist to his contract and awarded the label ₦319 million. The lessons apply to anyone signing a deal.',
    content: `What happened:

A Nigerian recording artist and a record label signed a recording agreement in 2016. The label went to court in May 2016, accusing the artist of breaching it after he tried to end it, and obtained interim orders restraining him from recording and performing outside the deal. Over the following years there were further court orders in both directions. The dispute continued for about ten years.

On 16 July 2026, a judge of the High Court of the Federal Capital Territory in Abuja gave the ruling in the main case. According to news reports of the court’s order, the judge held that the agreement was valid and had not been ended in the way the agreement itself required, and that the artist had breached several of its terms, including by trying to register his professional names as trademarks after assigning related licensing rights to the label. The court ordered him to deliver master recordings for one album and to pay about ₦266.7 million for the label’s unrecovered investment and expenses, plus ₦50 million in general damages and ₦3 million in costs, with 10% yearly interest on the judgment sums. In total that is about ₦319 million.

We are not saying who is right. The artist has publicly disagreed with how the label has described the ruling, and it may be appealed. What matters is the pattern: a contract signed early in a career can shape that career, and its finances, for a decade.

What the law says:

A recording agreement is a contract. If it is valid, courts in Nigeria will generally enforce it as written, including exclusivity, how long it lasts, and how the label recoups what it spent. The Copyright Act 2022 sets out who owns music and sound recordings and how rights can be transferred, and transfers of rights are normally required to be in writing.

What could have been done:

Before signing:

1. Get independent legal advice. A lawyer who is not connected to the label should read the contract before you sign it.
2. Understand recoupment. Ask what costs the label can recover from your earnings (advances, recording, video, marketing, tour support) and whether they can be mixed across projects.
3. Check how long it lasts. Look at the term, any options for the label to extend, and whether exclusivity covers all your work or only some.
4. Settle who owns the master recordings, the songs and your stage name, and what happens to them if the deal ends. Do not try to register your professional name as a trademark without checking what your contract says.
5. Look for audit rights. You should be able to see regular accounting statements and check them.
6. Look at how the deal can be ended. What counts as a breach, whether there is a chance to fix it, and what happens to money still owing.
7. Include a dispute clause such as mediation or arbitration, which is often faster and cheaper than years of court cases.

If a dispute starts:

1. Keep all emails, statements and receipts.
2. Do not breach exclusivity by working with another party without advice.
3. Try mediation early. Disputes tend to get more expensive the longer they run.

For labels:

Keep clear records of every spend and send accounting statements on time. A label that cannot show what it invested will struggle to recover it.`,
    laws: [
      'Copyright Act 2022 (ownership and transfer of rights in music and sound recordings)',
      'The law of contract, including enforcement and termination of agreements',
      'Court rules on interim injunctions and on arbitration and mediation',
    ],
    sources: [
      { label: 'Court orders artist to pay label ₦319m, order dated 16 July 2026 (Leadership)', url: 'https://leadership.ng/court-orders-runtown-to-pay-eric-many-entertainment-%e2%82%a6319m/' },
      { label: 'Court rules artist must honour 2016 record deal (Legit.ng)', url: 'https://www.legit.ng/entertainment/celebrities/1722120-court-rules-runtown-orders-singer-honour-2016-record-deal/' },
      { label: 'Court declares artist remains bound by 2016 recording agreement (TheNigeriaLawyer)', url: 'https://thenigerialawyer.com/?p=467394' },
      { label: 'How a record deal became a 10-year legal war (Within Nigeria, 31 July 2026)', url: 'https://www.withinnigeria.com/2026/07/31/runtown-eric-many-how-a-record-deal-became-a-10-year-legal-war-of-court-orders-accusations-and-music-rights/' },
      { label: 'Explainer on how labels recoup advances and expenses (BusinessDay)', url: 'https://businessday.ng/?p=1196005' },
    ],
  }),
  make({
    id: 'small-business-brand-name-trademark-lagos',
    sector: 'ip',
    category: 'Intellectual Property',
    title: 'A Lagos Eatery Owner Lost a Brand Fight: Why the Date You Register Your Trademark Matters',
    abstract: 'A small business owner sued a bank for using a name like his eatery’s. He lost, partly because of dates. The case is a warning to register brand names early.',
    content: `What happened:

The owner of a Lagos eatery had applied to register a trademark for his eatery’s name, an everyday slang phrase. A commercial bank then used a very similar phrase to promote an eat-and-drink festival. He sued in the Federal High Court in Lagos (suit FHC/L/CS/332/2022), claiming trademark infringement and passing off.

On 9 December 2024 the court dismissed his case. As reported in a law firm’s commentary on the judgment, the reasons included dates and documents. The bank had registered its own similar mark on 11 February 2020, in the class for entertainment services, while his was in the class for food and drink services. His certificate showed an effective date of 16 July 2020, later than the bank’s registration, although he argued that the date should go back to his earlier application in 2017. He did not produce evidence that the Registry had formally notified him that his application was accepted, and the bank argued that he had let the application lapse. The court also observed that the phrase is common in everyday Nigerian speech and has no real distinctiveness.

Some lawyers have questioned the court’s approach to the date, because the Trade Marks Act treats the date of application as the date of registration. So the decision may not be the last word. But it shows how a small business can lose a brand dispute with a larger one, and how much turns on paperwork.

What the law says:

The Trade Marks Act gives the owner of a registered trademark the exclusive right to use it for the goods or services it covers, and the right to sue for infringement. Nigerian law also protects unregistered brands through passing off, but there the owner must prove reputation, which is harder.

Trademarks are registered in classes of goods and services. A mark registered for food service does not automatically protect the same name in other classes such as entertainment.

What could have been done:

1. Apply early. Search for conflicts and file your trademark application before you launch, advertise or build a following, not after.
2. Choose a distinctive name. Invented or unusual words are easier to protect than common phrases and slang.
3. Search first. A trademark search before you commit to a name shows whether someone else already has it.
4. Cover the right classes. Think about every area you may operate in, such as food, retail, events or entertainment, and register in each.
5. Keep proof of first use. Dated menus, invoices, adverts, photographs and social media posts show when and how you built your reputation.
6. Keep every document the Registry sends you, especially the notification that your application has been accepted, and follow up if it goes quiet. An application that seems to stall can be treated as abandoned, and a missing document can cost you the argument about dates.
7. Watch the registry for similar marks. If a competitor applies for a similar name, you may be able to object within the opposition period after it is advertised.

If you think someone is copying your brand:

Collect evidence of your use and theirs, with dates, and speak to a trademark lawyer before you send any letters or sue. The dates may decide the outcome.`,
    laws: [
      'Trade Marks Act (rights of the registered owner; classification of goods and services)',
      'The common law of passing off (protection of unregistered goodwill)',
      'Trademark Registry procedures, including opposition',
    ],
    sources: [
      { label: 'Commentary on Azaino v Sterling Bank Plc, FHC/L/CS/332/2022 (Banwo & Ighodalo, October 2025)', url: 'https://www.banwo-ighodalo.com/?p=26232' },
      { label: 'Same commentary on Mondaq (15 October 2025)', url: 'https://webiis08.mondaq.com/nigeria/trademark/1689968/trademark-enforcement-in-nigeria-commentary-on-the-decision-of-the-federal-high-court-in-suit-no-fhclcs3322022-elo-othuke-azaino-v-sterling-bank-plc' },
      { label: 'The Privatisation of Culture: a legal challenge to the Detty December trademark (Mondaq), noting the court’s finding on the phrase', url: 'https://www.mondaq.com/nigeria/trademark/1720792/the-privatisation-of-culture-a-legal-challenge-to-the-detty-december-trademark' },
    ],
  }),
  make({
    id: 'will-in-the-bank-estate-dispute-lagos',
    sector: 'estates',
    category: 'Wills and Probate',
    title: 'The Will in the Bank: How One Lagos Family Ended Up in Court Over a Father’s Estate',
    abstract: 'A man’s son says his father left a will in a bank in 2006. Three years later the court granted letters of administration as if there were no will. The dispute is still going. What can families do differently?',
    content: `What happened:

A senior bank manager in Lagos died in 2006. According to a report in ThisDay in December 2025, one of his sons says that his father had made a will and left it with a bank in January 2006.

In 2009, the court granted letters of administration, which is the kind of grant used when someone dies without a will. The estate was administered on that basis, and properties were shared among family members. The son says that the will was found later. When an attempt was made to read the will at the probate registry, objections were raised, including claims by some that it was forged.

This is one family’s account, and some of what is reported is disputed. No court has finally decided it. We tell it because the problems it describes are very common: a will that cannot be found when it is needed, relatives who did not know it existed, and a grant made without it.

What the law says:

In Lagos, the Wills Law 2015 requires a will to be in writing, signed by the person making it in the presence of two witnesses, who also sign in the person’s presence. A will can be placed with the Probate Registry for safe keeping.

Where there is no valid will, the Administration of Estate Law 2015 sets out who is entitled to the estate and who may apply for letters of administration. Where there is a will, an executor applies for probate. A person who believes a grant is wrong or that a will exists may challenge it, and a court can revoke a grant in appropriate cases.

What could have been done:

If you are making a will:

1. Have it written properly and signed in front of two independent witnesses. A person who benefits under the will should not be a witness, because that can cost them their gift.
2. Deposit the original with the Probate Registry, or give it to a lawyer to keep safe. Do not leave the only copy where nobody knows to look.
3. Tell your executor, and ideally a family member, where the will is kept.
4. Name executors who are willing and capable, and a back-up in case one cannot act.
5. Update the will after major life events, such as marriage, a new child or a purchase of property.

If a relative has died:

1. Before applying for letters of administration, check carefully whether a will exists. Ask the family, the person’s lawyer, their bank and the Probate Registry.
2. If you suspect a will exists or an application is wrong, a lawyer can file a caveat to stop a grant being made while the issue is looked at.
3. Be open with the court about everyone who may be entitled. Hiding something is likely to cause trouble later.
4. Keep documents safe and avoid selling or sharing out property until the legal position is clear.

If your family is in dispute:

Talk to a lawyer early. Mediation among relatives, with proper legal advice, can save years and a great deal of money.`,
    laws: [
      'Lagos State Wills Law 2015 (formalities, including section 4)',
      'Lagos State Administration of Estate Law 2015 (distribution on intestacy; letters of administration)',
      'Wills Act 1837 (applicable in some states) and equivalent state wills laws',
      'Probate registry rules, including caveats',
    ],
    sources: [
      { label: 'Family dispute over estate stalls reading of will (ThisDay via AllAfrica, December 2025), allegations disputed', url: 'https://allafrica.com/stories/202512230066.html' },
    ],
  }),
  make({
    id: 'record-data-protection-fine-nigeria',
    sector: 'data-privacy',
    category: 'Data Protection',
    title: '₦766 Million for Getting Data Privacy Wrong: What a Big Fine Teaches Every Nigerian Business',
    abstract: 'Nigeria’s data protection regulator fined a major company ₦766 million after an investigation into how it handled customers’ personal data. Small businesses are not exempt from the same law.',
    content: `What happened:

The Nigeria Data Protection Commission (NDPC) began investigating a large pay-TV company in the second quarter of 2024, after suspected breaches of subscribers’ privacy rights and the transfer of Nigerians’ personal data out of the country. On 6 July 2025 the regulator announced a fine of ₦766,242,500.

According to the NDPC’s statement, it found that the company had violated the privacy rights of subscribers, and of friends of subscribers who were not themselves customers, and that it had made cross-border transfers of personal data that were not lawful. The Commission described the data practices as intrusive, unfair and disproportionate. It also said the steps the company took in response were unsatisfactory, and the fine was imposed for want of cooperation. In addition, it ordered a wider investigation of all the company’s data collection outlets nationwide.

These are the regulator’s findings as reported. A few weeks later, in August 2025, the NDPC announced that it was investigating 1,369 organisations for compliance, which shows that enforcement is not limited to one company.

What the law says:

The Nigeria Data Protection Act 2023 applies to anyone who collects or uses personal data of people in Nigeria. This covers small businesses, schools, clinics, shops and online sellers as well as large companies. Key duties include having a lawful basis for using data, telling people clearly how it is used, collecting only what you need, keeping it secure, and following rules before sending it abroad.

Where a breach puts people at risk, the Act requires the company to notify the NDPC within 72 hours of becoming aware of it. Penalties can be significant: for larger organisations that handle a lot of data, up to the higher of ₦10 million or 2% of annual gross revenue, and for others, up to the higher of ₦2 million or 2%.

What could have been done:

1. Know what data you hold. List what personal data you collect, why, where it is stored and who sees it.
2. Have a lawful basis. For each use, such as marketing, be able to say why you may do it. Consent must be real and recorded.
3. Publish a clear privacy notice that says what you collect and why, and how people can ask to see or delete their data.
4. Collect less. Do not ask for information you do not need.
5. Protect it. Use strong passwords, restrict access, and train staff.
6. Control transfers abroad. Before sending data outside Nigeria, such as to a foreign cloud provider, check that the law’s conditions are met.
7. Prepare a breach plan. Know who decides, and how you will notify the NDPC within 72 hours and the affected people where needed.
8. Appoint someone responsible for data protection, and if you handle large amounts of data, check whether you must register and file annual compliance returns.
9. Cooperate. When the regulator writes to you, reply fully and on time. The investigation in this case was affected by the quality of the company’s answers.

If you have received a notice from the NDPC:

Do not ignore it. Collect your records and get legal advice before you reply.`,
    laws: [
      'Nigeria Data Protection Act 2023 (lawful processing, cross-border transfers, breach notification, penalties)',
      'Regulations and directives of the Nigeria Data Protection Commission',
      'Constitution of the Federal Republic of Nigeria 1999, section 37 (privacy)',
    ],
    sources: [
      { label: 'NDPC fines MultiChoice Nigeria ₦766.2 million for violating NDP Act (Nairametrics, 6 July 2025)', url: 'https://nairametrics.com/2025/07/06/ndpc-fines-multichoice-nigeria-n766-2-million-for-violating-ndp-act/' },
      { label: 'Nigerian agency fines MultiChoice 766 million naira (Reuters, via Yahoo News)', url: 'https://www.yahoo.com/news/nigerian-agency-fines-multichoice-766-081751366.html' },
      { label: 'NDPC fines MultiChoice ₦766m for data privacy violations (Vanguard)', url: 'https://www.vanguardngr.com/2025/07/ndpc-fines-multichoice-₦766m-for-data-privacy-violations/' },
      { label: 'Nigerian commission fines MultiChoice over privacy breaches (APA News)', url: 'https://apanews.net/nigerian-commission-fines-multichoice-over-n766m-over-privacy-breaches/' },
      { label: 'Nigerians’ data at risk as NDPC probes 1,369 firms (Daily Trust)', url: 'https://dailytrust.com/nigerians-data-at-risk-as-ndpc-probes-1369-firms-over-breach/' },
    ],
  }),
  make({
    id: 'mother-maintenance-without-divorce-supreme-court',
    sector: 'family',
    category: 'Family Law',
    title: 'Nineteen Years for Her Children’s School Fees: You Do Not Need a Divorce to Claim Maintenance',
    abstract: 'In 2006 a Lagos mother sued her husband for her children’s upkeep without asking for a divorce. In July 2025 the Supreme Court said she was entitled to do so.',
    content: `What happened:

On 9 June 2006, a woman and her two young children filed a case against her husband in the Lagos High Court. They asked the court to order him to pay for their maintenance, education and welfare. She did not ask for a divorce. The marriage was continuing.

The husband objected. He argued that because they were married, any claim for support had to be brought as part of a divorce petition under the Matrimonial Causes Act. The Court of Appeal agreed with him. The family appealed again.

On 4 July 2025, the Supreme Court gave its decision, nearly nineteen years after the case began. It ruled that the wife and children were entitled to bring a separate claim for maintenance, education and welfare without a divorce petition, relying on the Constitution and the Child’s Rights Act.

The decision has been widely welcomed by family lawyers. It also shows how long a family can wait: many of the children who needed school fees in 2006 would have been adults by the time the highest court ruled.

What the law says:

The Child’s Rights Act 2003, which many states have adopted, makes the best interests of the child the first consideration in any decision about a child, and places duties on parents to care for and support their children. The Matrimonial Causes Act deals with divorce and with maintenance and custody in that context, but the Supreme Court has now made clear that it is not the only route.

A divorce petition for a statutory marriage generally cannot be filed in the first two years of the marriage without the court’s permission.

What could have been done:

1. Do not wait. If a spouse stops supporting the children, speak to a lawyer early rather than hoping it will resolve.
2. Keep records. Save receipts for school fees, rent, medical bills and food, and evidence of the other parent’s income and lifestyle.
3. Try a settlement first. A lawyer’s letter, or mediation, can sometimes secure an agreement without a long case. Write down what is agreed.
4. Ask the court for interim orders. Where a case will take time, a lawyer can ask the court to order temporary support while it is decided, so that children are not left without help for years.
5. Choose the right action. This Supreme Court decision means that a spouse and children can start a claim for maintenance directly, without going for divorce, if that is what they want.
6. Look at the other protections. If there is violence, state and federal laws on domestic violence also provide remedies.

If you are in this situation:

Get advice before you act. Each family is different, and what to ask the court for depends on your circumstances, including the children’s ages and needs, and your safety.`,
    laws: [
      'Child’s Rights Act 2003 and state child rights laws (best interests of the child; parental duties)',
      'Matrimonial Causes Act (maintenance and custody in divorce proceedings)',
      'Constitution of the Federal Republic of Nigeria 1999',
      'Ugbah v Ugbah (Supreme Court, 4 July 2025), SC/334/2008',
    ],
    sources: [
      { label: 'Marriage need not end before maintenance claim, Supreme Court rules (TheNigeriaLawyer)', url: 'https://thenigerialawyer.com/marriage-need-not-end-before-maintenance-claim-supreme-court-rules-wives-children-entitled-to-support-under-law' },
      { label: 'Case review: Ugbah & Ors v Ugbah (Legal500, December 2026)', url: 'https://www.legal500.com/intelligence/nigeria/family-and-matrimonial/case-review-of-mrs-veronica-nneka-ugbah-and-ors-v-mr-patrick-iwebunor-ugbah-2025-suit-no-lpelr-81732-sc' },
      { label: 'Commencing Action for Maintenance, Welfare and Education Without Divorce Petition (ThisDay, 26 May 2026)', url: 'https://www.thisdaylive.com/2026/05/26/commencing-action-for-maintenance-welfare-and-education-without-divorce-petition/' },
      { label: 'Redefining Spousal and Child Maintenance Jurisprudence in Nigeria (Mondaq)', url: 'https://www.mondaq.com/nigeria/divorce/1834560/redefining-spousal-and-child-maintenance-jurisprudence-in-nigeria' },
    ],
  }),
  make({
    id: 'journalist-beaten-and-detained-ecowas-court',
    sector: 'human-rights',
    category: 'Human Rights',
    title: 'Beaten and Detained While Covering a Protest: How a Nigerian Journalist Won at the ECOWAS Court',
    abstract: 'A journalist arrested and assaulted by police while reporting on a protest in Abuja took Nigeria to the ECOWAS Court. In June 2026 the court found his rights had been violated and awarded him ₦10 million.',
    content: `What happened:

On 1 August 2024, a Nigerian journalist was covering a protest in Abuja when he was arrested by police. He says he was assaulted and held. He had asked for ₦500 million in compensation.

He took Nigeria to the Court of Justice of the Economic Community of West African States (the ECOWAS Court). On 22 June 2026 the court decided in his favour. It found that Nigeria had violated his right to freedom of expression, his right to liberty and his right to dignity, and it ordered the State to pay him ₦10 million. The court said that Nigeria had not shown a lawful reason for the restrictions on him.

One of his claims did not succeed. He also alleged a violation of his right to privacy, but the court found the evidence he offered for that claim was not sufficient. The lesson is practical: a good claim can still fail without proof.

What the law says:

The Constitution protects dignity (section 34), personal liberty (section 35), freedom of expression and the press (section 39) and freedom of assembly (section 40). The African Charter on Human and Peoples’ Rights, which forms part of Nigerian law through the African Charter (Ratification and Enforcement) Act, protects the same rights. Anyone whose rights are violated can go to the High Court under the Fundamental Rights (Enforcement Procedure) Rules 2009.

The ECOWAS Court is an alternative. Individuals can take a member state to it for human rights violations. As a matter of the court’s own case law, you are generally not required to go through the national courts first, but the same case cannot be before it and another international body at once.

What could have been done:

Before and during a protest or reporting assignment:

1. Carry identification. Journalists should carry press identification and tell colleagues or an editor where they will be.
2. Record what happens. Photographs, video and notes of times, places and officers’ names or numbers can become the most important evidence.
3. Have a lawyer’s number ready and share it with a colleague or family member.

If you are arrested or hurt:

1. Say clearly who you are, and ask why you are being held. You must be told the reason.
2. Ask for medical attention, and get a medical report as soon as you can. Keep it.
3. Write down everything as soon as possible, with dates and times, and the names of witnesses.
4. Ask a lawyer to demand your release and to preserve evidence such as CCTV or phone records.

After release:

1. Choose your forum with a lawyer. A fundamental rights application in the High Court can be quicker and cheaper, and the ECOWAS Court is available too. Each has different procedures and time limits.
2. Keep your evidence for every claim you make. As the privacy claim in this case shows, a claim without enough proof can fail.
3. Be patient. This case took about two years from the incident to the judgment.

If this happens to you:

You have rights even in custody and at a protest. Stay calm, document everything, and contact a lawyer or a rights group straight away.`,
    laws: [
      'Constitution of the Federal Republic of Nigeria 1999, sections 34, 35, 39, 40 and 46',
      'African Charter on Human and Peoples’ Rights (Ratification and Enforcement) Act',
      'Fundamental Rights (Enforcement Procedure) Rules 2009',
      'Protocol and rules of the ECOWAS Court of Justice on individual access',
    ],
    sources: [
      { label: 'Jide v. Nigeria, ECOWAS Court, 22 June 2026 (Global Freedom of Expression, Columbia University)', url: 'https://globalfreedomofexpression.columbia.edu/cases/jide-v-nigeria/' },
      { label: 'Interview with the journalist about the case (Global Freedom of Expression)', url: 'https://globalfreedomofexpression.columbia.edu/publications/jurisprudence-in-focus-interview-with-journalist-oyekunle-jide-i-wanted-my-case-to-serve-as-a-deterrent-and-prevent-abuses-in-nigeria/' },
    ],
  }),
];

export const getInsight = (slug: string) => INSIGHTS.find((x) => x.id === slug);
