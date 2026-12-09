export type GstKnowledgeSlug =
  | 'what-is-gst-india-registration-returns'
  | 'major-gst-court-cases-orders-india'
  | 'difference-normal-gst-rule-14a-compensation-gst'
  | 'what-is-eway-bill-who-should-generate'
  | 'gst-return-types-gstr1-gstr1a-gstr2a-gstr2b-gstr3b'
  | 'common-gst-return-filing-mistakes'
  | 'what-is-cgst-sgst-igst-india'
  | 'how-gst-tax-is-distributed-state-central'
  | 'what-is-itc-input-tax-credit-rules-india';

export interface KnowledgeTable {
  headers: string[];
  rows: string[][];
}

export interface KnowledgeSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: KnowledgeTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface GstKnowledgePage {
  slug: GstKnowledgeSlug;
  path: `/${GstKnowledgeSlug}`;
  navLabel: string;
  shortLabel: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  subtitle: string;
  readTime: string;
  sections: KnowledgeSection[];
  faqs: Array<{ question: string; answer: string }>;
}

export const GST_KNOWLEDGE_PAGES: GstKnowledgePage[] = [
  {
    slug: 'what-is-gst-india-registration-returns',
    path: '/what-is-gst-india-registration-returns',
    navLabel: 'What is GST, Registration & Returns',
    shortLabel: '1. What is GST',
    metaTitle: 'What is GST in India? Registration Threshold, Return Maintenance & Types',
    metaDescription:
      'Complete guide to Goods and Services Tax (GST) in India: who must register, turnover limits, how to maintain books & invoices, and types of GST returns.',
    kicker: 'GST Fundamentals · India Compliance Guide',
    h1: 'What is GST in India, Who Should Register & How to Maintain GST Returns',
    subtitle:
      'A complete beginner-to-business handbook explaining how India’s Goods and Services Tax works, mandatory registration limits, daily invoice records, and return filing cycles.',
    readTime: '7 min read',
    sections: [
      {
        heading: 'What is Goods and Services Tax (GST) in India?',
        paragraphs: [
          'Goods and Services Tax (GST) is a unified, destination-based indirect tax introduced across India on July 1, 2017. Before GST, businesses had to track and pay multiple overlapping central and state levies—such as Central Excise Duty, Service Tax, State VAT, Central Sales Tax (CST), Entry Tax, and Octroi—each with separate registrations and return portals.',
          'Under GST, almost all domestic sales of goods and services are brought under one common framework governed by the GST Council and administered through the common GST Portal (gst.gov.in). Because GST is a value-added tax, registered businesses collect GST on their sales (output tax) and deduct the GST already paid on business purchases (Input Tax Credit or ITC), paying only the net difference to the government.',
        ],
        callout: {
          title: 'Destination-Based Principle',
          body: 'Unlike old origin-based taxes, GST revenue belongs to the state where the goods or services are finally consumed—not the state where they were manufactured.',
        },
      },
      {
        heading: 'Who Should Register for GST? (Turnover Limits & Mandatory Cases)',
        paragraphs: [
          'Not every small shop or freelancer needs a GSTIN immediately. Registration depends on your Aggregate Annual Turnover (AATO) across all branches sharing the same PAN, as well as specific mandatory categories under Section 24 of the CGST Act:',
        ],
        table: {
          headers: ['Category of Business / Supply', 'Annual Turnover Threshold', 'Notes for Indian Taxpayers'],
          rows: [
            ['Exclusive Supplier of Goods (Most States)', '₹40 Lakh', '₹20 Lakh applies in special category states like Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland, Puducherry, Sikkim, Telangana, Tripura & Uttarakhand'],
            ['Supplier of Services (or Goods + Services)', '₹20 Lakh', '₹10 Lakh limit applies in Manipur, Mizoram, Nagaland & Tripura'],
            ['Inter-State Supply of Goods', 'Mandatory (₹0 threshold)', 'Required from the first rupee if selling physical goods across state lines'],
            ['E-Commerce Sellers & Aggregators', 'Mandatory under Sec 24', 'Required for goods sellers on marketplaces (services up to ₹20L enjoy specific exemptions)'],
            ['Reverse Charge (RCM) & Casual Taxable Persons', 'Mandatory regardless of turnover', 'Includes notified RCM liabilities and temporary exhibition stalls'],
          ],
        },
        bullets: [
          'Voluntary Registration: Even if turnover is under ₹20 Lakh / ₹40 Lakh, many B2B startups and agencies register voluntarily (including via Rule 14A fast-track) because corporate clients prefer vendors who pass on GST Input Tax Credit.',
          'PAN-Based Registration: You need one GSTIN per state or union territory in which you operate a place of business.',
        ],
      },
      {
        heading: 'How to Maintain GST Records & Invoices Properly',
        paragraphs: [
          'Staying compliant after getting your 15-digit GSTIN is straightforward when you maintain consistent weekly and monthly habits rather than scrambling right before due dates:',
        ],
        bullets: [
          'Issue Sequential Rule 46 Tax Invoices: Every taxable sale must carry a unique financial-year serial number (up to 16 characters), seller & buyer GSTIN (for B2B), Place of Supply, HSN/SAC codes, and separate CGST+SGST or IGST amounts.',
          'Separate Sales & Purchases Registers: Keep all issued Tax Invoices, Credit Notes, Debit Notes, and Bills of Supply organized alongside vendor purchase bills.',
          'Reconcile GSTR-2B & IMS Monthly: Before claiming Input Tax Credit in GSTR-3B, verify inside the Invoice Management System (IMS) and Form GSTR-2B that your suppliers have actually uploaded your purchase invoices.',
          'Track E-Way Bills & Payment Proof: For goods consignments above ₹50,000, retain E-Way Bill numbers and ensure vendor invoices are paid within 180 days under Section 16(2) to protect your ITC.',
        ],
      },
      {
        heading: 'Overview of GST Return Types Every Business Should Know',
        paragraphs: [
          'Depending on your registration type and annual turnover, your business files either monthly returns, quarterly returns under the QRMP (Quarterly Return Monthly Payment) scheme, or Composition filings:',
        ],
        bullets: [
          'GSTR-1: Details of all outward sales invoices (monthly by 11th, or quarterly by 13th under QRMP with optional IFF for B2B).',
          'GSTR-3B: Summary self-assessment return where you pay net GST after adjusting ITC (monthly by 20th, or quarterly on 22nd/24th under QRMP).',
          'GSTR-2A & GSTR-2B: Auto-generated inward purchase statements used to verify eligible Input Tax Credit.',
          'CMP-08 & GSTR-4: Simplified quarterly challan and annual return for small Composition Scheme dealers.',
          'GSTR-9 & GSTR-9C: Annual return (mandatory above ₹2 Crore turnover) and self-certified reconciliation statement (above ₹5 Crore turnover).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a small freelancer below ₹20 lakh turnover charge GST?',
        answer:
          'No. Only businesses holding an active GST registration (GSTIN) can legally collect GST from customers. Unregistered freelancers should issue a Normal Bill or receipt without GST.',
      },
      {
        question: 'How long are GST books and invoices required to be preserved?',
        answer:
          'Under Section 36 of the CGST Act, registered taxpayers must retain books of account, tax invoices, credit notes, and return records for 72 months (6 years) from the due date of furnishing the annual return for that year.',
      },
      {
        question: 'What happens if I have zero sales in a month?',
        answer:
          'Even if there are no outward or inward transactions, registered taxpayers must still file Nil GSTR-1 and Nil GSTR-3B returns on time (via portal or SMS) to avoid daily late fees.',
      },
    ],
  },
  {
    slug: 'major-gst-court-cases-orders-india',
    path: '/major-gst-court-cases-orders-india',
    navLabel: 'Major GST Court Cases & Orders',
    shortLabel: '2. Court Cases',
    metaTitle: 'Major GST Court Cases & Supreme Court Orders in India | India GST Bill',
    metaDescription:
      'Summary of landmark Supreme Court and High Court GST judgments in India including Mohit Minerals, Safari Retreats, Filco Trade Centre, VKC Footsteps & Bharti Airtel.',
    kicker: 'Landmark Judicial Precedents · India GST',
    h1: 'Major GST Court Cases & Landmark Supreme Court Orders in India',
    subtitle:
      'Key judgments from the Supreme Court of India and High Courts that reshaped GST Council authority, Input Tax Credit rules, transitional credit, and procedural fairness for businesses.',
    readTime: '8 min read',
    sections: [
      {
        heading: '1. Union of India v. Mohit Minerals Pvt. Ltd. (Supreme Court, May 2022)',
        paragraphs: [
          'In one of the most consequential constitutional rulings since GST began, the Supreme Court examined whether the Central Government could levy IGST under the Reverse Charge Mechanism on ocean freight paid by foreign exporters in Cost-Insurance-Freight (CIF) import contracts—and whether GST Council decisions legally bind Parliament and State Legislatures.',
          'The three-judge bench struck down the extra IGST levy on ocean freight as ultra vires the IGST Act, reasoning that the Indian importer already pays IGST on the composite CIF customs value (which includes freight). Crucially, the Court clarified under Article 279A that GST Council recommendations are persuasive, collaborative guidelines for cooperative federalism—not binding legislative mandates.',
        ],
        bullets: [
          'Relieved importers from double taxation on ocean freight in CIF import contracts.',
          'Clarified that both Parliament and State Legislatures possess simultaneous lawmaking power under Article 246A.',
        ],
      },
      {
        heading: '2. Chief Commissioner of GST v. Safari Retreats Pvt. Ltd. (Supreme Court, Oct 2024)',
        paragraphs: [
          'Section 17(5)(c) and (d) of the CGST Act blocks Input Tax Credit on works contract services and goods/services used to construct immovable property—except when constructed as "plant or machinery." Commercial real estate developers, mall owners, and warehouse operators challenged this blanket restriction when buildings themselves are built solely to earn taxable rental income.',
          'While upholding the constitutional validity of Section 17(5)(c) and (d), the Supreme Court drew a crucial distinction: the phrase "plant or machinery" in Section 17(5)(d) is different from "plant and machinery." Applying a "functionality test," the Court ruled that if a building (such as a specially designed mall, warehouse, or hotel/factory structure) functions as a tool/apparatus essential for supplying taxable leasing services, it may qualify as a "plant" eligible for ITC—subject to case-by-case factual assessment (and subsequent legislative amendments reviewed in Finance Acts).',
        ],
      },
      {
        heading: '3. Union of India v. Filco Trade Centre Pvt. Ltd. (Supreme Court, July 2022)',
        paragraphs: [
          'During India’s transition from VAT, Service Tax, and Excise to GST in 2017, thousands of businesses lost legitimate pre-GST tax credits because GST Portal technical glitches, slow OTPs, or system timeouts blocked submission of Forms TRAN-1 and TRAN-2 before the statutory deadline.',
          'Delivering pan-India relief beyond just the petitioners in court, the Supreme Court directed GSTN to reopen the common portal across India for a special two-month window (later extended Oct–Nov 2022) so all aggrieved taxpayers could file or revise TRAN-1/TRAN-2 claims, subject to verification by tax officers within 90 days.',
        ],
      },
      {
        heading: '4. VKC Footsteps India Pvt. Ltd. & Bharti Airtel Ltd. (Supreme Court, 2021)',
        paragraphs: [
          'Two landmark 2021 Supreme Court verdicts defined strict statutory boundaries for GST refunds and return revisions:',
        ],
        bullets: [
          'Union of India v. VKC Footsteps India Pvt. Ltd. (Sept 2021): Upheld Rule 89(5) restricting inverted duty structure refunds strictly to input goods—excluding input services—holding that refund formulas are matters of legislative policy rather than an automatic constitutional entitlement.',
          'Union of India v. Bharti Airtel Ltd. (Oct 2021): Held that taxpayers cannot unilaterally reopen and rectify past GSTR-3B returns manually for earlier periods outside the statutory adjustment mechanism prescribed in the CGST Act, emphasizing self-assessment responsibility.',
        ],
      },
      {
        heading: '5. Safeguards on Provisional Attachment, Summons & Natural Justice (Radha Krishan Industries & HC Orders)',
        paragraphs: [
          'Across multiple High Courts and the Supreme Court (notably Radha Krishan Industries v. State of Himachal Pradesh, 2021), courts repeatedly held that drastic powers like bank account attachment under Section 83 or GSTIN cancellation cannot be exercised mechanically. Officers must record tangible reasons in writing, supply relied-upon documents, and grant a fair personal hearing before passing adverse adjudication orders.',
        ],
        callout: {
          title: 'Educational Note',
          body: 'Court rulings and subsequent Finance Act amendments evolve over time. Always consult a qualified Chartered Accountant or GST Advocate when relying on a judicial precedent for litigation or refund claims.',
        },
      },
    ],
    faqs: [
      {
        question: 'Are High Court GST orders binding across all states in India?',
        answer:
          'A High Court judgment is binding within that state/union territory and carries persuasive value elsewhere unless stayed or overruled. A Supreme Court of India judgment is binding nationwide under Article 141 of the Constitution.',
      },
      {
        question: 'Can businesses still claim relief under Mohit Minerals if they paid IGST on CIF ocean freight?',
        answer:
          'Affected importers who paid IGST on ocean freight under reverse charge have pursued refund applications subject to statutory limitation periods and unjust enrichment checks.',
      },
    ],
  },
  {
    slug: 'difference-normal-gst-rule-14a-compensation-gst',
    path: '/difference-normal-gst-rule-14a-compensation-gst',
    navLabel: 'Normal GST vs Rule 14A vs Composition / Cess',
    shortLabel: '3. Normal vs 14A vs Comp',
    metaTitle: 'Difference Between Normal GST, Rule 14A & Composition / Compensation GST',
    metaDescription:
      'Clear comparison of Normal Regular GST registration, CBIC Rule 14A simplified fast-track GST registration, Composition Scheme (Section 10), and GST Compensation Cess.',
    kicker: 'GST Registration & Tax Schemes Compared',
    h1: 'Difference Between Normal GST, Rule 14A Registration, Composition Scheme & Compensation GST',
    subtitle:
      'Understand how standard Regular GST compares with CBIC’s fast-track Rule 14A registration scheme, the small-taxpayer Composition Scheme, and GST Compensation Cess.',
    readTime: '7 min read',
    sections: [
      {
        heading: '1. Normal (Regular) GST Registration',
        paragraphs: [
          'Normal or Regular GST registration under Section 22/24 of the CGST Act is the standard framework for most Indian manufacturers, wholesalers, agencies, retailers, and service providers. There is no upper ceiling on annual turnover, inter-state sales are freely permitted, and the business issues full Rule 46 Tax Invoices charging CGST+SGST or IGST.',
          'Regular GST holders can claim full Input Tax Credit (ITC) on eligible business purchases and pass ITC along to their B2B customers. Registration typically undergoes officer scrutiny and Aadhaar/physical verification taking up to 7 to 30 working days depending on risk flags.',
        ],
      },
      {
        heading: '2. Rule 14A Simplified GST Registration Scheme (CBIC Notification 18/2025)',
        paragraphs: [
          'Introduced under Rule 14A of the CGST Rules (effective November 1, 2025), Rule 14A is an optional fast-track registration pathway inside regular GST designed for small businesses, freelancers, and micro-suppliers whose B2B tax volume stays modest.',
        ],
        bullets: [
          'Output Tax Ceiling: Total monthly output tax liability on B2B supplies (CGST + SGST/UTGST + IGST + Cess) must not exceed ₹2,50,000 per month.',
          '3-Day Electronic Approval: With mandatory Aadhaar authentication, registration via Form GST REG-01 is granted electronically within 3 working days without prolonged officer delays.',
          'One Registration per PAN per State: A taxpayer can hold only one Rule 14A registration under a single PAN within a State or Union Territory.',
          'Easy Opt-Out (Form GST REG-32): If your monthly B2B output tax grows past ₹2.5 Lakh, you apply to withdraw from Rule 14A restrictions using Form GST REG-32 after clearing pending returns.',
        ],
      },
      {
        heading: '3. Composition Scheme vs. Compensation Cess (Clearing Common Confusion)',
        paragraphs: [
          'When people ask about "Compensation GST," they are usually referring either to the **Composition Scheme** (for small taxpayers) or **GST Compensation Cess** (an additional levy on luxury/demerit goods). Both work very differently:',
        ],
        bullets: [
          'Composition GST (Section 10): Optional low-compliance scheme for small traders/manufacturers up to ₹1.5 Crore turnover (₹75 Lakh in special states) and small service providers up to ₹50 Lakh. Dealers pay a flat 1% (traders/manufacturers), 5% (restaurants), or 6% (services) tax out of pocket via quarterly CMP-08—they CANNOT collect GST separately on bills, CANNOT issue Tax Invoices (must issue a "Bill of Supply"), and CANNOT claim Input Tax Credit or sell goods inter-state.',
          'GST Compensation Cess: An extra tax levied under the GST (Compensation to States) Act, 2017 over and above the 28% GST rate on specified items such as motor vehicles, SUVs, aerated drinks, coal, and tobacco products to compensate states for revenue transitions.',
        ],
      },
      {
        heading: 'Side-by-Side Comparison Table',
        paragraphs: ['Use this quick comparison to choose the right GST registration path for your business:'],
        table: {
          headers: ['Feature', 'Normal Regular GST', 'Rule 14A (Fast-Track)', 'Composition Scheme'],
          rows: [
            ['Turnover / Tax Limit', 'No upper limit', 'Monthly B2B output tax ≤ ₹2.5 Lakh', 'Turnover ≤ ₹1.5 Cr (₹50L services)'],
            ['Approval Timeline', '7–30 working days', '3 working days (Aadhaar verified)', 'Standard REG-01 / CMP-02'],
            ['Invoice Type Issued', 'GST Tax Invoice', 'GST Tax Invoice', 'Bill of Supply (no tax charged)'],
            ['Input Tax Credit (ITC)', 'Eligible', 'Eligible', 'Not Allowed'],
            ['Inter-State Outward Sales', 'Allowed', 'Allowed (within ₹2.5L B2B tax cap)', 'Not Allowed for goods'],
            ['Return Filing', 'GSTR-1 & GSTR-3B', 'GSTR-1 & GSTR-3B', 'Quarterly CMP-08 + Annual GSTR-4'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Can a Rule 14A registered business charge GST and give ITC to B2B clients?',
        answer:
          'Yes. Rule 14A is a simplified registration route within regular GST—it grants a standard GSTIN so you can issue regular GST Tax Invoices and pass on ITC, as long as monthly B2B output tax stays within ₹2.5 Lakh.',
      },
      {
        question: 'Which bill mode should a Composition Scheme dealer choose in India GST Bill?',
        answer:
          'Composition dealers cannot charge GST separately on customer bills, so they should select Normal Bill mode and set the heading override to "BILL OF SUPPLY" rather than Tax Invoice.',
      },
    ],
  },
  {
    slug: 'what-is-eway-bill-who-should-generate',
    path: '/what-is-eway-bill-who-should-generate',
    navLabel: 'What is E-Way Bill & Rules',
    shortLabel: '4. E-Way Bill',
    metaTitle: 'What is E-Way Bill in GST? Threshold, Validity & Who Should Generate It',
    metaDescription:
      'Complete guide to GST E-Way Bill in India: ₹50,000 consignment rule, Part A & Part B, who must generate it (consignor, consignee, transporter), validity & exemptions.',
    kicker: 'Goods Movement & Logistics Compliance',
    h1: 'What is an E-Way Bill in GST & Who Should Generate It?',
    subtitle:
      'Everything suppliers, buyers, and transporters need to know about Electronic Way Bills (ewaybillgst.gov.in)—thresholds, Part A vs Part B, distance validity, and exemptions.',
    readTime: '6 min read',
    sections: [
      {
        heading: 'What is an E-Way Bill?',
        paragraphs: [
          'An Electronic Way Bill (E-Way Bill) is a mandatory digital movement permit generated on the NIC E-Way Bill Portal (ewaybillgst.gov.in) whenever goods valued above the prescribed limit are transported from one place to another—whether by road, rail (including Metro Rail), air, or vessel.',
          'Each E-Way Bill carries a unique 12-digit E-Way Bill Number (EBN) linked directly to your Tax Invoice, Bill of Supply, or Delivery Challan, giving tax inspection officers instant verification of the consignment without stopping compliant trucks unnecessarily.',
        ],
      },
      {
        heading: 'When is an E-Way Bill Mandatory? (The ₹50,000 Rule)',
        paragraphs: [
          'Under Rule 138 of the CGST Rules, an E-Way Bill must be generated before movement of goods begins whenever the consignment value (invoice value including GST, excluding exempt goods value) exceeds ₹50,000:',
        ],
        bullets: [
          'In relation to a supply (sale of goods within or outside the state).',
          'For reasons other than supply (such as branch stock transfers, job work movement, or goods sent for exhibition/return).',
          'Due to inward supply from an unregistered person.',
          'Mandatory even below ₹50,000 in two specific cases: inter-state movement of goods for job work by a principal to a job worker, and inter-state transport of handicraft goods by exempt dealers.',
        ],
      },
      {
        heading: 'Who Should Generate the E-Way Bill?',
        paragraphs: [
          'An E-Way Bill consists of two sections: Part A (invoice details, GSTINs, HSN code, value, destination PIN) and Part B (transporter ID or vehicle registration number). Responsibility depends on who arranges the transport:',
        ],
        table: {
          headers: ['Scenario', 'Who Generates Part A & Part B', 'Key Rule'],
          rows: [
            ['Registered Supplier transports in own/hired vehicle', 'Registered Supplier (Consignor)', 'Must generate both Part A and Part B before dispatch'],
            ['Registered Buyer picks up in own/hired vehicle', 'Registered Recipient (Consignee)', 'Buyer generates Part A + Part B using supplier invoice details'],
            ['Goods handed to a public Transporter / Courier', 'Supplier fills Part A; Transporter fills Part B', 'Or supplier assigns E-Way Bill number to Transporter ID'],
            ['Unregistered Supplier sells to Registered Buyer', 'Registered Buyer', 'Treated as if recipient is causing movement of goods'],
            ['E-Commerce Operator / Courier Agency', 'E-Commerce Operator or Courier (if authorized)', 'When goods move via marketplace logistics'],
          ],
        },
      },
      {
        heading: 'E-Way Bill Validity Period & Common Exemptions',
        paragraphs: [
          'Validity starts from the date and time Part B is updated and is calculated based on distance:',
        ],
        bullets: [
          'Normal Cargo: 1 day for up to 200 km, plus 1 additional day for every extra 200 km (or part thereof).',
          'Over-Dimensional Cargo (ODC) / Multimodal ship movement: 1 day for every 20 km (or part thereof).',
          'Key Exemptions (No E-Way Bill Needed): Pure services with no physical goods, goods transported by non-motorized conveyance (e.g., handcart), exempted/zero-rated items specified under Rule 138(14) (LPG domestic, kerosene, jewellery/gold, currency), and transit cargo to/from Nepal or Bhutan.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is an E-Way Bill required if I only provide consulting or IT services?',
        answer:
          'No. E-Way Bills apply strictly to the physical movement of goods. Pure service invoices (SAC codes) never require an E-Way Bill.',
      },
      {
        question: 'Do I need Part B if goods are moved less than 50 km to a transporter godown?',
        answer:
          'For intra-state movement up to 50 km between the consignor’s business and the transporter’s place of business (or from transporter to consignee), Part A is required while Part B vehicle details are optional.',
      },
    ],
  },
  {
    slug: 'gst-return-types-gstr1-gstr1a-gstr2a-gstr2b-gstr3b',
    path: '/gst-return-types-gstr1-gstr1a-gstr2a-gstr2b-gstr3b',
    navLabel: 'Types of GST Returns (1, 1A, 2A, 2B, 3B)',
    shortLabel: '5. Return Types',
    metaTitle: 'Types of GST Returns: Monthly, Quarterly, GSTR-1, 1A, 2A, 2B, 3B & 3A',
    metaDescription:
      'Understand all Indian GST return types: Monthly vs Quarterly (QRMP), GSTR-1, GSTR-1A, GSTR-2A, GSTR-2B, GSTR-3B, CMP-08, plus what GSTR-3A and 1B searches mean.',
    kicker: 'GST Returns Explained · Monthly & Quarterly',
    h1: 'Types of GST Returns in India: Monthly, Quarterly, GSTR-1, 1A, 2A, 2B, 3B & 3A',
    subtitle:
      'A clear breakdown of every GST return and statement on gst.gov.in—including filing schedules, QRMP quarterly options, and commonly confused form names like 1A, 1B, and 3A.',
    readTime: '8 min read',
    sections: [
      {
        heading: 'Monthly vs. Quarterly (QRMP) Filing Schedules',
        paragraphs: [
          'Regular GST taxpayers choose between standard Monthly filing and the Quarterly Return Monthly Payment (QRMP) scheme depending on turnover:',
        ],
        bullets: [
          'Monthly Taxpayers (Turnover above ₹5 Crore, or opted in): File GSTR-1 by the 11th of the next month and pay taxes + file GSTR-3B by the 20th of the next month.',
          'Quarterly Taxpayers under QRMP (Turnover up to ₹5 Crore): File GSTR-1 and GSTR-3B once every quarter (13th and 22nd/24th of the month after the quarter), while paying estimated tax monthly via PMT-06 challan in Months 1 and 2 and optionally uploading B2B bills via the Invoice Furnishing Facility (IFF).',
          'Composition Taxpayers: Pay fixed turnover tax quarterly using Form CMP-08 (18th after quarter) and file an annual Form GSTR-4 (by June 30).',
        ],
      },
      {
        heading: 'Outward Sales Returns: GSTR-1, GSTR-1A (and Why People Search "1B")',
        paragraphs: [
          'Outward supply reporting records every Tax Invoice, Credit Note, and B2C sale your business issued during the tax period:',
        ],
        bullets: [
          'GSTR-1 (Statement of Outward Supplies): The master sales return containing invoice-wise B2B details, state-wise B2C summaries, exports, and Table 12 HSN summary. No tax is paid directly in GSTR-1—it passes ITC to your buyers.',
          'GSTR-1A (Optional Amendment Form Before GSTR-3B): Introduced by GSTN so a supplier who realizes they missed an invoice or made a GSTIN/amount typo in GSTR-1 can immediately correct or add that entry in the SAME month before filing GSTR-3B—preventing mismatches between GSTR-1 and GSTR-3B.',
          'About "GSTR-1B": There is no official Indian GST form called "GSTR-1B." Taxpayers searching for "1B" are usually looking for either GSTR-1A (the amendment form for GSTR-1) or GSTR-2B (the static monthly purchase ITC statement).',
        ],
      },
      {
        heading: 'Inward Purchase Statements: GSTR-2A vs. GSTR-2B',
        paragraphs: [
          'Both GSTR-2A and GSTR-2B are read-only statements auto-generated by the GST Portal from your suppliers’ filings—you do NOT file them yourself, but you rely on them to claim Input Tax Credit safely:',
        ],
        table: {
          headers: ['Feature', 'GSTR-2A', 'GSTR-2B'],
          rows: [
            ['Nature of Statement', 'Dynamic (updates continuously in real time)', 'Static (frozen snapshot per tax period)'],
            ['Generation Timing', 'Updates whenever suppliers file or edit past returns', 'Generated once on the 14th of every following month'],
            ['Primary Purpose', 'Historical reference & multi-month reconciliation', 'Official basis for claiming monthly ITC in GSTR-3B'],
            ['IMS Integration', 'Reflects live supplier uploads', 'Reflects invoices Accepted or Deemed Accepted in IMS'],
          ],
        },
      },
      {
        heading: 'Tax Payment Return & Defaulter Notice: GSTR-3B vs. GSTR-3A',
        paragraphs: [
          'Confusion between 3B and 3A is very common among new GST holders:',
        ],
        bullets: [
          'GSTR-3B (Monthly / Quarterly Summary Tax Return): The core self-assessment return where you declare total outward taxable value, output CGST/SGST/IGST, reverse charge liability, and eligible ITC (from GSTR-2B), and offset net tax using your Electronic Credit & Cash Ledgers.',
          'GSTR-3A (Notice to Return Defaulter — NOT a Return): Form GSTR-3A is NOT filed by businesses! It is an official automated notice issued by the GST department under Section 46 when a taxpayer fails to file GSTR-3B, GSTR-4, or GSTR-8 on time—giving 15 days to file before best-judgment assessment under Section 62 begins.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I revise GSTR-3B once filed?',
        answer:
          'No. Once submitted and offset, GSTR-3B cannot be revised for that month—adjustments must be carried into subsequent months or corrected via GSTR-1A prior to filing GSTR-3B.',
      },
      {
        question: 'Which return decides how much Input Tax Credit I can take this month?',
        answer:
          'Under Rule 36(4) and current GST Portal rules, your monthly ITC claim in GSTR-3B must be reconciled strictly against your static Form GSTR-2B (and accepted entries in the Invoice Management System).',
      },
    ],
  },
  {
    slug: 'common-gst-return-filing-mistakes',
    path: '/common-gst-return-filing-mistakes',
    navLabel: 'Common GST Filing Mistakes',
    shortLabel: '6. Filing Mistakes',
    metaTitle: '10 Regular Mistakes by GST Holders While Filing Returns (And How to Avoid Them)',
    metaDescription:
      'Avoid costly GST notices, ITC blocks, and interest penalties. Learn the most common mistakes Indian GST holders make in GSTR-1, GSTR-2B, GSTR-3B, HSN & RCM.',
    kicker: 'GST Compliance Risk Prevention',
    h1: 'Regular Mistakes Made by GST Holders While Filing Returns',
    subtitle:
      'Practical lessons on the everyday invoicing and return-filing errors that trigger DRC-01B/DRC-01C notices, block buyer Input Tax Credit, or lead to avoidable 18% interest penalties.',
    readTime: '7 min read',
    sections: [
      {
        heading: '1. Reporting B2B Invoices Under B2C (or Entering Wrong Buyer GSTIN)',
        paragraphs: [
          'If a business customer gives you their GSTIN and you accidentally upload their bill under B2C Small/Others in GSTR-1—or mistype one character of their GSTIN—the invoice never appears in the buyer’s GSTR-2B. Buyers frequently withhold payment until you amend the invoice in the next GSTR-1 or GSTR-1A.',
        ],
      },
      {
        heading: '2. Claiming Excess ITC Without Checking GSTR-2B & Rule 17(5) Blocked Credits',
        paragraphs: [
          'Many businesses still claim ITC from whatever physical bills sit on their desk instead of matching them against Form GSTR-2B. Worse, claiming ineligible/blocked credit under Section 17(5)—such as personal motor vehicle expenses, employee food/catering, club memberships, or GST paid to Composition dealers—triggers automated DRC-01C scrutiny notices along with 18%–24% annual interest.',
        ],
      },
      {
        heading: '3. Mismatches Between GSTR-1 Sales and GSTR-3B Tax Paid',
        paragraphs: [
          'Since GSTN automated Form DRC-01B checks, any unexplained gap where outward tax reported in GSTR-1 exceeds output tax paid in GSTR-3B results in an automatic system intimation—and failure to reply or pay blocks filing of the next month’s GSTR-1 under Rule 59(6)! Always use GSTR-1A if a late correction is needed before filing GSTR-3B.',
        ],
      },
      {
        heading: '4. Skipping Nil Returns & Ignoring Reverse Charge (RCM) Liabilities',
        paragraphs: [
          'New GST holders often assume "no sales = no filing needed," accumulating ₹50/day (₹20/day for Nil returns) late fees rapidly. Similarly, ignoring Reverse Charge Mechanism (RCM) taxes on Goods Transport Agency (GTA) freight bills, legal/advocate fees, security services, or director sitting fees leads to audit demands with interest.',
        ],
      },
      {
        heading: '5. Quick Checklist of Other Frequent GST Mistakes',
        paragraphs: ['Review these five checks before clicking File on the GST Portal each month:'],
        bullets: [
          'Charging CGST+SGST instead of IGST (or vice versa): Wrong tax head due to incorrect Place of Supply cannot simply be adjusted—it requires fresh payment and a separate refund claim.',
          'Missing or Wrong HSN/SAC Digits: Entering random 2-digit codes or skipping B2B vs B2C separation in GSTR-1 Table 12 fails portal validation.',
          'Leaving Credit Notes Unadjusted in the Same FY: Remember the strict statutory cutoff (November 30 following the financial year) for issuing GST Credit Notes and claiming missed ITC.',
          'Ignoring E-Invoicing Thresholds: Once aggregate turnover crosses ₹5 Crore in any prior year since 2017-18, B2B invoices without an IRN & QR code are legally invalid.',
          'Paying Suppliers Past 180 Days: Under Rule 37, if you fail to pay a vendor within 180 days from invoice date, you must reverse the ITC claimed along with interest until paid.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What happens if GSTR-1 shows higher tax than GSTR-3B?',
        answer:
          'The GST portal generates an automated DRC-01B intimation notice giving you 7 days to explain the difference or pay the shortfall via DRC-03, failing which next month’s GSTR-1 filing is blocked.',
      },
      {
        question: 'Can I fix a wrong invoice reported in GSTR-1 before paying GSTR-3B?',
        answer:
          'Yes. You can file Form GSTR-1A between GSTR-1 submission and GSTR-3B filing for that same tax period so both returns match cleanly.',
      },
    ],
  },
  {
    slug: 'what-is-cgst-sgst-igst-india',
    path: '/what-is-cgst-sgst-igst-india',
    navLabel: 'What is CGST, SGST & IGST',
    shortLabel: '7. CGST/SGST/IGST',
    metaTitle: 'What is CGST, SGST, UTGST & IGST in India? Complete Guide with Examples',
    metaDescription:
      'Learn the difference between CGST, SGST, UTGST, and IGST in Indian GST with clear state-code rules, worked INR examples, and ITC cross-utilization order.',
    kicker: 'India Dual-GST Structure Explained',
    h1: 'What is CGST, SGST, UTGST & IGST in India?',
    subtitle:
      'Understand why Indian GST has three tax components, when each one applies on your bill, and how Input Tax Credit flows seamlessly across CGST, SGST, and IGST.',
    readTime: '6 min read',
    sections: [
      {
        heading: 'Why Does India Use CGST, SGST & IGST Instead of One Single Tax?',
        paragraphs: [
          'India is a federal union where both the Central Government and State Governments have constitutional powers to collect indirect taxes under Article 246A. Rather than letting only one level of government tax commerce, India adopted a "Dual GST" model—splitting intra-state tax equally between Centre and State while routing inter-state trade through an integrated tax.',
        ],
        table: {
          headers: ['Tax Type', 'Full Form', 'Collected By', 'When It Applies'],
          rows: [
            ['CGST', 'Central Goods and Services Tax', 'Central Government', 'Intra-state sales (Supplier & Place of Supply in SAME state/UT with legislature)'],
            ['SGST', 'State Goods and Services Tax', 'Respective State Government', 'Intra-state sales alongside CGST (each takes half of the total GST rate)'],
            ['UTGST', 'Union Territory Goods and Services Tax', 'Union Territory Administration', 'Replaces SGST in UTs without legislature (e.g., Chandigarh, Ladakh, Lakshadweep, Andaman & Nicobar, DNH&DD)'],
            ['IGST', 'Integrated Goods and Services Tax', 'Central Government (then apportioned)', 'Inter-state sales (different states), imports into India, exports & SEZ supplies'],
          ],
        },
      },
      {
        heading: 'How CGST + SGST vs. IGST Look on an Actual Invoice (₹10,000 Example)',
        paragraphs: [
          'Crucially, the total tax paid by the customer is identical under both regimes—for an 18% GST item worth ₹10,000, the final bill is always ₹11,800:',
        ],
        bullets: [
          'Intra-State Example (Bengaluru to Mysuru — both in State 29 Karnataka): Taxable Value ₹10,000 + CGST @ 9% (₹900) + SGST @ 9% (₹900) = Total ₹11,800.',
          'Inter-State Example (Bengaluru 29 Karnataka to Pune 27 Maharashtra): Taxable Value ₹10,000 + IGST @ 18% (₹1,800) = Total ₹11,800.',
        ],
      },
      {
        heading: 'Input Tax Credit (ITC) Utilization Order Across IGST, CGST & SGST',
        paragraphs: [
          'When paying net monthly GST in Form GSTR-3B, Section 49(5) and Rule 88A require a strict order for offsetting tax credits:',
        ],
        bullets: [
          'IGST Credit must be exhausted completely FIRST—against IGST liability, and any remaining IGST credit against CGST and/or SGST in any proportion.',
          'CGST Credit can be used against CGST first, then IGST—never against SGST.',
          'SGST/UTGST Credit can be used against SGST first, then IGST—never against CGST.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I set off CGST credit against SGST tax liability?',
        answer:
          'No. Cross-utilization directly between CGST and SGST is strictly prohibited under GST law. However, IGST credit can be used to pay both CGST and SGST.',
      },
      {
        question: 'What decides whether a bill uses CGST+SGST or IGST?',
        answer:
          'It is decided by comparing the supplier’s location state code with the statutory Place of Supply state code—not simply where the buyer’s head office happens to be.',
      },
    ],
  },
  {
    slug: 'how-gst-tax-is-distributed-state-central',
    path: '/how-gst-tax-is-distributed-state-central',
    navLabel: 'How GST Tax is Distributed (Centre & State)',
    shortLabel: '8. Centre-State Split',
    metaTitle: 'How GST Tax Amount is Distributed Between State and Central Government',
    metaDescription:
      'Discover what happens after you pay GST in India: how CGST, SGST, and IGST are settled between the Central Government and consuming State via GSTN & RBI.',
    kicker: 'GST Revenue Settlement & Apportionment',
    h1: 'How the GST Tax Amount Is Distributed to State and Central Governments Once Paid',
    subtitle:
      'Trace every rupee after you pay a GST challan—how CGST goes to the Centre, SGST goes to your State, and how IGST transfers funds to the final consuming state.',
    readTime: '6 min read',
    sections: [
      {
        heading: 'Step 1: What Happens Right When You Pay Your GST Challan (PMT-06)',
        paragraphs: [
          'When a registered taxpayer deposits money via NetBanking, UPI, NEFT, or RTGS against a Common Portal Identification Number (CPIN) challan, the Reserve Bank of India (RBI) and agency banks credit the funds directly into separate government treasury accounts categorized by Major Head (CGST, SGST, IGST, or Cess).',
          'At the moment of cash payment and GSTR-3B offset, CGST is retained directly in the Consolidated Fund of India (Central Government), and SGST is credited directly to the respective State Government’s account.',
        ],
      },
      {
        heading: 'Step 2: How IGST Is Distributed in Inter-State Sales (The Destination Principle)',
        paragraphs: [
          'Because IGST is collected by the Central Government on inter-state sales—and buyers in the destination state often use that IGST credit to pay their own state SGST—the Central Government and State Governments run a continuous IGST Settlement Cycle handled by GSTN and the Office of the Principal Chief Controller of Accounts (Pr. CCA):',
        ],
        bullets: [
          '50% Central Share: Half of net IGST collected on final consumption supplies goes straight to the Central Government (equivalent to CGST).',
          '50% Consuming State Share: The other half is transferred by the Centre to the State where the goods or services were actually consumed (identified via Place of Supply on GSTR-1 & GSTR-3B)—NOT the manufacturing/selling state!',
          'Cross-Credit Clearing Mechanism: Suppose a buyer in Tamil Nadu (State 33) uses ₹9,000 of IGST credit (paid to a supplier in Maharashtra) to reduce their Tamil Nadu SGST payable. Because Tamil Nadu lost ₹9,000 in direct SGST cash, the Central Government transfers ₹9,000 from the IGST pool to Tamil Nadu’s treasury so the consuming state never loses revenue.',
        ],
      },
      {
        heading: 'Illustrative Flow of ₹18,000 GST on a ₹1,00,000 Inter-State B2C Sale',
        paragraphs: [
          'Suppose a factory in Gujarat sells goods worth ₹1,00,000 (+18% IGST = ₹18,000) directly to a consumer in Karnataka (State Code 29):',
        ],
        table: {
          headers: ['Stage', 'Amount (₹)', 'Where the Money Flows'],
          rows: [
            ['Buyer Pays Seller', '₹1,18,000', '₹1,00,000 base price + ₹18,000 IGST'],
            ['Seller Pays in GSTR-3B', '₹18,000 IGST', 'Deposited initially into Central IGST Pool'],
            ['Monthly GSTN IGST Settlement', '₹9,000 to Centre', 'Retained by Central Government (50% share)'],
            ['Monthly GSTN IGST Settlement', '₹9,000 to Karnataka', 'Transferred to Karnataka State Treasury (50% destination share); Gujarat gets ₹0 of this tax'],
          ],
        },
      },
      {
        heading: 'Step 3: Additional Devolution via the Finance Commission',
        paragraphs: [
          'Even the Central Government’s own CGST and Central IGST share does not stay entirely with New Delhi. Under Article 270 of the Constitution of India and Finance Commission recommendations (such as the 41% vertical devolution pool of divisible central taxes), a substantial portion of the Centre’s net tax pool is further devolved back to all Indian states based on population, demographic performance, tax effort, and infrastructure needs.',
        ],
      },
    ],
    faqs: [
      {
        question: 'If a factory in Maharashtra sells goods to a customer in Kerala, which state gets the SGST share?',
        answer:
          'Kerala receives the 50% state share through IGST settlement because GST is a destination-based consumption tax—the Place of Supply (Kerala) receives the state revenue, not the origin state (Maharashtra).',
      },
      {
        question: 'Why is entering the right Place of Supply state code on every invoice so important?',
        answer:
          'Because GSTN relies directly on the Place of Supply state code reported in GSTR-1 and GSTR-3B to apportion IGST revenues accurately to the correct state treasury.',
      },
    ],
  },
  {
    slug: 'what-is-itc-input-tax-credit-rules-india',
    path: '/what-is-itc-input-tax-credit-rules-india',
    navLabel: 'What is ITC, Rules & State-Central Split',
    shortLabel: '9. Input Tax Credit (ITC)',
    metaTitle: 'What is ITC in GST? Eligibility, Rules & State vs Central Tax Flow',
    metaDescription:
      'Learn what Input Tax Credit (ITC) is in Indian GST, who can claim it, Section 16 & 17(5) rules, 180-day rule, and how tax moves between State & Central governments when ITC is claimed.',
    kicker: 'Input Tax Credit · Section 16, 17 & IGST Settlement',
    h1: 'What Is Input Tax Credit (ITC), Who Can Claim It, Rules & State vs Central Tax Settlement',
    subtitle:
      'Understand how Input Tax Credit removes tax-on-tax for registered businesses, the statutory rules you must pass before claiming it, and exactly where the money flows between State and Central governments when ITC is used.',
    readTime: '8 min read',
    sections: [
      {
        heading: 'What Is Input Tax Credit (ITC) in Indian GST?',
        paragraphs: [
          'Input Tax Credit (ITC) means reducing the GST you already paid on business purchases (inputs, capital goods, and input services) from the GST you collect on your sales. Without ITC, tax would pile onto tax at every stage from manufacturer to wholesaler to retailer—a problem known as the cascading effect.',
          'For example, suppose a trader buys stock for ₹10,000 + ₹1,800 GST (18%) and sells it to a customer for ₹15,000 + ₹2,700 GST (18%). Instead of paying the full ₹2,700 collected from the buyer, the trader claims ₹1,800 ITC in their Electronic Credit Ledger and pays only the net ₹900 (tax on their ₹5,000 value addition) in cash.',
        ],
      },
      {
        heading: 'Who Can Claim ITC — and Who Cannot?',
        paragraphs: [
          'Eligibility to claim Input Tax Credit depends on your GST registration category and how the purchased goods or services are used:',
        ],
        table: {
          headers: ['Taxpayer / Situation', 'Can Claim ITC?', 'Explanation under GST Law'],
          rows: [
            ['Regular Registered Taxpayer (including Rule 14A)', 'Yes', 'Can claim ITC on taxable business purchases used for making taxable or zero-rated (export/SEZ) supplies.'],
            ['Input Service Distributor (ISD)', 'Yes (Distributes)', 'Head offices distribute common service ITC across branch GSTINs (mandatory ISD mechanism from April 1, 2025).'],
            ['Composition Scheme Dealer (Section 10)', 'No', 'Pays a low flat turnover tax (1%, 5%, or 6%) and is legally barred from claiming ITC or issuing GST Tax Invoices.'],
            ['Unregistered Business / End Consumer', 'No', 'Final consumers and unregistered entities bear GST as a cost and cannot pass on or claim credit.'],
            ['Exempt / Personal Use Supplies (Section 17(1)–(2))', 'No (Proportionate Reversal)', 'Purchases used for personal consumption or exclusively for exempt/non-taxable goods or services are ineligible.'],
          ],
        },
      },
      {
        heading: 'Core Rules & Conditions to Claim ITC (Section 16, Rule 36 & Section 17(5))',
        paragraphs: [
          'Under Section 16 of the CGST Act, 2017, having a paper bill alone is not enough. All six statutory conditions must be satisfied before claiming ITC in Form GSTR-3B:',
        ],
        bullets: [
          '1. Valid Tax Invoice / Debit Note / Bill of Entry: You must possess a compliant tax invoice carrying the supplier’s GSTIN, your GSTIN, HSN/SAC code, taxable value, and tax split.',
          '2. GSTR-2B & IMS Match (Section 16(2)(aa)): Your supplier must report the invoice in GSTR-1/IFF/GSTR-1A so it reflects in your static Form GSTR-2B (and is accepted, not rejected, in the Invoice Management System).',
          '3. Actual Receipt of Goods or Services: You must have actually received the goods or services (including "Bill-to Ship-to" third-party delivery on your instruction).',
          '4. Supplier Tax Payment (Section 16(2)(c)): The supplier must actually file GSTR-3B and deposit the tax with the government.',
          '5. 180-Day Vendor Payment Rule (Rule 37): You must pay the supplier the full invoice value + GST within 180 days from the invoice date. If unpaid after 180 days, you must reverse the ITC with interest—and can re-claim it later once paid.',
          '6. Statutory Time Limit (Section 16(4)): ITC for any financial year must be claimed before November 30 of the following financial year (or before filing the Annual Return GSTR-9, whichever is earlier).',
          '7. Blocked Credits (Section 17(5)): Even with a valid invoice, ITC is strictly blocked on motor vehicles up to 13 seats (unless for resale/passenger transport/driving school), food & beverages, outdoor catering, club memberships, health/beauty services, free samples, lost/stolen/destroyed goods, and works-contract construction of immovable property on own account.',
        ],
        callout: {
          title: 'Rule 86B (1% Cash Payment Restriction for Large Taxpayers)',
          body: 'If your taxable supply value in a month exceeds ₹50 Lakh (excluding exempt and zero-rated supplies), Rule 86B allows using Electronic Credit Ledger ITC for up to 99% of output tax liability—at least 1% must be paid in cash, subject to exemptions like high income-tax payers or prior GST refund recipients.',
        },
      },
      {
        heading: 'When ITC Is Claimed, Does the Tax Go to the State or Central Government?',
        paragraphs: [
          'This is one of the most common points of confusion in GST. When you claim ITC in GSTR-3B, no cash moves back to you from the government—instead, you use tax already paid by your supplier to reduce the net cash you deposit on your own sales. Behind the scenes, the Central Government, State Governments, RBI, and GSTN run an automatic monthly clearing settlement so the final tax always ends up 50% with the Centre and 50% with the final consuming State:',
        ],
        bullets: [
          'Case 1 — Same-State Purchase & Same-State Sale (CGST+SGST ITC used for CGST+SGST): Your supplier paid 50% CGST to the Centre and 50% SGST to your State. When you offset CGST against CGST and SGST against SGST and pay net cash on your profit margin, 50% stays with the Central Government and 50% stays with your State Government automatically.',
          'Case 2 — Inter-State Purchase Used for Same-State Sale (IGST ITC used for CGST & SGST): Your out-of-state supplier paid 100% IGST to the Central IGST Pool. When you use that IGST credit to pay your State SGST, your State collects less direct cash from you—so the Central Government transfers that exact SGST portion from the Central IGST Pool to your State Treasury during monthly settlement.',
          'Case 3 — Same-State Purchase Used for Inter-State Sale (CGST+SGST ITC used for IGST): Your local supplier paid SGST to your origin State. When you sell to a customer in another State and use that SGST credit to pay IGST, your origin State Treasury transfers that SGST amount to the Central IGST Pool, and the Centre forwards 50% of the final IGST to the buyer’s consuming State!',
        ],
      },
      {
        heading: 'Example: Tracing State vs Central Money Across a Two-Step Sale',
        paragraphs: [
          'Suppose a wholesaler in Maharashtra (27) sells goods worth ₹10,000 + ₹1,800 IGST (18%) to a retailer in Karnataka (29), and the retailer sells them inside Karnataka for ₹15,000 + ₹1,350 CGST + ₹1,350 SGST (₹2,700 total GST):',
        ],
        table: {
          headers: ['Transaction / Step', 'Cash Deposited', 'ITC Claimed', 'Final Revenue After GSTN Clearing'],
          rows: [
            ['1. Maharashtra Supplier sells to Karnataka Retailer', '₹1,800 IGST paid into Central IGST Pool', '—', 'Temporarily held by Centre (₹0 goes to Maharashtra)'],
            ['2. Karnataka Retailer sells locally (₹1,350 CGST + ₹1,350 SGST)', '₹0 CGST + ₹900 SGST cash paid by retailer (after using ₹1,800 IGST ITC: ₹1,350 -> CGST, ₹450 -> SGST)', '₹1,800 IGST ITC claimed in GSTR-3B', 'Karnataka gets ₹900 directly in cash + ₹450 transferred by Centre from IGST pool = ₹1,350 (50% State Share). Centre keeps remaining ₹1,350 from IGST pool (50% Central Share).'],
            ['Final Net Result on ₹15,000 Sale', '₹2,700 total GST collected from end consumer', '₹1,800 fully credited without cascading', '₹1,350 to Central Govt · ₹1,350 to Karnataka Govt · ₹0 to origin State (Maharashtra)'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Can I use CGST credit to pay SGST tax or vice versa?',
        answer:
          'No. Section 49(5) strictly prohibits direct cross-utilization between CGST and SGST because CGST belongs to the Central treasury and SGST belongs to the State treasury. Only IGST credit can be used to offset both CGST and SGST.',
      },
      {
        question: 'If a supplier fails to file GSTR-1 or GSTR-3B, can I still claim ITC?',
        answer:
          'No. Under Section 16(2)(aa) and 16(2)(c), the invoice must appear in your auto-drafted Form GSTR-2B (and accepted in IMS) and the supplier must actually remit the tax to the government.',
      },
      {
        question: 'Does claiming ITC mean the government loses tax or sends money back to my bank?',
        answer:
          'No. Your supplier already paid that tax when selling to you; claiming ITC simply credits it against your output tax so tax is paid once on each rupee of value added, with GSTN settling the 50/50 split between Centre and the consuming State.',
      },
      {
        question: 'What happens if I fail to pay my supplier within 180 days?',
        answer:
          'Under Rule 37, you must reverse the previously claimed ITC along with applicable interest in GSTR-3B. Once you later pay the vendor, you become eligible to re-claim that ITC again without any Section 16(4) time-bar restriction.',
      },
    ],
  },
];

export function getGstKnowledgePageBySlug(slug: string): GstKnowledgePage | undefined {
  return GST_KNOWLEDGE_PAGES.find((p) => p.slug === slug);
}
