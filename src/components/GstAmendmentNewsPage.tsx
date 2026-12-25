import { ArrowLeft, ArrowRight, ArrowUpRight, Calculator, Calendar, FileText, Landmark, Scale } from 'lucide-react';
import { AdSlot } from './AdSlot';

interface GstAmendmentNewsPageProps {
  onBackToNews: () => void;
  onOpenGenerator: () => void;
  onOpenCalculator: () => void;
  onOpenItcGuide: () => void;
}

interface ComparisonRow {
  area: string;
  section: string;
  previousRule: string;
  newRule: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    area: 'Power of Arrest by GST Officers',
    section: 'Section 69 (CGST Act)',
    previousRule:
      'Commissioners could authorize direct arrest for specified offences (such as fake invoicing or tax evasion above statutory thresholds), making severe offences cognizable and non-bailable.',
    newRule:
      'Section 69 is omitted entirely—removing GST officers’ statutory power to make direct arrests and shifting enforcement toward non-punitive compliance.',
  },
  {
    area: 'Prosecution & Imprisonment Threshold',
    section: 'Section 132 (CGST Act)',
    previousRule:
      'Criminal prosecution started from ₹1 crore (₹2 crore for certain defaults), with ₹5 crore+ triggering the highest tier and mandatory minimum imprisonment alongside fines.',
    newRule:
      'Minimum prosecution threshold raised to ₹5 crore, higher tier shifted to ₹10 crore+, and mandatory minimum jail terms removed (“imprisonment or fine or both”).',
  },
  {
    area: 'Small Tax Demand Notices',
    section: 'Sections 73, 74 & 74A',
    previousRule:
      'Tax officers could issue formal Show Cause Notices (SCNs) and pursue litigation even for very small disputed tax sums under ₹10,000.',
    newRule:
      'No formal Show Cause Notice is issued for tax amounts below ₹10,000, with provisions to reduce petty notices, pending minor demands, and unnecessary appeals.',
  },
  {
    area: 'Minor Regulatory Defaults',
    section: 'Offences & General Penalties',
    previousRule:
      'Procedural lapses—such as failing to furnish information requested by a GST Commissioner—could attract criminal fines and legal record exposure.',
    newRule:
      'Minor regulatory defaults are decriminalized and converted into civil penalties with scaled-down maximum penalty amounts.',
  },
  {
    area: 'Blocked Input Tax Credit (ITC)',
    section: 'Section 17(5) (CGST Act)',
    previousRule:
      'ITC was strictly blocked on outdoor catering, employee health/life insurance (unless legally mandated), free samples, and goods written off due to shelf-life expiry.',
    newRule:
      'Rationalizes blocked credits—allowing eligible business ITC on outdoor catering, employee group health/life/keyman insurance, free samples, and expired/written-off goods (subject to notified conditions).',
  },
  {
    area: 'GST Refund Processing',
    section: 'Section 54 (CGST Act)',
    previousRule:
      'Refund claims—including excess cash ledger balances, zero-rated exports, and inverted duty structures—relied heavily on manual officer verification and delays.',
    newRule:
      'Introduces automated, system-based processing and sanctioning of eligible refunds (new sub-sections including 5A, 5B & 16) to speed up working capital recovery.',
  },
  {
    area: 'Goods-in-Transit Detention',
    section: 'Transit Inspection & Seizure',
    previousRule:
      'Multiple officers along transit routes could intercept, inspect, and detain goods vehicles during highway checks.',
    newRule:
      'Restricts detention/seizure strictly to officers with direct jurisdiction over the supplier or recipient, backed by prior intelligence authorization from a Joint Commissioner or higher rank.',
  },
  {
    area: 'E-Commerce Payment Platforms',
    section: 'Section 9(5) (CGST Act)',
    previousRule:
      'Ambiguity existed over whether pure payment gateways, ad platforms, or redirection sites could be treated as e-commerce operators liable to pay GST.',
    newRule:
      'Provides clearer safe harbors ensuring pure payment gateways, advertising, and redirection platforms are not deemed suppliers under Section 9(5).',
  },
  {
    area: 'Post-Supply Discounts & Credit Notes',
    section: 'Sections 15 & 34 (Finance Act, 2026)',
    previousRule:
      'Taxpayers needed pre-existing agreements before supply and strict invoice-by-invoice linking to deduct post-supply discounts from taxable value.',
    newRule:
      'Effective Nov 1, 2026 (Notification No. 03/2026), rigid pre-existing agreement & invoice-linking rules were removed—requiring a valid credit note and proportionate ITC reversal by the buyer.',
  },
];

const COMPANION_BILLS = [
  {
    bill: 'CGST (Amendment) Bill, 2026',
    subtitle: 'Bill No. 163 of 2026 · Amends CGST Act, 2017',
    points: [
      'Omits Section 69 (removes arrest powers for GST officers).',
      'Raises prosecution threshold under Section 132 to ₹5 crore (₹10 crore for higher tier) and removes mandatory minimum jail terms.',
      'Sets a ₹10,000 minimum threshold before issuing Show Cause Notices under Sections 73, 74, and 74A.',
      'Relaxes blocked ITC under Section 17(5) and enables system-based refunds under Section 54.',
      'Automates registration cancellation and streamlines revocation workflows for compliant MSMEs.',
    ],
  },
  {
    bill: 'IGST (Amendment) Bill, 2026',
    subtitle: 'Amends Integrated GST Act, 2017',
    points: [
      'Clarifies cross-border export of services between distinct corporate establishments (head offices and overseas branches/subsidiaries).',
      'Refines Place of Supply rules for services performed on goods.',
      'Updates provisions covering supplies involving Special Economic Zones (SEZs) and Free Trade Warehousing Zones (FTWZs).',
    ],
  },
  {
    bill: 'UTGST (Amendment) Bill, 2026',
    subtitle: 'Amends Union Territory GST Act, 2017',
    points: [
      'Aligns Union Territory GST procedures, penalties, compliance relief, and refund mechanics with the updated CGST Act, 2017.',
      'Ensures uniform treatment for businesses operating across Union Territories without legislatures.',
    ],
  },
];

const FAQS = [
  {
    question: 'When were the latest GST Amendment Bills approved in Parliament?',
    answer:
      'Finance Minister Nirmala Sitharaman introduced the CGST, IGST, and UTGST (Amendment) Bills, 2026 in the Lok Sabha on December 21, 2026 (giving effect to the 57th GST Council recommendations from October 8, 2026). The Lok Sabha passed the Bills on December 24, 2026, ahead of completion of Rajya Sabha passage and Presidential assent.',
  },
  {
    question: 'When will the new GST amendment changes take effect?',
    answer:
      'Most structural changes under the December 2026 CGST, IGST, and UTGST Amendment Bills are slated to formally come into force on April 1, 2027 (once enacted and notified). Meanwhile, earlier Finance Act 2026 changes for post-supply discounts and credit notes (Sections 15 & 34) are already in force from November 1, 2026.',
  },
  {
    question: 'Does removing arrest powers mean tax evasion is no longer punished?',
    answer:
      'No. Tax evasion, fake invoicing, and wrongful ITC claims still attract recovery of evaded tax, interest, civil penalties, and—for cases above the revised ₹5 crore threshold (₹10 crore higher tier)—criminal prosecution with imprisonment or fine or both. The change removes arbitrary direct arrest powers by tax officers under Section 69.',
  },
  {
    question: 'How does the ₹10,000 Show Cause Notice exemption help small shopkeepers?',
    answer:
      'Previously, minor clerical or rounding differences under ₹10,000 could still trigger formal legal notices, hearings, and compliance costs that exceeded the disputed tax itself. Under the amendment, tax authorities will not issue formal SCNs for shortfalls below ₹10,000.',
  },
  {
    question: 'Are invoice formats or GST rates changed by this December 2026 Bill?',
    answer:
      'No. Rule 46 invoice contents (GSTIN, HSN/SAC, Place of Supply, CGST/SGST or IGST breakup) remain essential on every tax invoice. The December 2026 amendment bills focus on decriminalization, compliance relief, ITC rules, refunds, and cross-border clarifications rather than changing standard slab rates.',
  },
];

export function GstAmendmentNewsPage({
  onBackToNews,
  onOpenGenerator,
  onOpenCalculator,
  onOpenItcGuide,
}: GstAmendmentNewsPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Breadcrumb Back Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToNews}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-md transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All GST News</span>
        </button>

        <div className="text-xs text-slate-600 font-mono-num">
          Published: Dec 25, 2026 · Winter Session of Parliament
        </div>
      </div>

      {/* Hero Header */}
      <header className="bg-indigo-50/85 border border-indigo-200 rounded-lg p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-800 uppercase tracking-wider">
          <Landmark className="w-3.5 h-3.5" />
          <span>Breaking GST Legislative Update · India</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 text-slate-600 normal-case font-mono-num font-medium">
            <Calendar className="w-3.5 h-3.5" />
            Passed Lok Sabha Dec 24, 2026
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Parliament GST Amendment Bills 2026: Complete Guide to What Changed (Previous Rules vs. New Rules)
        </h1>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
          On December 24, 2026, the Lok Sabha approved the <strong>CGST, IGST, and UTGST (Amendment) Bills, 2026</strong>—implementing major recommendations from the 57th GST Council meeting (October 8, 2026). Below is a plain-English breakdown of every major amendment comparing <strong>how the previous GST law worked</strong> versus <strong>what changes now</strong>.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={onOpenGenerator}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Create Free GST Bill</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenCalculator}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-md shadow-xs transition-colors whitespace-nowrap cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Open GST Calculator</span>
          </button>
          <button
            type="button"
            onClick={onOpenItcGuide}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-indigo-800 bg-white hover:bg-indigo-100 border border-indigo-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Read ITC Rules Guide</span>
          </button>
        </div>
      </header>

      {/* Legislative Status Timeline */}
      <section className="bg-emerald-50/60 border border-emerald-200 rounded-lg p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
          Legislative Timeline &amp; Current Implementation Status
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              date: 'Oct 8, 2026',
              title: '57th GST Council Meeting',
              detail:
                'Finalized trade-facilitation, decriminalization, ITC relaxation, and automated refund recommendations.',
            },
            {
              date: 'Nov 1, 2026',
              title: 'Finance Act 2026 Changes Live',
              detail:
                'Notification No. 03/2026 activated simplified post-supply discount & credit note rules (Secs. 15 & 34).',
            },
            {
              date: 'Dec 21–24, 2026',
              title: 'Introduced & Passed in Lok Sabha',
              detail:
                'FM Nirmala Sitharaman introduced CGST, IGST & UTGST Amendment Bills on Dec 21; Lok Sabha passed them on Dec 24.',
            },
            {
              date: 'April 1, 2027 (Slated)',
              title: 'Expected Effective Date',
              detail:
                'Following Rajya Sabha passage, Presidential assent & CBIC notification, most structural CGST/UTGST changes apply from FY 2027–28.',
            },
          ].map((step) => (
            <div
              key={step.title}
              className="bg-white border border-emerald-200/90 rounded-lg p-4 space-y-1.5"
            >
              <div className="text-[11px] font-bold font-mono-num text-emerald-800 uppercase">
                {step.date}
              </div>
              <div className="text-sm font-bold text-slate-900">{step.title}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Before vs. Now Comparison Table */}
      <article className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5" />
            <span>Side-by-Side Comparison</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            Previous GST Rules vs. New GST Amendment Bills 2026
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
            These amendments mark one of the largest shifts toward trust-based GST compliance since GST launched in July 2017. Compare how key provisions worked previously against what the 2026 amendments establish:
          </p>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs sm:text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-3 px-4 text-left font-semibold w-[22%]">Provision / Topic</th>
                  <th className="py-3 px-4 text-left font-semibold w-[39%]">
                    How It Previously Worked
                  </th>
                  <th className="py-3 px-4 text-left font-semibold w-[39%]">
                    What Changes Now (2026 Bills)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={row.area} className={idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                    <td className="py-3 px-4 align-top">
                      <div className="font-bold text-slate-900">{row.area}</div>
                      <div className="text-[11px] font-mono-num text-indigo-700 mt-0.5">
                        {row.section}
                      </div>
                    </td>
                    <td className="py-3 px-4 align-top leading-relaxed text-slate-600">
                      {row.previousRule}
                    </td>
                    <td className="py-3 px-4 align-top leading-relaxed text-slate-900 font-medium bg-emerald-50/35">
                      {row.newRule}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Breakdown of the 3 Companion Bills */}
        <section className="pt-6 border-t border-slate-200 space-y-4">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            Summary of the 3 GST Amendment Bills Approved in Lok Sabha
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COMPANION_BILLS.map((item) => (
              <div
                key={item.bill}
                className="bg-sky-50/55 border border-sky-200 rounded-lg p-5 space-y-2.5"
              >
                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                    {item.bill}
                  </h3>
                  <div className="text-[11px] font-mono-num text-slate-500 mt-0.5">
                    {item.subtitle}
                  </div>
                </div>
                <ul className="space-y-1.5 list-disc pl-4 text-xs text-slate-700 leading-relaxed">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Practical Takeaways for Small Businesses & Indian Taxpayers */}
        <section className="pt-6 border-t border-slate-200 space-y-3">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            What These Amendments Mean for Small Businesses, Traders &amp; Freelancers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700 leading-relaxed">
            <div className="bg-amber-50/55 border border-amber-200 rounded-lg p-5 space-y-2">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Less Litigation &amp; Fear of Routine Errors
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Small shops and growing MSMEs no longer face formal Show Cause Notices for tax differences below ₹10,000, nor fear sudden arrest provisions under Section 69 for disputed calculations. Genuine clerical errors in returns and invoices are handled through civil adjustments rather than harsh criminal threats.
              </p>
            </div>
            <div className="bg-teal-50/60 border border-teal-200 rounded-lg p-5 space-y-2">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Faster Refunds &amp; Smoother Credit Note Accounting
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Already live since November 1, 2026 under the Finance Act 2026, issuing post-supply credit notes no longer requires rigid pre-existing discount agreements—only proper credit note reporting and buyer ITC reversal. Combined with upcoming automated Section 54 refunds and relaxed Section 17(5) credits, cash flow improves significantly.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-600 leading-relaxed">
            <strong>Disclaimer &amp; Official References:</strong> Legislative updates summarized here are for general awareness based on the CGST, IGST, and UTGST (Amendment) Bills, 2026 introduced in the Lok Sabha on Dec 21, 2026 and passed by Lok Sabha on Dec 24, 2026, plus CBIC Notification No. 03/2026–Central Tax. Final enacted provisions take effect only upon Rajya Sabha passage, Presidential assent, and official Gazette notification. Verify applicability for your business with a Chartered Accountant or on official portals:{' '}
            <a
              href="https://www.cbic.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold text-blue-700 hover:underline"
            >
              cbic.gov.in <ArrowUpRight className="w-3 h-3" />
            </a>{' '}
            ·{' '}
            <a
              href="https://prsindia.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold text-blue-700 hover:underline"
            >
              prsindia.org <ArrowUpRight className="w-3 h-3" />
            </a>
            .
          </div>
        </section>

        {/* FAQs */}
        <section className="pt-6 border-t border-slate-200 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Frequently Asked Questions — GST Amendment Bills 2026
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="bg-sky-50/55 border border-sky-200 rounded-lg p-4 space-y-1.5"
              >
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      {/* Ad placement strictly below rich editorial content */}
      <AdSlot placementId="inline-banner" />
    </div>
  );
}
