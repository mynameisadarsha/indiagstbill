import { ArrowRight, BookOpen, Calculator, Clock, FileText } from 'lucide-react';
import {
  GST_KNOWLEDGE_PAGES,
  GstKnowledgePage,
  GstKnowledgeSlug,
} from '../data/gstKnowledgePages';
import { AdSlot } from './AdSlot';

interface GstKnowledgePageViewProps {
  page: GstKnowledgePage;
  onSelectGuide: (slug: GstKnowledgeSlug) => void;
  onOpenGenerator: () => void;
  onOpenCalculator: () => void;
}

export function GstKnowledgePageView({
  page,
  onSelectGuide,
  onOpenGenerator,
  onOpenCalculator,
}: GstKnowledgePageViewProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Guide Switcher Strip */}
      <nav
        aria-label="GST Knowledge Center Guides"
        className="bg-slate-100/90 border border-slate-200 rounded-lg p-3 space-y-2"
      >
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 px-1">
          <BookOpen className="w-3.5 h-3.5 text-indigo-700" />
          <span>GST Knowledge Center — All {GST_KNOWLEDGE_PAGES.length} India GST Guides</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {GST_KNOWLEDGE_PAGES.map((item) => {
            const isActive = item.slug === page.slug;
            return (
              <a
                key={item.slug}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectGuide(item.slug);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:text-indigo-700'
                }`}
              >
                {item.shortLabel}
              </a>
            );
          })}
        </div>
      </nav>

      {/* Article Hero Header */}
      <header className="bg-indigo-50/80 border border-indigo-200 rounded-lg p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-indigo-800 font-semibold">
          <span className="uppercase tracking-wider">{page.kicker}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 font-mono-num text-slate-600 font-medium">
            <Clock className="w-3.5 h-3.5" />
            {page.readTime}
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {page.h1}
        </h1>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
          {page.subtitle}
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
        </div>
      </header>

      {/* Main Editorial Article Sections */}
      <article className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-8">
        {page.sections.map((section, idx) => (
          <section
            key={section.heading}
            className={`space-y-3.5 ${idx > 0 ? 'pt-6 border-t border-slate-200' : ''}`}
          >
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              {section.heading}
            </h2>

            {section.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="text-sm text-slate-700 leading-relaxed max-w-4xl">
                {para}
              </p>
            ))}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-2 list-disc pl-5 text-sm text-slate-700 max-w-4xl">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="leading-relaxed">
                    {bullet}
                  </li>
                ))}
              </ul>
            )}

            {section.table && (
              <div className="overflow-x-auto border border-slate-200 rounded-lg mt-2">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-sky-50 border-b border-slate-200 text-slate-900">
                      {section.table.headers.map((header) => (
                        <th key={header} className="py-2.5 px-4 text-left font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2.5 px-4 align-top leading-relaxed ${
                              cIdx === 0 ? 'font-semibold text-slate-900' : ''
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.callout && (
              <div className="bg-teal-50/75 border border-teal-200 rounded-lg p-4 space-y-1 max-w-4xl">
                <div className="text-xs font-bold text-teal-900 uppercase tracking-wide">
                  {section.callout.title}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {section.callout.body}
                </p>
              </div>
            )}
          </section>
        ))}

        {/* FAQs */}
        {page.faqs.length > 0 && (
          <section className="pt-6 border-t border-slate-200 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {page.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-sky-50/55 border border-sky-200 rounded-lg p-4 space-y-1.5"
                >
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Ad placement strictly below rich editorial guide */}
      <AdSlot placementId="inline-banner" />

      {/* Continue Reading All GST Guides */}
      <section className="bg-indigo-50/60 border border-indigo-200 rounded-lg p-5 space-y-3">
        <h2 className="font-display text-sm font-bold text-slate-900">
          Explore More India GST Guides &amp; Tutorials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {GST_KNOWLEDGE_PAGES.filter((g) => g.slug !== page.slug).map((guide) => (
            <a
              key={guide.slug}
              href={guide.path}
              onClick={(e) => {
                e.preventDefault();
                onSelectGuide(guide.slug);
              }}
              className="p-3 bg-white hover:bg-blue-600 text-slate-800 hover:text-white border border-indigo-200 rounded-md transition-colors space-y-1"
            >
              <div className="text-xs font-bold leading-snug">{guide.navLabel}</div>
              <div className="text-[11px] opacity-80">{guide.readTime}</div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
