import { ArrowRightLeft, Copy, Download, FileText, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { BillingDocument, DocumentType } from '../types/billing';
import { calculateDocumentTotals, formatMoney } from '../utils/calculations';

interface SavedDocumentsViewProps {
  documents: BillingDocument[];
  onOpenDocument: (doc: BillingDocument) => void;
  onDownloadPdf: (doc: BillingDocument) => void;
  onDuplicateDocument: (doc: BillingDocument) => void;
  onConvertQuotation: (doc: BillingDocument, targetType: 'gst' | 'normal') => void;
  onDeleteDocument: (id: string) => void;
  onCreateNew: (type: DocumentType) => void;
}

const TYPE_LABEL: Record<DocumentType, string> = {
  gst: 'GST Invoice',
  normal: 'Normal Bill',
  quotation: 'Quotation',
};

export function SavedDocumentsView({
  documents,
  onOpenDocument,
  onDownloadPdf,
  onDuplicateDocument,
  onConvertQuotation,
  onDeleteDocument,
  onCreateNew,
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Saved Bills & Quotations</h1>
          <p className="text-sm text-slate-600 mt-1">
            Re-open drafts, export PDFs anytime, or convert quotations directly into GST or normal bills.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onCreateNew('gst')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            New GST Bill
          </button>
          <button
            type="button"
            onClick={() => onCreateNew('normal')}
            className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            New Normal Bill
          </button>
          <button
            type="button"
            onClick={() => onCreateNew('quotation')}
            className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            New Quotation
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
              className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                filterType === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search number or client..."
            className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      </div>

      {/* Empty State or Table */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center mx-auto">
            <FileText className="w-5 h-5" />
          </div>
          <h2 className="font-display text-base font-bold text-slate-900">
            {documents.length === 0 ? 'No saved bills yet' : 'No matching documents'}
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {documents.length === 0
              ? 'Save any GST bill, normal bill, or quotation from the editor to keep it organized here in your browser.'
              : 'Try clearing your search query or switching the document type filter.'}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4 text-left">Document</th>
                <th className="py-3 px-4 text-left">Client</th>
                <th className="py-3 px-4 text-left">Issue Date</th>
                <th className="py-3 px-4 text-right">Amount</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((doc) => {
                const totals = calculateDocumentTotals(doc);
                return (
                  <tr key={doc.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900 font-mono-num">
                        {doc.docNumber || 'Untitled'}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {TYPE_LABEL[doc.type]}
                        {doc.items.length > 0 && ` · ${doc.items.length} item${doc.items.length > 1 ? 's' : ''}`}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">
                        {doc.buyer.company || doc.buyer.name || 'Walk-in / Unspecified'}
                      </div>
                      {doc.buyer.company && doc.buyer.name && (
                        <div className="text-xs text-slate-500">{doc.buyer.name}</div>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 font-mono-num whitespace-nowrap">
                      {doc.issueDate || '—'}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-900 font-mono-num whitespace-nowrap">
                      {formatMoney(totals.grandTotal, doc.currency)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenDocument(doc)}
                          className="px-2.5 py-1 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDownloadPdf(doc)}
                          title="Download PDF"
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Download className="w-3 h-3" />
                          <span>PDF</span>
                        </button>
                        {doc.type === 'quotation' && (
                          <button
                            type="button"
                            onClick={() => onConvertQuotation(doc, 'gst')}
                            title="Convert quotation to GST Tax Invoice"
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 hover:text-slate-900 border border-slate-300 bg-white hover:bg-slate-50 rounded transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <ArrowRightLeft className="w-3 h-3" />
                            <span>To GST Bill</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDuplicateDocument(doc)}
                          title="Duplicate"
                          className="p-1.5 text-slate-500 hover:text-slate-900 rounded hover:bg-slate-100 cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteDocument(doc.id)}
                          title="Delete"
                          className="p-1.5 text-slate-500 hover:text-red-600 rounded hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
