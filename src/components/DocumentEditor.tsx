import {
  ArrowDown,
  ArrowUp,
  Copy,
  Download,
  FilePlus2,
  Plus,
  Save,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import {
  ACCENT_COLORS,
  COMMON_UNITS,
  GST_RATES,
  INDIAN_STATES,
  extractStateCodeFromGstin,
  isValidGstin,
} from '../data/indianStates';
import {
  BillingDocument,
  DocumentType,
  LineItem,
  TaxMode,
} from '../types/billing';
import { calculateDocumentTotals, formatMoney } from '../utils/calculations';

interface DocumentEditorProps {
  doc: BillingDocument;
  onChange: (next: BillingDocument) => void;
  onSwitchType: (type: DocumentType) => void;
  onNewDocument: () => void;
  onLoadSample: () => void;
  onSaveDocument: () => void;
  onDownloadPdf: () => void;
}

const INPUT_CLS =
  'w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 placeholder:text-slate-400';

const LABEL_CLS = 'block text-xs font-medium text-slate-700 mb-1';

export function DocumentEditor({
  doc,
  onChange,
  onSwitchType,
  onNewDocument,
  onLoadSample,
  onSaveDocument,
  onDownloadPdf,
}: DocumentEditorProps) {
  const [feedback, setFeedback] = useState<string>('');
  const totals = calculateDocumentTotals(doc);

  const notify = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => {
      setFeedback((prev) => (prev === msg ? '' : prev));
    }, 2600);
  };

  const updateField = <K extends keyof BillingDocument>(key: K, value: BillingDocument[K]) => {
    onChange({ ...doc, [key]: value, updatedAt: new Date().toISOString() });
  };

  const updateSeller = (patch: Partial<BillingDocument['seller']>) => {
    const nextSeller = { ...doc.seller, ...patch };
    if (patch.gstin !== undefined) {
      const cleanedGstin = patch.gstin.trim().toUpperCase();
      const detected = extractStateCodeFromGstin(cleanedGstin);
      if (detected) {
        nextSeller.stateCode = detected;
      }
      nextSeller.pan = cleanedGstin.length >= 12 ? cleanedGstin.slice(2, 12) : '';
    }
    onChange({ ...doc, seller: nextSeller, updatedAt: new Date().toISOString() });
  };

  const updateBuyer = (patch: Partial<BillingDocument['buyer']>) => {
    const nextBuyer = { ...doc.buyer, ...patch };
    if (patch.gstin !== undefined) {
      const detected = extractStateCodeFromGstin(patch.gstin);
      if (detected) {
        nextBuyer.stateCode = detected;
      }
    }
    onChange({ ...doc, buyer: nextBuyer, updatedAt: new Date().toISOString() });
  };

  const updateItem = (id: string, patch: Partial<LineItem>) => {
    onChange({
      ...doc,
      items: doc.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      updatedAt: new Date().toISOString(),
    });
  };

  const addItem = () => {
    const newItem: LineItem = {
      id: `item_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: '',
      description: '',
      hsnSac: '',
      quantity: 1,
      unit: 'Nos',
      rate: 0,
      discount: 0,
      discountType: 'percent',
      gstRate: totals.isGstActive ? 18 : 0,
    };
    onChange({
      ...doc,
      items: [...doc.items, newItem],
      updatedAt: new Date().toISOString(),
    });
  };

  const duplicateItem = (index: number) => {
    const source = doc.items[index];
    if (!source) return;
    const copy: LineItem = {
      ...source,
      id: `item_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    };
    const next = [...doc.items];
    next.splice(index + 1, 0, copy);
    onChange({ ...doc, items: next, updatedAt: new Date().toISOString() });
  };

  const moveItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= doc.items.length) return;
    const next = [...doc.items];
    const [removed] = next.splice(index, 1);
    next.splice(target, 0, removed);
    onChange({ ...doc, items: next, updatedAt: new Date().toISOString() });
  };

  const removeItem = (id: string) => {
    if (doc.items.length <= 1) return;
    onChange({
      ...doc,
      items: doc.items.filter((i) => i.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  const handleImageUpload = (
    e: ChangeEvent<HTMLInputElement>,
    field: 'logoDataUrl' | 'signatureDataUrl' | 'sealDataUrl'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024 * 2) {
      notify('Please choose an image smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const isSignatoryAsset = field === 'signatureDataUrl' || field === 'sealDataUrl';
        onChange({
          ...doc,
          showAuthorizedSignature: isSignatoryAsset ? true : doc.showAuthorizedSignature,
          seller: {
            ...doc.seller,
            [field]: reader.result,
          },
          updatedAt: new Date().toISOString(),
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const sellerGstinValid = isValidGstin(doc.seller.gstin);
  const buyerGstinValid = isValidGstin(doc.buyer.gstin);

  return (
    <div className="space-y-4">
      {/* Mode Switcher & Workspace Toolbar */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
          {(
            [
              {
                id: 'gst',
                label: 'GST Bill',
                activeCls: 'bg-blue-600 text-white shadow-xs',
              },
              {
                id: 'normal',
                label: 'Normal Bill',
                activeCls: 'bg-emerald-700 text-white shadow-xs',
              },
              {
                id: 'quotation',
                label: 'Quotation',
                activeCls: 'bg-amber-700 text-white shadow-xs',
              },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onSwitchType(mode.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                doc.type === mode.id
                  ? mode.activeCls
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {feedback && (
            <span className="text-xs font-medium text-emerald-700 mr-1">{feedback}</span>
          )}
          <button
            type="button"
            onClick={() => {
              onLoadSample();
              notify('Sample data loaded');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Sample</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onNewDocument();
              notify('Started fresh document');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>New</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onSaveDocument();
              notify('Saved to Saved Bills');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Bill</span>
          </button>
        </div>
      </div>

      {/* 1. Document Metadata */}
      <section className="bg-sky-50/70 border border-sky-200 rounded-lg p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-sky-200/80">
          <h2 className="font-display text-sm font-bold text-slate-900">
            1. Document Details
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Accent:</span>
            <div className="flex items-center gap-1.5">
              {ACCENT_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  title={c.label}
                  aria-label={`Select accent color ${c.label}`}
                  onClick={() => updateField('accentColor', c.hex)}
                  className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                    doc.accentColor === c.hex
                      ? 'ring-2 ring-offset-1 ring-slate-900 scale-110 border-white'
                      : 'border-slate-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div>
            <label className={LABEL_CLS} htmlFor="docNumber">
              {doc.type === 'quotation'
                ? 'Quotation Number'
                : doc.type === 'gst'
                  ? 'Invoice Number'
                  : 'Bill Number'}
            </label>
            <input
              id="docNumber"
              type="text"
              value={doc.docNumber}
              onChange={(e) => updateField('docNumber', e.target.value)}
              className={`${INPUT_CLS} font-mono-num`}
              placeholder="INV-2026-001"
            />
          </div>

          <div>
            <label className={LABEL_CLS} htmlFor="issueDate">
              Issue Date
            </label>
            <input
              id="issueDate"
              type="date"
              value={doc.issueDate}
              onChange={(e) => updateField('issueDate', e.target.value)}
              className={`${INPUT_CLS} font-mono-num`}
            />
          </div>

          <div>
            <label className={LABEL_CLS} htmlFor="dueDate">
              {doc.type === 'quotation' ? 'Valid Until' : 'Due Date'}
            </label>
            <input
              id="dueDate"
              type="date"
              value={doc.dueDate}
              onChange={(e) => updateField('dueDate', e.target.value)}
              className={`${INPUT_CLS} font-mono-num`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className={LABEL_CLS} htmlFor="referenceNo">
              PO / Reference No. (Optional)
            </label>
            <input
              id="referenceNo"
              type="text"
              value={doc.referenceNo}
              onChange={(e) => updateField('referenceNo', e.target.value)}
              className={INPUT_CLS}
              placeholder="PO-2026-108"
            />
          </div>

          <div>
            <label className={LABEL_CLS} htmlFor="titleOverride">
              Heading Override (Optional)
            </label>
            <input
              id="titleOverride"
              type="text"
              value={doc.titleOverride}
              onChange={(e) => updateField('titleOverride', e.target.value)}
              className={INPUT_CLS}
              placeholder={
                doc.type === 'gst'
                  ? 'TAX INVOICE'
                  : doc.type === 'quotation'
                    ? 'QUOTATION'
                    : 'BILL / RECEIPT'
              }
            />
          </div>
        </div>

        {doc.type === 'quotation' && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end pt-1">
            <div className="sm:col-span-8">
              <label className={LABEL_CLS} htmlFor="quoteSubject">
                Proposal / Quotation Subject
              </label>
              <input
                id="quoteSubject"
                type="text"
                value={doc.subject}
                onChange={(e) => updateField('subject', e.target.value)}
                className={INPUT_CLS}
                placeholder="e.g., Annual IT Maintenance & Hardware Supply"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="flex items-center gap-2.5 h-[38px] px-3 border border-slate-200 rounded-md bg-slate-50 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={doc.includeGstOnQuotation}
                  onChange={(e) => updateField('includeGstOnQuotation', e.target.checked)}
                  className="w-4 h-4 accent-slate-900 rounded"
                />
                <span className="text-xs font-medium text-slate-800">
                  Include GST in Quotation
                </span>
              </label>
            </div>
          </div>
        )}

        {totals.isGstActive && (
          <div className="pt-1">
            <div>
              <label className={LABEL_CLS} htmlFor="taxMode">
                GST Tax Regime
              </label>
              <select
                id="taxMode"
                value={doc.taxMode}
                onChange={(e) => updateField('taxMode', e.target.value as TaxMode)}
                className={INPUT_CLS}
              >
                <option value="auto">
                  Auto-detect ({totals.isInterState ? 'IGST — Inter-State' : 'CGST + SGST — Intra-State'})
                </option>
                <option value="intrastate">Force Intra-State (CGST + SGST)</option>
                <option value="interstate">Force Inter-State (IGST)</option>
              </select>
            </div>
          </div>
        )}
      </section>

      {/* 2. From (Your Business) - Separate Partition */}
      <section className="bg-emerald-50/60 border border-emerald-200 rounded-lg p-5 space-y-3.5">
        <div className="pb-2.5 border-b border-emerald-200/80">
          <h2 className="font-display text-sm font-bold text-slate-900">
            2. From (Your Business)
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {doc.seller.logoDataUrl ? (
            <div className="relative w-14 h-14 border border-slate-200 rounded-md p-1 bg-white shrink-0">
              <img
                src={doc.seller.logoDataUrl}
                alt="Business logo"
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => updateSeller({ logoDataUrl: '' })}
                aria-label="Remove logo"
                className="absolute -top-2 -right-2 w-5 h-5 bg-slate-900 text-white rounded-full flex items-center justify-center cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-emerald-700 bg-white hover:bg-emerald-100/70 border border-dashed border-emerald-400 rounded-md cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Logo</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleImageUpload(e, 'logoDataUrl')}
                    className="hidden"
                  />
                </label>
              )}

              <div className="flex-1">
                <label className={LABEL_CLS} htmlFor="sellerName">
                  Business / Trade Name
                </label>
                <input
                  id="sellerName"
                  type="text"
                  value={doc.seller.name}
                  onChange={(e) => updateSeller({ name: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="Acme Enterprises Pvt. Ltd."
                />
              </div>
            </div>

            {totals.isGstActive && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={LABEL_CLS} htmlFor="sellerGstin">
                    Your GSTIN
                  </label>
                  <input
                    id="sellerGstin"
                    type="text"
                    maxLength={15}
                    value={doc.seller.gstin}
                    onChange={(e) => updateSeller({ gstin: e.target.value.toUpperCase() })}
                    className={`${INPUT_CLS} font-mono-num uppercase ${
                      !sellerGstinValid ? 'border-amber-500' : ''
                    }`}
                    placeholder="27AABCU9603R1ZM"
                  />
                  {!sellerGstinValid && (
                    <p className="text-[11px] text-amber-700 mt-0.5">
                      Standard GSTIN is 15 characters (e.g. 27AABCU9603R1ZM).
                    </p>
                  )}
                </div>

                <div>
                  <label className={LABEL_CLS} htmlFor="sellerState">
                    Business State
                  </label>
                  <select
                    id="sellerState"
                    value={doc.seller.stateCode}
                    onChange={(e) => updateSeller({ stateCode: e.target.value })}
                    className={INPUT_CLS}
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.code} - {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className={LABEL_CLS} htmlFor="sellerAddress">
                Business Address
              </label>
              <textarea
                id="sellerAddress"
                rows={2}
                value={doc.seller.address}
                onChange={(e) => updateSeller({ address: e.target.value })}
                className={INPUT_CLS}
                placeholder="Street, Area, City, State, PIN"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={LABEL_CLS} htmlFor="sellerPhone">
                  Phone
                </label>
                <input
                  id="sellerPhone"
                  type="text"
                  value={doc.seller.phone}
                  onChange={(e) => updateSeller({ phone: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className={LABEL_CLS} htmlFor="sellerEmail">
                  Email
                </label>
                <input
                  id="sellerEmail"
                  type="email"
                  value={doc.seller.email}
                  onChange={(e) => updateSeller({ email: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="billing@company.com"
                />
              </div>
            </div>
      </section>

      {/* 3. Bill To (Customer) - Separate Partition */}
      <section className="bg-amber-50/65 border border-amber-200 rounded-lg p-5 space-y-3.5">
        <div className="pb-2.5 border-b border-amber-200/80">
          <h2 className="font-display text-sm font-bold text-slate-900">
            3. {doc.type === 'quotation' ? 'Quotation For (Client)' : 'Bill To (Customer)'}
          </h2>
        </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={LABEL_CLS} htmlFor="buyerCompany">
                  Client Company / Business
                </label>
                <input
                  id="buyerCompany"
                  type="text"
                  value={doc.buyer.company}
                  onChange={(e) => updateBuyer({ company: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="Client Company Name"
                />
              </div>
              <div>
                <label className={LABEL_CLS} htmlFor="buyerName">
                  Contact Person / Customer Name
                </label>
                <input
                  id="buyerName"
                  type="text"
                  value={doc.buyer.name}
                  onChange={(e) => updateBuyer({ name: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="Full Name"
                />
              </div>
            </div>

            {totals.isGstActive && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={LABEL_CLS} htmlFor="buyerGstin">
                    Buyer GSTIN (Optional for B2C)
                  </label>
                  <input
                    id="buyerGstin"
                    type="text"
                    maxLength={15}
                    value={doc.buyer.gstin}
                    onChange={(e) => updateBuyer({ gstin: e.target.value.toUpperCase() })}
                    className={`${INPUT_CLS} font-mono-num uppercase ${
                      !buyerGstinValid ? 'border-amber-500' : ''
                    }`}
                    placeholder="29AADCB2230M1Z8"
                  />
                  {!buyerGstinValid && (
                    <p className="text-[11px] text-amber-700 mt-0.5">
                      Verify 15-character GSTIN format.
                    </p>
                  )}
                </div>

                <div>
                  <label className={LABEL_CLS} htmlFor="buyerState">
                    Place of Supply (State)
                  </label>
                  <select
                    id="buyerState"
                    value={doc.buyer.stateCode}
                    onChange={(e) => updateBuyer({ stateCode: e.target.value })}
                    className={INPUT_CLS}
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.code} - {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className={LABEL_CLS} htmlFor="buyerAddress">
                Billing Address
              </label>
              <textarea
                id="buyerAddress"
                rows={2}
                value={doc.buyer.address}
                onChange={(e) => updateBuyer({ address: e.target.value })}
                className={INPUT_CLS}
                placeholder="Client address, city, state, PIN"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={LABEL_CLS} htmlFor="buyerPhone">
                  Phone
                </label>
                <input
                  id="buyerPhone"
                  type="text"
                  value={doc.buyer.phone}
                  onChange={(e) => updateBuyer({ phone: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="+91 98111 22334"
                />
              </div>
              <div>
                <label className={LABEL_CLS} htmlFor="buyerEmail">
                  Email
                </label>
                <input
                  id="buyerEmail"
                  type="email"
                  value={doc.buyer.email}
                  onChange={(e) => updateBuyer({ email: e.target.value })}
                  className={INPUT_CLS}
                  placeholder="client@company.com"
                />
              </div>
            </div>
      </section>

      {/* 4. Line Items */}
      <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <div>
            <h2 className="font-display text-sm font-bold text-slate-900">
              4. Items & Services
            </h2>
          </div>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Item</span>
          </button>
        </div>

        <div className="space-y-3">
          {totals.items.map((item, idx) => (
            <div
              key={item.id}
              className="p-3.5 bg-slate-50/70 border border-slate-200 rounded-lg space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-500 font-mono-num">
                  Item #{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    title="Move up"
                    className="p-1 text-slate-600 hover:text-indigo-700 hover:bg-indigo-50 rounded disabled:opacity-30 cursor-pointer transition-colors"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === doc.items.length - 1}
                    title="Move down"
                    className="p-1 text-slate-600 hover:text-indigo-700 hover:bg-indigo-50 rounded disabled:opacity-30 cursor-pointer transition-colors"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicateItem(idx)}
                    title="Duplicate item"
                    className="p-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded cursor-pointer transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    disabled={doc.items.length <= 1}
                    title="Remove item"
                    className="p-1 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded disabled:opacity-30 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className={totals.isGstActive ? 'sm:col-span-5' : 'sm:col-span-7'}>
                  <label className={LABEL_CLS}>Item / Service Name</label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, { name: e.target.value })}
                    className={INPUT_CLS}
                    placeholder="Product or service title"
                  />
                </div>

                <div className={totals.isGstActive ? 'sm:col-span-5' : 'sm:col-span-5'}>
                  <label className={LABEL_CLS}>Description (Optional)</label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, { description: e.target.value })}
                    className={INPUT_CLS}
                    placeholder="Specs, model, or notes"
                  />
                </div>

                {totals.isGstActive && (
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLS}>HSN / SAC</label>
                    <input
                      type="text"
                      value={item.hsnSac}
                      onChange={(e) => updateItem(item.id, { hsnSac: e.target.value })}
                      className={`${INPUT_CLS} font-mono-num`}
                      placeholder="9983"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-2">
                  <label className={LABEL_CLS}>Qty</label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(item.id, { quantity: parseFloat(e.target.value) || 0 })
                    }
                    className={`${INPUT_CLS} font-mono-num text-right`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={LABEL_CLS}>Unit</label>
                  <select
                    value={item.unit}
                    onChange={(e) => updateItem(item.id, { unit: e.target.value })}
                    className={INPUT_CLS}
                  >
                    {COMMON_UNITS.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className={LABEL_CLS}>Rate</label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={item.rate}
                    onChange={(e) =>
                      updateItem(item.id, { rate: parseFloat(e.target.value) || 0 })
                    }
                    className={`${INPUT_CLS} font-mono-num text-right`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={LABEL_CLS}>Discount</label>
                  <div className="flex">
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={item.discount}
                      onChange={(e) =>
                        updateItem(item.id, { discount: parseFloat(e.target.value) || 0 })
                      }
                      className="w-full px-2 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-l-md font-mono-num text-right focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateItem(item.id, {
                          discountType: item.discountType === 'percent' ? 'flat' : 'percent',
                        })
                      }
                      className="px-2.5 text-xs font-semibold bg-indigo-50 border border-l-0 border-indigo-200 rounded-r-md text-indigo-700 hover:bg-indigo-100 cursor-pointer shrink-0 transition-colors"
                    >
                      {item.discountType === 'percent' ? '%' : 'Flat'}
                    </button>
                  </div>
                </div>

                {totals.isGstActive && (
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLS}>GST %</label>
                    <select
                      value={item.gstRate}
                      onChange={(e) =>
                        updateItem(item.id, { gstRate: parseFloat(e.target.value) || 0 })
                      }
                      className={`${INPUT_CLS} font-mono-num`}
                    >
                      {GST_RATES.map((r) => (
                        <option key={r} value={r}>
                          {r}%
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className={totals.isGstActive ? 'sm:col-span-2 text-right' : 'sm:col-span-4 text-right'}>
                  <div className="text-[11px] text-slate-500 mb-1">Line Total</div>
                  <div className="h-[38px] flex items-center justify-end font-mono-num text-sm font-bold text-slate-900">
                    {formatMoney(item.lineTotal, doc.currency)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Totals, Bank Details, Notes & Signature */}
      <section className="bg-slate-100/75 border border-slate-200 rounded-lg p-5 space-y-5">
        <h2 className="font-display text-sm font-bold text-slate-900 pb-2 border-b border-slate-200">
          5. Adjustments, Payment & Terms
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
          <div className="sm:col-span-8">
            <label className={LABEL_CLS}>Overall Discount</label>
            <div className="flex">
              <input
                type="number"
                min="0"
                step="any"
                value={doc.overallDiscount}
                onChange={(e) =>
                  updateField('overallDiscount', parseFloat(e.target.value) || 0)
                }
                className="w-full px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-l-md font-mono-num text-right focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              <button
                type="button"
                onClick={() =>
                  updateField(
                    'overallDiscountType',
                    doc.overallDiscountType === 'percent' ? 'flat' : 'percent'
                  )
                }
                className="px-2.5 text-xs font-semibold bg-indigo-50 border border-l-0 border-indigo-200 rounded-r-md text-indigo-700 hover:bg-indigo-100 cursor-pointer shrink-0 transition-colors"
              >
                {doc.overallDiscountType === 'percent' ? '%' : 'Flat'}
              </button>
            </div>
          </div>

          <div className="sm:col-span-4">
            <label className="flex items-center gap-2 h-[38px] px-3 border border-slate-300 rounded-md bg-white cursor-pointer select-none">
              <input
                type="checkbox"
                checked={doc.roundOff}
                onChange={(e) => updateField('roundOff', e.target.checked)}
                className="w-4 h-4 accent-slate-900 rounded"
              />
              <span className="text-xs font-medium text-slate-800 whitespace-nowrap">
                Round Off Total
              </span>
            </label>
          </div>
        </div>

        {/* Bank & UPI */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className={LABEL_CLS}>Bank Name</label>
            <input
              type="text"
              value={doc.seller.bankName}
              onChange={(e) => updateSeller({ bankName: e.target.value })}
              className={INPUT_CLS}
              placeholder="HDFC Bank"
            />
          </div>
          <div>
            <label className={LABEL_CLS}>Account No.</label>
            <input
              type="text"
              value={doc.seller.accountNumber}
              onChange={(e) => updateSeller({ accountNumber: e.target.value })}
              className={`${INPUT_CLS} font-mono-num`}
              placeholder="50200012345678"
            />
          </div>
          <div>
            <label className={LABEL_CLS}>IFSC Code</label>
            <input
              type="text"
              value={doc.seller.ifscCode}
              onChange={(e) => updateSeller({ ifscCode: e.target.value.toUpperCase() })}
              className={`${INPUT_CLS} font-mono-num uppercase`}
              placeholder="HDFC0000142"
            />
          </div>
          <div>
            <label className={LABEL_CLS}>UPI ID</label>
            <input
              type="text"
              value={doc.seller.upiId}
              onChange={(e) => updateSeller({ upiId: e.target.value })}
              className={`${INPUT_CLS} font-mono-num`}
              placeholder="business@upi"
            />
          </div>
        </div>

        {/* Notes & Terms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className={LABEL_CLS} htmlFor="docNotes">
              Notes
            </label>
            <textarea
              id="docNotes"
              rows={3}
              value={doc.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              className={INPUT_CLS}
              placeholder="Delivery notes, warranty, or thank-you message"
            />
          </div>
          <div>
            <label className={LABEL_CLS} htmlFor="docTerms">
              Terms & Conditions
            </label>
            <textarea
              id="docTerms"
              rows={3}
              value={doc.terms}
              onChange={(e) => updateField('terms', e.target.value)}
              className={INPUT_CLS}
              placeholder="Payment terms, validity, jurisdiction"
            />
          </div>
        </div>

        {/* Authorized Signature & Seal (Optional) */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
            <div>
              <h3 className="text-xs font-bold text-slate-900">
                Authorized Signature &amp; Seal (Optional)
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {doc.showAuthorizedSignature
                  ? 'Shown at the bottom-right of your bill and PDF. Leave images blank to print and sign/stamp manually.'
                  : 'Optional — currently hidden from the bill & PDF. Enable to include an Authorized Signatory and seal block.'}
              </p>
            </div>
            <label className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-300 rounded-md bg-slate-50 hover:bg-slate-100 cursor-pointer select-none transition-colors">
              <input
                type="checkbox"
                checked={Boolean(doc.showAuthorizedSignature)}
                onChange={(e) => updateField('showAuthorizedSignature', e.target.checked)}
                className="w-4 h-4 accent-blue-600 rounded"
              />
              <span className="text-xs font-semibold text-slate-800 whitespace-nowrap">
                Include on Bill &amp; PDF
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div>
              <label className={LABEL_CLS} htmlFor="signatoryName">
                Signatory Label / Name (Optional)
              </label>
              <input
                id="signatoryName"
                type="text"
                value={doc.seller.signatoryName}
                onChange={(e) => updateSeller({ signatoryName: e.target.value })}
                className={INPUT_CLS}
                placeholder="Authorized Signatory"
              />
            </div>

            <div>
              <span className={LABEL_CLS}>Authorized Signature (Optional)</span>
              {doc.seller.signatureDataUrl ? (
                <div className="relative h-[38px] px-2.5 border border-slate-300 rounded-md bg-white flex items-center justify-between">
                  <img
                    src={doc.seller.signatureDataUrl}
                    alt="Authorized signature"
                    className="h-7 max-w-[140px] object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => updateSeller({ signatureDataUrl: '' })}
                    aria-label="Remove signature"
                    className="p-1 text-slate-500 hover:text-rose-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center justify-center gap-2 h-[38px] px-3 text-xs font-semibold text-indigo-700 bg-indigo-50/40 hover:bg-indigo-50 border border-dashed border-indigo-300 rounded-md cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Signature</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleImageUpload(e, 'signatureDataUrl')}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            <div>
              <span className={LABEL_CLS}>Company Seal / Stamp (Optional)</span>
              {doc.seller.sealDataUrl ? (
                <div className="relative h-[38px] px-2.5 border border-slate-300 rounded-md bg-white flex items-center justify-between">
                  <img
                    src={doc.seller.sealDataUrl}
                    alt="Company seal"
                    className="h-7 max-w-[140px] object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => updateSeller({ sealDataUrl: '' })}
                    aria-label="Remove company seal"
                    className="p-1 text-slate-500 hover:text-rose-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center justify-center gap-2 h-[38px] px-3 text-xs font-semibold text-teal-700 bg-teal-50/40 hover:bg-teal-50 border border-dashed border-teal-300 rounded-md cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Seal / Stamp</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleImageUpload(e, 'sealDataUrl')}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Action Bar below Bill Form */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-600">
          Grand Total:{' '}
          <span className="font-mono-num font-bold text-sm text-slate-900 ml-1">
            {formatMoney(totals.grandTotal, doc.currency)}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onSaveDocument();
              notify('Saved to Saved Bills');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Bill</span>
          </button>
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
