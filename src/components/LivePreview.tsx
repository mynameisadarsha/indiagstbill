import { Download, Printer, ZoomIn, ZoomOut } from 'lucide-react';
import { useState } from 'react';
import { BillingDocument, TemplateStyle } from '../types/billing';
import {
  amountToWords,
  calculateDocumentTotals,
  formatDisplayDate,
  formatMoney,
  getPdfFilename,
} from '../utils/calculations';
import { getStateName } from '../data/indianStates';

interface LivePreviewProps {
  doc: BillingDocument;
  onChangeTemplate: (style: TemplateStyle) => void;
  onDownloadPdf: () => void;
}

export function LivePreview({ doc, onChangeTemplate, onDownloadPdf }: LivePreviewProps) {
  const [compactZoom, setCompactZoom] = useState(false);
  const totals = calculateDocumentTotals(doc);
  const accent = doc.accentColor || '#0F172A';

  const docHeading = doc.titleOverride.trim()
    ? doc.titleOverride.trim().toUpperCase()
    : doc.type === 'gst'
      ? 'TAX INVOICE'
      : doc.type === 'quotation'
        ? 'QUOTATION'
        : 'BILL / RECEIPT';

  const hasDiscount = doc.items.some((i) => Number(i.discount) > 0);
  const hasBank =
    doc.seller.bankName ||
    doc.seller.accountNumber ||
    doc.seller.ifscCode ||
    doc.seller.upiId;
  const showSignatoryBlock =
    doc.showAuthorizedSignature ?? Boolean(doc.seller.signatureDataUrl || doc.seller.sealDataUrl);

  return (
    <div className="flex flex-col gap-3">
      {/* Preview Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-white border border-slate-200 rounded-lg">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
          {(['classic', 'modern', 'executive'] as TemplateStyle[]).map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => onChangeTemplate(style)}
              className={`px-3 py-1 text-xs font-semibold rounded capitalize whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                doc.templateStyle === style
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              {style}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCompactZoom((z) => !z)}
            title={compactZoom ? 'Expand preview' : 'Fit preview'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {compactZoom ? <ZoomIn className="w-3.5 h-3.5" /> : <ZoomOut className="w-3.5 h-3.5" />}
            <span>{compactZoom ? '100%' : 'Compact'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* A4 Paper Sheet */}
      <div className="overflow-x-auto pb-4">
        <div
          className={`print-only-sheet bg-white border border-slate-200 shadow-sm mx-auto text-slate-900 transition-transform origin-top ${
            compactZoom ? 'scale-[0.88]' : 'scale-100'
          }`}
          style={{
            minHeight: '780px',
            width: '100%',
            maxWidth: '794px',
          }}
        >
          {/* Modern Top Accent Strip */}
          {doc.templateStyle === 'modern' && (
            <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />
          )}

          {/* Header */}
          {doc.templateStyle === 'executive' ? (
            <div
              className="px-7 py-5 text-white flex items-center justify-between gap-6"
              style={{ backgroundColor: accent }}
            >
              <div className="flex items-center gap-4 min-w-0">
                {doc.seller.logoDataUrl && (
                  <img
                    src={doc.seller.logoDataUrl}
                    alt="Business logo"
                    className="w-12 h-12 object-contain bg-white rounded p-1 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold tracking-tight truncate">
                    {doc.seller.name || 'Your Business Name'}
                  </h2>
                  <p className="text-xs text-white/85 mt-0.5 truncate">
                    {[
                      totals.isGstActive && doc.seller.gstin ? `GSTIN: ${doc.seller.gstin}` : '',
                      doc.seller.phone,
                      doc.seller.email,
                    ]
                      .filter(Boolean)
                      .join(' · ') || 'Add your business contact details'}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-display text-xl font-bold tracking-wide">{docHeading}</div>
                <div className="font-mono-num text-xs text-white/85 mt-0.5">
                  # {doc.docNumber || 'DRAFT'}
                </div>
              </div>
            </div>
          ) : (
            <div className="px-7 pt-6 pb-4 border-b border-slate-200 flex items-start justify-between gap-6">
              <div className="flex items-start gap-3.5 min-w-0">
                {doc.seller.logoDataUrl && (
                  <img
                    src={doc.seller.logoDataUrl}
                    alt="Business logo"
                    className="w-14 h-14 object-contain border border-slate-200 rounded p-1 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <h2 className="font-display text-base font-bold text-slate-900 leading-snug">
                    {doc.seller.name || 'Your Business Name'}
                  </h2>
                  {doc.seller.address && (
                    <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed max-w-sm whitespace-pre-line">
                      {doc.seller.address}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-600 mt-1">
                    {[doc.seller.phone ? `Ph: ${doc.seller.phone}` : '', doc.seller.email]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                  {(() => {
                    const showGstin = totals.isGstActive && Boolean(doc.seller.gstin.trim());
                    const cleanedGstin = doc.seller.gstin.trim().toUpperCase();
                    const derivedPan =
                      doc.type === 'gst' && cleanedGstin.length >= 12
                        ? cleanedGstin.slice(2, 12)
                        : '';
                    if (!showGstin && !derivedPan) return null;
                    return (
                      <p className="text-[11px] font-semibold text-slate-800 mt-1 font-mono-num">
                        {[showGstin ? `GSTIN: ${doc.seller.gstin}` : '', derivedPan ? `PAN: ${derivedPan}` : '']
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    );
                  })()}
                </div>
              </div>

              <div className="text-right shrink-0">
                <div
                  className="font-display text-xl font-bold tracking-tight"
                  style={{ color: accent }}
                >
                  {docHeading}
                </div>
                <div className="font-mono-num text-xs font-semibold text-slate-600 mt-1">
                  No: {doc.docNumber || 'DRAFT'}
                </div>
              </div>
            </div>
          )}

          {/* Body Container */}
          <div className="px-7 py-5 space-y-5">
            {/* Parties & Metadata */}
            <div className="grid grid-cols-12 gap-6 text-[11px]">
              <div className="col-span-7 space-y-2">
                {doc.templateStyle === 'executive' && doc.seller.address && (
                  <div className="mb-2">
                    <div className="text-[10px] font-semibold text-slate-400 tracking-wide">
                      FROM ADDRESS
                    </div>
                    <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                      {doc.seller.address}
                    </p>
                  </div>
                )}

                <div>
                  <div className="text-[10px] font-semibold text-slate-400 tracking-wide">
                    {doc.type === 'quotation' ? 'QUOTATION FOR' : 'BILL TO'}
                  </div>
                  <div className="text-[13px] font-bold text-slate-900 mt-0.5">
                    {doc.buyer.company || doc.buyer.name || 'Customer Name'}
                  </div>
                  {doc.buyer.company && doc.buyer.name && (
                    <div className="text-slate-700 mt-0.5">Attn: {doc.buyer.name}</div>
                  )}
                  {doc.buyer.address && (
                    <div className="text-slate-600 mt-0.5 leading-relaxed whitespace-pre-line">
                      {doc.buyer.address}
                    </div>
                  )}
                  {(doc.buyer.phone || doc.buyer.email) && (
                    <div className="text-slate-600 mt-0.5">
                      {[doc.buyer.phone ? `Ph: ${doc.buyer.phone}` : '', doc.buyer.email]
                        .filter(Boolean)
                        .join(' · ')}
                    </div>
                  )}
                  {totals.isGstActive && doc.buyer.gstin && (
                    <div className="font-semibold text-slate-800 mt-1 font-mono-num">
                      GSTIN: {doc.buyer.gstin}
                    </div>
                  )}
                  {totals.isGstActive && doc.buyer.stateCode && (
                    <div className="text-slate-600 mt-0.5">
                      Place of Supply: {getStateName(doc.buyer.stateCode)}
                    </div>
                  )}
                </div>
              </div>

              <div className="col-span-5 space-y-1.5">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">
                    {doc.type === 'quotation'
                      ? 'Quote No.'
                      : doc.type === 'gst'
                        ? 'Invoice No.'
                        : 'Bill No.'}
                  </span>
                  <span className="font-semibold text-slate-900 font-mono-num">
                    {doc.docNumber || '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Issue Date</span>
                  <span className="font-medium text-slate-900 font-mono-num whitespace-nowrap">
                    {formatDisplayDate(doc.issueDate)}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">
                    {doc.type === 'quotation' ? 'Valid Until' : 'Due Date'}
                  </span>
                  <span className="font-medium text-slate-900 font-mono-num whitespace-nowrap">
                    {formatDisplayDate(doc.dueDate)}
                  </span>
                </div>
                {doc.referenceNo && (
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Reference / PO</span>
                    <span className="font-medium text-slate-900 font-mono-num">
                      {doc.referenceNo}
                    </span>
                  </div>
                )}
                {doc.type === 'gst' && (
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Tax Regime</span>
                    <span className="font-medium text-slate-900">
                      {totals.isInterState ? 'IGST (Inter-State)' : 'CGST + SGST'}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Subject */}
            {doc.subject.trim() && (
              <div
                className="px-3 py-2 rounded text-[11px] font-semibold"
                style={{ backgroundColor: `${accent}12`, color: accent }}
              >
                Subject: {doc.subject}
              </div>
            )}

            {/* Line Items Table */}
            <div className="border border-slate-200 rounded overflow-hidden">
              <table className="w-full text-[11px] border-collapse">
                <thead>
                  <tr className="text-white" style={{ backgroundColor: accent }}>
                    <th className="py-2 px-2 text-center font-semibold w-8">#</th>
                    <th className="py-2 px-2 text-left font-semibold">Item & Description</th>
                    {totals.isGstActive && (
                      <th className="py-2 px-2 text-center font-semibold w-16">HSN/SAC</th>
                    )}
                    <th className="py-2 px-2 text-right font-semibold w-16">Qty</th>
                    <th className="py-2 px-2 text-right font-semibold w-20">Rate</th>
                    {hasDiscount && (
                      <th className="py-2 px-2 text-right font-semibold w-16">Disc.</th>
                    )}
                    {totals.isGstActive && (
                      <>
                        <th className="py-2 px-2 text-right font-semibold w-20">Taxable</th>
                        <th className="py-2 px-2 text-right font-semibold w-16">GST</th>
                      </>
                    )}
                    <th className="py-2 px-2 text-right font-semibold w-24">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {totals.items.map((item, idx) => (
                    <tr
                      key={item.id}
                      className={
                        doc.templateStyle === 'modern' && idx % 2 === 1
                          ? 'bg-slate-50/70'
                          : 'bg-white'
                      }
                    >
                      <td className="py-2 px-2 text-center text-slate-500 font-mono-num align-top">
                        {idx + 1}
                      </td>
                      <td className="py-2 px-2 align-top">
                        <div className="font-semibold text-slate-900">
                          {item.name || 'Untitled Item'}
                        </div>
                        {item.description && (
                          <div className="text-[10px] text-slate-500 mt-0.5 whitespace-pre-line">
                            {item.description}
                          </div>
                        )}
                      </td>
                      {totals.isGstActive && (
                        <td className="py-2 px-2 text-center text-slate-600 font-mono-num align-top">
                          {item.hsnSac || '—'}
                        </td>
                      )}
                      <td className="py-2 px-2 text-right text-slate-800 font-mono-num align-top whitespace-nowrap">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="py-2 px-2 text-right text-slate-800 font-mono-num align-top whitespace-nowrap">
                        {formatMoney(item.rate, doc.currency)}
                      </td>
                      {hasDiscount && (
                        <td className="py-2 px-2 text-right text-slate-600 font-mono-num align-top whitespace-nowrap">
                          {item.discountAmount > 0
                            ? item.discountType === 'percent'
                              ? `${item.discount}%`
                              : formatMoney(item.discountAmount, doc.currency)
                            : '—'}
                        </td>
                      )}
                      {totals.isGstActive && (
                        <>
                          <td className="py-2 px-2 text-right text-slate-800 font-mono-num align-top whitespace-nowrap">
                            {formatMoney(item.taxableValue, doc.currency)}
                          </td>
                          <td className="py-2 px-2 text-right text-slate-700 font-mono-num align-top whitespace-nowrap">
                            <div>{item.gstRate}%</div>
                            <div className="text-[9.5px] text-slate-500">
                              {formatMoney(item.totalTax, doc.currency)}
                            </div>
                          </td>
                        </>
                      )}
                      <td className="py-2 px-2 text-right font-semibold text-slate-900 font-mono-num align-top whitespace-nowrap">
                        {formatMoney(item.lineTotal, doc.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals & Bank / Words */}
            <div className="grid grid-cols-12 gap-6 pt-1 text-[11px]">
              <div className="col-span-6 space-y-3">
                <div>
                  <div className="text-[10px] font-semibold text-slate-400 tracking-wide">
                    AMOUNT IN WORDS
                  </div>
                  <div className="font-semibold text-slate-900 mt-0.5 leading-snug">
                    {amountToWords(totals.grandTotal, doc.currency)}
                  </div>
                </div>

                {hasBank && (
                  <div>
                    <div className="text-[10px] font-semibold text-slate-400 tracking-wide">
                      BANK / PAYMENT DETAILS
                    </div>
                    <div className="text-slate-700 mt-0.5 space-y-0.5">
                      {doc.seller.bankName && <div>Bank: {doc.seller.bankName}</div>}
                      {doc.seller.accountNumber && (
                        <div className="font-mono-num">A/C: {doc.seller.accountNumber}</div>
                      )}
                      {doc.seller.ifscCode && (
                        <div className="font-mono-num">IFSC: {doc.seller.ifscCode}</div>
                      )}
                      {doc.seller.upiId && (
                        <div className="font-mono-num">UPI: {doc.seller.upiId}</div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="col-span-6 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-600">
                    {totals.isGstActive ? 'Taxable Subtotal' : 'Subtotal'}
                  </span>
                  <span className="font-medium text-slate-900 font-mono-num">
                    {formatMoney(totals.taxableSubtotal, doc.currency)}
                  </span>
                </div>
                {totals.overallDiscountAmount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Overall Discount</span>
                    <span className="font-medium text-slate-900 font-mono-num">
                      -{formatMoney(totals.overallDiscountAmount, doc.currency)}
                    </span>
                  </div>
                )}
                {totals.isGstActive && (
                  <>
                    {totals.isInterState ? (
                      <div className="flex justify-between">
                        <span className="text-slate-600">IGST</span>
                        <span className="font-medium text-slate-900 font-mono-num">
                          {formatMoney(totals.igstTotal, doc.currency)}
                        </span>
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between">
                          <span className="text-slate-600">CGST</span>
                          <span className="font-medium text-slate-900 font-mono-num">
                            {formatMoney(totals.cgstTotal, doc.currency)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">SGST</span>
                          <span className="font-medium text-slate-900 font-mono-num">
                            {formatMoney(totals.sgstTotal, doc.currency)}
                          </span>
                        </div>
                      </>
                    )}
                  </>
                )}
                {totals.extraChargeAmount !== 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">
                      {doc.extraChargeLabel || 'Extra Charges'}
                    </span>
                    <span className="font-medium text-slate-900 font-mono-num">
                      {formatMoney(totals.extraChargeAmount, doc.currency)}
                    </span>
                  </div>
                )}
                {doc.roundOff && totals.roundOffAmount !== 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Round Off</span>
                    <span className="font-medium text-slate-900 font-mono-num">
                      {totals.roundOffAmount > 0 ? '+' : ''}
                      {formatMoney(totals.roundOffAmount, doc.currency)}
                    </span>
                  </div>
                )}

                <div
                  className="flex justify-between items-center px-2.5 py-2 rounded font-bold text-[13px] mt-1"
                  style={{ backgroundColor: `${accent}14`, color: accent }}
                >
                  <span>Grand Total</span>
                  <span className="font-mono-num">
                    {formatMoney(totals.grandTotal, doc.currency)}
                  </span>
                </div>

                {doc.type !== 'quotation' && totals.amountPaid > 0 && (
                  <>
                    <div className="flex justify-between pt-1">
                      <span className="text-slate-600">
                        Paid ({doc.paymentMethod || 'Received'})
                      </span>
                      <span className="font-medium text-emerald-700 font-mono-num">
                        {formatMoney(totals.amountPaid, doc.currency)}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>Balance Due</span>
                      <span className="font-mono-num">
                        {formatMoney(totals.balanceDue, doc.currency)}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* HSN Summary on GST Invoice */}
            {doc.type === 'gst' && totals.hsnSummary.length > 0 && (
              <div className="pt-1">
                <div className="text-[10px] font-semibold text-slate-400 tracking-wide mb-1">
                  HSN / SAC TAX SUMMARY
                </div>
                <table className="w-full text-[10px] border border-slate-200 border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700">
                      <th className="py-1.5 px-2 text-left font-semibold">HSN / SAC</th>
                      <th className="py-1.5 px-2 text-right font-semibold">Taxable Value</th>
                      {totals.isInterState ? (
                        <th className="py-1.5 px-2 text-right font-semibold">IGST</th>
                      ) : (
                        <>
                          <th className="py-1.5 px-2 text-right font-semibold">CGST</th>
                          <th className="py-1.5 px-2 text-right font-semibold">SGST</th>
                        </>
                      )}
                      <th className="py-1.5 px-2 text-right font-semibold">Total Tax</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {totals.hsnSummary.map((row, idx) => (
                      <tr key={`${row.hsnSac}-${idx}`}>
                        <td className="py-1 px-2 font-mono-num">{row.hsnSac}</td>
                        <td className="py-1 px-2 text-right font-mono-num">
                          {formatMoney(row.taxableValue, doc.currency)}
                        </td>
                        {totals.isInterState ? (
                          <td className="py-1 px-2 text-right font-mono-num">
                            {row.gstRate}% ({formatMoney(row.igstAmount, doc.currency)})
                          </td>
                        ) : (
                          <>
                            <td className="py-1 px-2 text-right font-mono-num">
                              {row.gstRate / 2}% ({formatMoney(row.cgstAmount, doc.currency)})
                            </td>
                            <td className="py-1 px-2 text-right font-mono-num">
                              {row.gstRate / 2}% ({formatMoney(row.sgstAmount, doc.currency)})
                            </td>
                          </>
                        )}
                        <td className="py-1 px-2 text-right font-semibold font-mono-num">
                          {formatMoney(row.totalTax, doc.currency)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Notes, Terms & Signature / Seal */}
            {(doc.notes.trim() || doc.terms.trim() || showSignatoryBlock) && (
              <div className="pt-3 border-t border-slate-200 grid grid-cols-12 gap-6 text-[10.5px]">
                <div
                  className={`${showSignatoryBlock ? 'col-span-7' : 'col-span-12'} space-y-2.5`}
                >
                  {doc.notes.trim() && (
                    <div>
                      <div className="text-[10px] font-semibold text-slate-400 tracking-wide">
                        NOTES
                      </div>
                      <p className="text-slate-600 mt-0.5 whitespace-pre-line">{doc.notes}</p>
                    </div>
                  )}
                  {doc.terms.trim() && (
                    <div>
                      <div className="text-[10px] font-semibold text-slate-400 tracking-wide">
                        TERMS & CONDITIONS
                      </div>
                      <p className="text-slate-600 mt-0.5 whitespace-pre-line">{doc.terms}</p>
                    </div>
                  )}
                </div>

                {showSignatoryBlock && (
                  <div className="col-span-5 flex flex-col items-end justify-end text-right">
                    <div className="text-[10px] font-semibold text-slate-700">
                      For {doc.seller.name || 'Your Business'}
                    </div>
                    <div className="min-h-[48px] flex items-end justify-end gap-3 my-1.5">
                      {doc.seller.sealDataUrl && (
                        <img
                          src={doc.seller.sealDataUrl}
                          alt="Company seal"
                          className="h-12 w-12 object-contain"
                        />
                      )}
                      {doc.seller.signatureDataUrl && (
                        <img
                          src={doc.seller.signatureDataUrl}
                          alt="Authorized signature"
                          className="h-11 max-w-[130px] object-contain"
                        />
                      )}
                    </div>
                    <div className="w-44 border-t border-slate-400 pt-1 text-[10px] font-semibold text-slate-800">
                      {doc.seller.signatoryName.trim() || 'Authorized Signatory'}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Download PDF Action */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white border border-slate-200 rounded-lg">
        <span className="text-xs text-slate-500 font-mono-num">
          A4 PDF · {getPdfFilename(doc)}
        </span>
        <button
          type="button"
          onClick={onDownloadPdf}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download PDF</span>
        </button>
      </div>
    </div>
  );
}
