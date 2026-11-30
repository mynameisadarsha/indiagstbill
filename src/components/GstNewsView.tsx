import { ArrowUpRight, Calendar, Newspaper } from 'lucide-react';
import { useState } from 'react';
import { AdPlacementId, SponsorCreative } from '../config/ads';
import { AdSlot } from './AdSlot';

interface GstNewsViewProps {
  inlineCreative: SponsorCreative;
  onOpenAdvertiseModal: (placementId: AdPlacementId) => void;
  onOpenCalculator: () => void;
  onOpenGenerator: () => void;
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
    keyPoints: [
      'Removes earlier ₹2.5 lakh ITC threshold bottlenecks for eligible exits.',
      'Streamlines initial constraints around prior GSTR-10 final return conditions.',
      'Aims to reduce manual officer delays for small businesses closing operations.',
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
    keyPoints: [
      'RCMDOM covers taxable domestic supplies received from unregistered vendors.',
      'RCMIMP covers import of services from overseas suppliers under reverse charge.',
      'Businesses are advised to update ERP and billing workflows during the trial window.',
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
    keyPoints: [
      'Supplier corrections filed via GSTR-1A sync dynamically into the buyer’s IMS dashboard.',
      'Buyers can declare availed ITC and execute partial or full ITC reversals.',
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
    keyPoints: [
      'Proposes introducing Section 16A to isolate fake-invoice networks specifically.',
      'Refines Section 16(2)(c) conditions while preserving genuine tax payment verification.',
      'Designed to cut prolonged ITC litigation for compliant MSMEs.',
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
    keyPoints: [
      'Urban logistics operators can now select Metro Rail directly while generating E-Way Bills.',
      'Unified CBIC portal centralizes GST rules, circulars, forms, and notifications.',
      'Updated GSTR-9 & GSTR-9C instructions clarify annual return table reporting.',
    ],
    sourceName: 'CBIC & GSTN',
    sourceUrl: 'https://www.cbic.gov.in',
  },
];

export function GstNewsView({
  inlineCreative,
  onOpenAdvertiseModal,
  onOpenCalculator,
  onOpenGenerator,
}: GstNewsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('all');

  const filteredNews =
    selectedCategory === 'all'
      ? GST_NEWS_ITEMS
      : GST_NEWS_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <header className="bg-indigo-50/80 border border-indigo-200 rounded-lg p-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 uppercase tracking-wider">
            <Newspaper className="w-3.5 h-3.5" />
            <span>India GST Updates &amp; CBIC Circulars</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
            Latest GST News &amp; GST Portal Updates in India
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Stay updated with recent GST Council decisions, CBIC notifications, Invoice Management System (IMS) changes, e-invoicing mandates, and E-Way Bill rules.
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

      {/* Category Filter */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit max-w-full overflow-x-auto">
        {(
          [
            { id: 'all', label: 'All GST News' },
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

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredNews.map((article) => (
          <article
            key={article.id}
            className="bg-sky-50/45 border border-sky-200 rounded-lg p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                <span className="font-semibold text-slate-700 uppercase tracking-wide">
                  {article.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-mono-num">
                  <Calendar className="w-3 h-3" />
                  {article.publishedLabel}
                </span>
              </div>

              <h2 className="font-display text-base font-bold text-slate-900 leading-snug">
                {article.title}
              </h2>

              <div className="text-[11px] font-mono-num text-slate-500">
                Ref: {article.reference}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{article.summary}</p>

              <ul className="space-y-1.5 pt-1">
                {article.keyPoints.map((point, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <span className="text-slate-400 font-bold leading-5" aria-hidden="true">
                      •
                    </span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-500">Official Portal: {article.sourceName}</span>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Visit Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <AdSlot
        placementId="inline-banner"
        creative={inlineCreative}
        onOpenAdvertiseModal={onOpenAdvertiseModal}
      />
    </div>
  );
}
