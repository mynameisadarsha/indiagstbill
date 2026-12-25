import { ArrowRight, ArrowUpRight, BookOpen, Calendar, FileText, Newspaper } from 'lucide-react';
import { useState } from 'react';
import { GST_KNOWLEDGE_PAGES, GstKnowledgeSlug } from '../data/gstKnowledgePages';
import { SEO_PAGES, SeoPageSlug } from '../data/seoPages';
import { AdSlot } from './AdSlot';

interface GstNewsViewProps {
  onOpenCalculator: () => void;
  onOpenGenerator: () => void;
  onOpenKnowledgePage: (slug: GstKnowledgeSlug) => void;
  onOpenSeoPage: (slug: SeoPageSlug) => void;
  onOpenAmendmentNews: () => void;
}

type NewsCategory = 'all' | 'council' | 'einvoice' | 'portal';

interface GstNewsArticle {
  id: string;
  category: Exclude<NewsCategory, 'all'>;
  categoryLabel: string;
  publishedLabel: string;
  reference: string;
  title: string;
  summary: string;
  analysis: string;
  keyPoints: string[];
  sourceName: string;
  sourceUrl: string;
}

const GST_NEWS_ITEMS: GstNewsArticle[] = [
  {
    id: 'cbic-auto-cancellation-2026',
    category: 'council',
    categoryLabel: 'GST Council & CBIC',
    publishedLabel: 'Effective Dec 1, 2026',
    reference: 'Notification No. 08/2026–Central Tax',
    title: 'CBIC Introduces System-Driven Automatic GST Registration Cancellation',
    summary:
      'Following the 57th GST Council recommendations, CBIC notified an automated, system-driven process for voluntary GST registration cancellation for eligible taxpayers starting December 1, 2026.',
    analysis:
      'Previously, small traders and startups shutting down a branch or falling below the turnover threshold often waited months for jurisdictional tax officers to verify voluntary cancellation applications, during which nil returns still had to be filed every month to avoid late fees. Under the updated workflow, the GST common portal validates key risk parameters electronically—removing the earlier ₹2.5 lakh Input Tax Credit (ITC) bottleneck and easing upfront GSTR-10 final return dependencies—so compliant MSMEs receive faster automated approval.',
    keyPoints: [
      'Removes earlier ₹2.5 lakh ITC threshold bottlenecks for eligible voluntary exits.',
      'Streamlines initial constraints around prior GSTR-10 final return conditions.',
      'Reduces manual officer follow-ups and recurring nil-return late fees for closing businesses.',
    ],
    sourceName: 'CBIC Official Portal',
    sourceUrl: 'https://www.cbic.gov.in',
  },
  {
    id: 'gstn-rcm-einvoice-2027',
    category: 'einvoice',
    categoryLabel: 'E-Invoicing & RCM',
    publishedLabel: 'Upcoming Jan 1, 2027',
    reference: 'GSTN Advisory · RCMDOM & RCMIMP',
    title: 'E-Invoicing Mandate Expanding to RCM Self-Invoices (RCMDOM & RCMIMP)',
    summary:
      'GSTN issued an advisory detailing the expansion of e-invoicing to recipient-generated self-invoices under the Reverse Charge Mechanism (RCM), with voluntary adoption opening ahead of the January 1, 2027 mandate.',
    analysis:
      'Under Section 31(3)(f) of the CGST Act, registered businesses receiving specified taxable goods or services from unregistered suppliers—or importing services from abroad—must issue a self-invoice and pay tax under Reverse Charge. By introducing dedicated document codes RCMDOM (domestic unregistered vendor purchases) and RCMIMP (import of services) on the Invoice Registration Portal (IRP), tax authorities aim to reconcile self-assessed RCM liabilities directly with GSTR-3B and eliminate clerical mismatches during audits.',
    keyPoints: [
      'RCMDOM covers taxable domestic supplies received from unregistered vendors.',
      'RCMIMP covers import of services from overseas suppliers under reverse charge.',
      'Applies to taxpayers already covered by the ₹5 Crore AATO e-invoicing threshold.',
    ],
    sourceName: 'GST Portal Advisories',
    sourceUrl: 'https://www.gst.gov.in',
  },
  {
    id: 'gstn-ims-gstr1a-sync',
    category: 'portal',
    categoryLabel: 'GST Portal & Returns',
    publishedLabel: 'Active on GST Portal',
    reference: 'IMS + GSTR-1A Integration',
    title: 'Invoice Management System (IMS) & GSTR-1A Reconciliation Upgrades',
    summary:
      'GSTN rolled out enhancements to the Invoice Management System (IMS), allowing buyers to record remarks when rejecting or keeping supplier invoices pending, alongside an Excel-based IMS Offline Tool.',
    analysis:
      'The Invoice Management System sits between a supplier’s GSTR-1 filing and the buyer’s GSTR-2B auto-drafted credit statement. If a supplier makes an error in GSTIN, taxable value, or HSN code, they can correct it immediately using Form GSTR-1A before filing GSTR-3B, and the correction syncs straight into the buyer’s IMS inbox. Issuing accurate Tax Invoices with clean HSN/SAC summaries from the start ensures your buyers accept your bills without marking them pending or rejected.',
    keyPoints: [
      'Supplier corrections filed via GSTR-1A sync dynamically into the buyer’s IMS dashboard.',
      'Buyers can declare availed ITC, record rejection remarks, or reverse credit cleanly.',
      'Unacted records are deemed accepted and flow automatically into GSTR-2B.',
    ],
    sourceName: 'GSTN Portal',
    sourceUrl: 'https://www.gst.gov.in',
  },
  {
    id: 'cbic-section-16a-itc-reform',
    category: 'council',
    categoryLabel: 'GST Council & CBIC',
    publishedLabel: 'Draft Reform Proposal',
    reference: 'Section 16(2)(c) & New Section 16A',
    title: 'Proposed GST Law Overhaul to Protect Genuine Buyers’ Input Tax Credit',
    summary:
      'CBIC forwarded draft amendments to the GST Council Secretariat aimed at safeguarding bona fide recipients from supplier tax defaults while targeting fraudulent invoice issuers.',
    analysis:
      'One of the biggest compliance concerns for Indian MSMEs has been Section 16(2)(c), where a genuine buyer who already paid the invoice amount and GST to a vendor could face ITC reversal demands if the vendor later failed to deposit tax with the government. The proposed Section 16A framework separates genuine commercial transactions supported by valid tax invoices, e-way bills, and bank payments from shell-company fake billing rings, giving compliant small businesses far greater certainty.',
    keyPoints: [
      'Proposes introducing Section 16A to isolate and penalize fake-invoice networks directly.',
      'Refines Section 16(2)(c) conditions to protect buyers with genuine payment & goods trail.',
      'Designed to cut prolonged ITC litigation and blocked working capital for compliant MSMEs.',
    ],
    sourceName: 'CBIC Updates',
    sourceUrl: 'https://www.cbic.gov.in',
  },
  {
    id: 'eway-bill-metro-rail-portal',
    category: 'einvoice',
    categoryLabel: 'E-Invoicing & E-Way',
    publishedLabel: 'Portal Update',
    reference: 'E-Way Bill & CBIC Tax Portal',
    title: 'Metro Rail Added to E-Way Bill Transport Modes & Unified CBIC Tax Portal Launched',
    summary:
      'GSTN integrated Metro Rail as an official mode of transport on the E-Way Bill system, while CBIC launched an upgraded unified tax information portal and table-wise GSTR-9 / GSTR-9C annual return guides.',
    analysis:
      'Whenever consignment value exceeds ₹50,000 for inter-state (or notified intra-state) movement of goods, generating an E-Way Bill with accurate invoice number, HSN code, and transport mode is mandatory. Adding Metro Rail reflects growing urban courier and parcel cargo usage across Bengaluru, Delhi NCR, and Mumbai, while the unified CBIC portal consolidates GST acts, CGST rules, rate notifications, and circulars in one searchable location.',
    keyPoints: [
      'Urban logistics operators can now select Metro Rail directly while generating E-Way Bills.',
      'Unified CBIC portal centralizes GST rules, circulars, forms, and HSN rate notifications.',
      'Updated GSTR-9 & GSTR-9C instructions clarify annual return table reporting.',
    ],
    sourceName: 'CBIC & GSTN',
    sourceUrl: 'https://www.cbic.gov.in',
  },
  {
    id: 'hsn-table12-gstr1-validation',
    category: 'portal',
    categoryLabel: 'GST Portal & Returns',
    publishedLabel: 'Mandatory Compliance',
    reference: 'GSTR-1 Table 12 · B2B & B2C Split',
    title: 'Strict HSN Summary Reporting in GSTR-1 Table 12 (Separate B2B & B2C Rows)',
    summary:
      'GSTN enforced Phase-III validation in GSTR-1 Table 12, requiring taxpayers to select HSN codes from the portal dropdown and bifurcate B2B and B2C HSN summaries separately.',
    analysis:
      'Taxpayers can no longer type free-text descriptions without valid HSN codes in GSTR-1 Table 12. Every invoice you issue should therefore carry accurate 4-digit (turnover up to ₹5 Crore) or 6-digit (turnover above ₹5 Crore) HSN/SAC codes per item row. Having an automatic HSN/SAC Tax Summary table at the bottom of each GST Tax Invoice PDF makes monthly GSTR-1 filing dramatically faster and eliminates mismatch errors.',
    keyPoints: [
      'Table 12 of GSTR-1 is split into separate B2B supplies and B2C supplies tabs.',
      'Validates taxable value and tax breakup against main invoice tables before filing.',
      'Accurate HSN/SAC codes on daily bills prevent last-minute return filing delays.',
    ],
    sourceName: 'GSTN Return Advisory',
    sourceUrl: 'https://www.gst.gov.in',
  },
  {
    id: 'invoice-series-new-financial-year',
    category: 'council',
    categoryLabel: 'GST Council & CBIC',
    publishedLabel: 'Annual Rule 46 Reminder',
    reference: 'Rule 46(b) · CGST Rules, 2017',
    title: 'Why Businesses Must Start a Fresh Sequential Invoice Series Every Financial Year',
    summary:
      'Under Rule 46(b) of the CGST Rules, GST-registered businesses must maintain a unique, consecutive invoice numbering series for each financial year (April 1 to March 31).',
    analysis:
      'Reusing old invoice numbers across two different financial years—or leaving unexplained gaps—often triggers automated scrutiny flags during GSTR-1 matching and GST audits. Best practice is to embed the financial year inside your prefix (for example INV/26-27/001 or INV-2026-001), keep the total string under 16 characters, and separate regular Tax Invoices from Non-GST Bills of Supply and Commercial Quotations.',
    keyPoints: [
      'Maximum allowed invoice number length under GST rules is 16 characters.',
      'Permitted characters are alphabets, numerals, hyphen (-), and slash (/).',
      'Separate serial sequences can be maintained for different branches or document types.',
    ],
    sourceName: 'CBIC CGST Rules',
    sourceUrl: 'https://www.cbic.gov.in',
  },
  {
    id: 'b2b-gstin-place-of-supply-checks',
    category: 'einvoice',
    categoryLabel: 'E-Invoicing & Billing',
    publishedLabel: 'Compliance Guide',
    reference: 'IGST Act Section 10 & 12',
    title: 'Avoiding Common Place of Supply Errors Between CGST+SGST and IGST',
    summary:
      'Charging CGST + SGST when IGST was applicable (or vice versa) is one of the most frequent GST billing mistakes—potentially blocking a customer’s Input Tax Credit.',
    analysis:
      'Even if a buyer asks you to bill a branch in another state, Place of Supply for goods generally follows where the movement of goods terminates for delivery, while services usually follow the registered location of the recipient (with exceptions like immovable property or hotel/restaurant services). Checking the 2-digit State Code on both seller and buyer GSTINs before exporting your Tax Invoice PDF prevents costly credit notes and Section 77 refund claims.',
    keyPoints: [
      'Same 2-digit state code between supplier and Place of Supply = CGST + SGST (50/50 split).',
      'Different state codes between supplier and Place of Supply = 100% IGST.',
      'Wrong tax head cannot simply be adjusted—it requires fresh payment and refund claims.',
    ],
    sourceName: 'CBIC IGST Act',
    sourceUrl: 'https://www.cbic.gov.in',
  },
];

export function GstNewsView({
  onOpenCalculator,
  onOpenGenerator,
  onOpenKnowledgePage,
  onOpenSeoPage,
  onOpenAmendmentNews,
}: GstNewsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('all');

  const filteredNews =
    selectedCategory === 'all'
      ? GST_NEWS_ITEMS
      : GST_NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <header className="bg-indigo-50/80 border border-indigo-200 rounded-lg p-5 sm:p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 uppercase tracking-wider">
            <Newspaper className="w-3.5 h-3.5" />
            <span>India GST Updates &amp; CBIC Circulars</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
            Latest GST News, CBIC Notifications &amp; Billing Guides in India
          </h1>
          <p className="text-sm text-slate-700 mt-1.5 max-w-2xl leading-relaxed">
            Stay informed with practical coverage of GST Council decisions, CBIC circulars, Invoice Management System (IMS) reconciliation, HSN Table 12 rules, e-invoicing mandates, and Place of Supply compliance for Indian small businesses.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenGenerator}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors whitespace-nowrap cursor-pointer"
          >
            Create Free GST Bill
          </button>
          <button
            type="button"
            onClick={onOpenCalculator}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-md shadow-xs transition-colors whitespace-nowrap cursor-pointer"
          >
            Open GST Calculator
          </button>
        </div>
      </header>

      {/* Featured Dedicated News Page: Parliament GST Amendment Bills 2026 */}
      <section className="bg-amber-50/75 border border-amber-300 rounded-lg p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-amber-900 uppercase tracking-wider">
            <span>Latest Parliament Update</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">Dec 25, 2026</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            Parliament Approves GST Amendment Bills 2026 (CGST, IGST &amp; UTGST) — Previous vs. New Rules
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Lok Sabha passed the GST Amendment Bills on Dec 24, 2026: Section 69 arrest powers removed, prosecution threshold raised to ₹5 crore, no Show Cause Notice below ₹10,000, blocked ITC relaxed under Section 17(5), and automated refunds under Section 54.
          </p>
        </div>

        <a
          href="/gst-amendment-bills-2026-parliament-approval"
          onClick={(e) => {
            e.preventDefault();
            onOpenAmendmentNews();
          }}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0"
        >
          <span>Read Full Comparison (Before vs. Now)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </section>

      {/* Category Filter */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit max-w-full overflow-x-auto">
        {(
          [
            { id: 'all', label: 'All GST Articles' },
            { id: 'council', label: 'GST Council & CBIC' },
            { id: 'einvoice', label: 'E-Invoicing & E-Way' },
            { id: 'portal', label: 'GST Portal & Returns' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSelectedCategory(tab.id)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === tab.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Rich Multi-Paragraph News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredNews.map((article) => (
          <article
            key={article.id}
            className="bg-sky-50/45 border border-sky-200 rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                <span className="font-semibold text-indigo-800 uppercase tracking-wide">
                  {article.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-num">
                  <Calendar className="w-3 h-3" />
                  {article.publishedLabel}
                </span>
              </div>

              <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {article.title}
              </h2>

              <div className="text-[11px] font-mono-num text-slate-500">
                Ref: {article.reference}
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {article.summary}
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {article.analysis}
              </p>

              <ul className="space-y-1.5 pt-1">
                {article.keyPoints.map((point, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <span className="text-indigo-500 font-bold leading-5" aria-hidden="true">
                      •
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-sky-200/80 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-600">Reference: {article.sourceName}</span>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Visit Official Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* GST Knowledge Guides Section */}
      <section className="bg-teal-50/60 border border-teal-200 rounded-lg p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-teal-200/80">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>GST Knowledge Guides</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-1">
              Complete Indian GST Guides, Court Cases, Returns &amp; E-Way Bill Rules
            </h2>
          </div>
          <span className="text-xs font-medium text-teal-800">
            {GST_KNOWLEDGE_PAGES.length} Detailed Guides
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {GST_KNOWLEDGE_PAGES.map((guide) => (
            <a
              key={guide.slug}
              href={guide.path}
              onClick={(e) => {
                e.preventDefault();
                onOpenKnowledgePage(guide.slug);
              }}
              className="group bg-white border border-teal-200/90 hover:border-teal-500 rounded-lg p-4 flex flex-col justify-between gap-2.5 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-teal-800">
                  {guide.shortLabel} · {guide.readTime}
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 group-hover:text-teal-800 leading-snug">
                  {guide.navLabel}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {guide.subtitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 group-hover:underline underline-offset-4 pt-1">
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Popular GST Billing Pages Section */}
      <section className="bg-amber-50/60 border border-amber-200 rounded-lg p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-amber-200/80">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>Popular GST Billing Pages</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-1">
              Free Online GST Invoice, Bill Maker &amp; PDF Generator Tools
            </h2>
          </div>
          <span className="text-xs font-medium text-amber-800">
            {SEO_PAGES.length} Free Billing Pages
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SEO_PAGES.map((page) => (
            <a
              key={page.slug}
              href={page.path}
              onClick={(e) => {
                e.preventDefault();
                onOpenSeoPage(page.slug);
              }}
              className="group bg-white border border-amber-200/90 hover:border-amber-500 rounded-lg p-4 flex flex-col justify-between gap-2.5 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-amber-800">
                  {page.kicker}
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 group-hover:text-amber-800 leading-snug">
                  {page.navLabel}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {page.subtitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 group-hover:underline underline-offset-4 pt-1">
                <span>Open Billing Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

      <AdSlot placementId="inline-banner" />
    </div>
  );
}
