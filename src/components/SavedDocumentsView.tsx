import { ArrowRightLeft, Copy, Download, FileText, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { AdPlacementId, SponsorCreative } from '../config/ads';
import { BillingDocument, DocumentType } from '../types/billing';
import { calculateDocumentTotals, formatMoney } from '../utils/calculations';
import { AdSlot } from './AdSlot';

interface SavedDocumentsViewProps {
  documents: BillingDocument[];
  inlineCreative: SponsorCreative;
  onOpenDocument: (doc: BillingDocument) => void;
  onDownloadPdf: (doc: BillingDocument) => void;
  onDuplicateDocument: (doc: BillingDocument) => void;
  onConvertQuotation: (doc: BillingDocument, targetType: 'gst' | 'normal') => void;
  onDeleteDocument: (id: string) => void;
  onCreateNew: (type: DocumentType) => void;
  onOpenAdvertiseModal: (placementId: AdPlacementId) => void;
}

const TYPE_LABEL: Record<DocumentType, string> = {
  gst: 'GST Invoice',
  normal: 'Normal Bill',
  quotation: 'Quotation',
};

export function SavedDocumentsView({
  documents,
  inlineCreative,
  onOpenDocument,
  onDownloadPdf,
  onDuplicateDocument,
  onConvertQuotation,
  onDeleteDocument,
  onCreateNew,
  onOpenAdvertiseModal,
}: SavedDocumentsViewProps) {
  const [filterType, setFilterType] = useState<'all' | DocumentType>('all');
  const [query, setQuery] = useState('');

  const filtered = documents.filter((d) => {
    if (filterType !== 'all' && d.type !== filterType) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      d.docNumber.toLowerCase().includes(q) ||
      d.buyer.name.toLowerCase().includes(q) ||
      d.buyer.company.toLowerCase().includes(q) ||
      d.subject.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-indigo-50/80 border border-indigo-200 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Saved Bills &amp; Quotations
          </h1>
          <p className="text-sm text-slate-700 mt-1">
            Re-open saved bills stored in your browser, export PDFs anytime, or convert quotations into GST or normal bills.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onCreateNew('gst')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            New GST Bill
          </button>
          <button
            type="button"
            onClick={() => onCreateNew('normal')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            New Normal Bill
          </button>
          <button
            type="button"
            onClick={() => onCreateNew('quotation')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-800 rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            New Quotation
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-100/90 border border-slate-200 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md overflow-x-auto">
          {(
            [
              { id: 'all', label: 'All Documents' },
              { id: 'gst', label: 'GST Bills' },
              { id: 'normal', label: 'Normal Bills' },
              { id: 'quotation', label: 'Quotations' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                filterType === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bill no., buyer, subject..."
            className="w-full pl-9 pr-3 py-1.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      </div>

      {/* Document Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-3">
          <FileText className="w-8 h-8 text-slate-300 mx-auto" />
          <div className="font-display text-base font-semibold text-slate-900">
            {documents.length === 0 ? 'No saved bills yet' : 'No matching documents'}
          </div>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Click &ldquo;Save Bill&rdquo; in the document editor or after exporting a PDF to store bills and quotations here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filtered.map((doc) => {
            const totals = calculateDocumentTotals(doc);
            return (
              <div
                key={doc.id}
                className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="font-semibold text-slate-700 uppercase tracking-wide">
                      {TYPE_LABEL[doc.type]}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono-num font-bold text-slate-900">
                      {doc.docNumber || 'DRAFT'}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-500 font-mono-num">
                      {doc.issueDate || 'No date'}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-slate-900 truncate">
                    {doc.buyer.company || doc.buyer.name || 'Unnamed Customer'}
                    {doc.subject ? ` — ${doc.subject}` : ''}
                  </div>

                  <div className="text-xs text-slate-500">
                    {doc.items.length} {doc.items.length === 1 ? 'item' : 'items'}
                    {doc.buyer.gstin ? ` · Buyer GSTIN: ${doc.buyer.gstin}` : ''}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
                  <div className="text-left lg:text-right mr-2">
                    <div className="text-[11px] text-slate-500">Grand Total</div>
                    <div className="font-mono-num text-base font-bold text-slate-900">
                      {formatMoney(totals.grandTotal, doc.currency)}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenDocument(doc)}
                      className="px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-md transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownloadPdf(doc)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </button>

                    {doc.type === 'quotation' && (
                      <>
                        <button
                          type="button"
                          onClick={() => onConvertQuotation(doc, 'gst')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-md transition-colors cursor-pointer"
                        >
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                          <span>To GST Bill</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onConvertQuotation(doc, 'normal')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-md transition-colors cursor-pointer"
                        >
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                          <span>To Normal Bill</span>
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => onDuplicateDocument(doc)}
                      title="Duplicate"
                      className="p-1.5 text-blue-600 bg-blue-50/70 hover:bg-blue-100 border border-blue-200 rounded-md cursor-pointer transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteDocument(doc.id)}
                      title="Delete"
                      className="p-1.5 text-rose-600 bg-rose-50/70 hover:bg-rose-100 border border-rose-200 rounded-md cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <AdSlot
        placementId="inline-banner"
        creative={inlineCreative}
        onOpenAdvertiseModal={onOpenAdvertiseModal}
      />
    </div>
  );
}
