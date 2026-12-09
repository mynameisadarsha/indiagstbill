import { ArrowRight, Calculator, CheckCircle2, FileText } from 'lucide-react';
import { SEO_PAGES, SeoPageConfig, SeoPageSlug } from '../data/seoPages';
import { DocumentType } from '../types/billing';
import { AdSlot } from './AdSlot';

interface SeoLandingPageViewProps {
  page: SeoPageConfig;
  onStartBilling: (docType: DocumentType) => void;
  onOpenCalculator: () => void;
  onNavigateSeoPage: (slug: SeoPageSlug) => void;
}

export function SeoLandingPageView({
  page,
  onStartBilling,
  onOpenCalculator,
  onNavigateSeoPage,
}: SeoLandingPageViewProps) {
  const relatedPages = SEO_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Primary Hero Section */}
      <header className="bg-indigo-50/80 border border-indigo-200 rounded-lg p-6 sm:p-8 space-y-5">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-semibold text-indigo-700 uppercase tracking-wider">
            {page.kicker}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {page.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{page.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onStartBilling(page.defaultDocType)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>{page.primaryCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onStartBilling('normal')}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md shadow-xs transition-colors whitespace-nowrap cursor-pointer"
          >
            Create Normal Bill
          </button>

          <button
            type="button"
            onClick={() => onStartBilling('quotation')}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-md shadow-xs transition-colors whitespace-nowrap cursor-pointer"
          >
            Create Quotation
          </button>

          <button
            type="button"
            onClick={onOpenCalculator}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-md shadow-xs transition-colors whitespace-nowrap cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>GST Calculator</span>
          </button>
        </div>
      </header>

      {/* Feature Highlights */}
      <section aria-label="Key capabilities" className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {page.highlights.map((item) => (
          <article
            key={item.title}
            className="bg-sky-50/60 border border-sky-200 rounded-lg p-5 space-y-2"
          >
            <h2 className="font-display text-base font-bold text-slate-900">{item.title}</h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{item.body}</p>
          </article>
        ))}
      </section>

      {/* Step-by-Step Workflow */}
      <section className="bg-emerald-50/55 border border-emerald-200 rounded-lg p-6 space-y-5">
        <h2 className="font-display text-lg font-bold text-slate-900">
          How to Use {page.h1} in 3 Simple Steps
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {page.steps.map((s) => (
            <div key={s.step} className="space-y-1.5">
              <div className="font-mono-num text-xs font-bold text-slate-500">STEP {s.step}</div>
              <h3 className="font-display text-sm font-bold text-slate-900">{s.title}</h3>
              <p className="text-xs text-slate-700 leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Editorial Guide Specific to This Topic */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3.5">
        <h2 className="font-display text-lg font-bold text-slate-900">{page.guideTitle}</h2>
        <div className="space-y-3 text-sm text-slate-700 leading-relaxed max-w-4xl">
          {page.guideParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* Ad placement strictly beside/below rich guide content */}
      <AdSlot placementId="inline-banner" />

      {/* Checklist & FAQs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-teal-50/60 border border-teal-200 rounded-lg p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-slate-900">{page.checklistTitle}</h2>
          <ul className="space-y-2.5">
            {page.checklist.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-7 bg-slate-100/80 border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-slate-900">
            Frequently Asked Questions — {page.h1}
          </h2>
          <div className="divide-y divide-slate-200">
            {page.faqs.map((faq, idx) => (
              <div key={idx} className="py-3 first:pt-0 last:pb-0">
                <h3 className="text-sm font-semibold text-slate-900">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Internal Links to All Related GST Billing Pages */}
      <section className="bg-indigo-50/60 border border-indigo-200 rounded-lg p-5 space-y-3">
        <h2 className="font-display text-sm font-bold text-slate-900">
          More Free Indian GST Billing Pages
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {relatedPages.map((rel) => (
            <a
              key={rel.slug}
              href={rel.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSeoPage(rel.slug);
              }}
              className="px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-600 hover:text-white border border-indigo-200 rounded-md transition-colors"
            >
              {rel.navLabel}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
