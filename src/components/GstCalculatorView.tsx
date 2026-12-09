import { ArrowRight, Calculator, Check, Copy, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { amountToWords, formatMoney, round2 } from '../utils/calculations';
import { AdSlot } from './AdSlot';

interface GstCalculatorViewProps {
  onCreateGstBillFromCalc: (params: {
    baseRate: number;
    quantity: number;
    gstRate: number;
    isInterState: boolean;
  }) => void;
}

type CalcMode = 'exclusive' | 'inclusive';
type SupplyType = 'intrastate' | 'interstate';

const STANDARD_SLABS = [0, 3, 5, 12, 18, 28];

const SLAB_GUIDE: Array<{ rate: number; examples: string }> = [
  { rate: 0, examples: 'Essential food grains, fresh vegetables, milk, educational & healthcare services' },
  { rate: 3, examples: 'Gold, silver, precious jewellery & bullion' },
  { rate: 5, examples: 'Packaged food staples, economy apparel, footwear under ₹1,000, transport' },
  { rate: 12, examples: 'Processed food, business class air travel, standard stationery, mobile components' },
  { rate: 18, examples: 'IT & software services, electronics, restaurants, consulting, industrial hardware' },
  { rate: 28, examples: 'Automobiles, luxury goods, cement, air conditioners & consumer appliances' },
];

export function GstCalculatorView({
  onCreateGstBillFromCalc,
}: GstCalculatorViewProps) {
  const [mode, setMode] = useState<CalcMode>('exclusive');
  const [supplyType, setSupplyType] = useState<SupplyType>('intrastate');
  const [amountInput, setAmountInput] = useState<string>('10000');
  const [quantityInput, setQuantityInput] = useState<string>('1');
  const [gstRate, setGstRate] = useState<number>(18);
  const [cessRateInput, setCessRateInput] = useState<string>('0');
  const [copied, setCopied] = useState(false);

  const enteredAmount = Math.max(0, parseFloat(amountInput) || 0);
  const quantity = Math.max(1, parseFloat(quantityInput) || 1);
  const effectiveGst = Math.max(0, Number(gstRate) || 0);
  const cessRate = Math.max(0, parseFloat(cessRateInput) || 0);
  const totalCombinedTaxRate = effectiveGst + cessRate;

  const grossEntered = round2(enteredAmount * quantity);

  const baseAmount =
    mode === 'exclusive'
      ? grossEntered
      : round2(grossEntered / (1 + totalCombinedTaxRate / 100));

  const unitBaseRate =
    mode === 'exclusive'
      ? enteredAmount
      : round2(enteredAmount / (1 + totalCombinedTaxRate / 100));

  const gstAmount = round2((baseAmount * effectiveGst) / 100);
  const cessAmount = round2((baseAmount * cessRate) / 100);
  const cgstAmount = supplyType === 'intrastate' ? round2(gstAmount / 2) : 0;
  const sgstAmount = supplyType === 'intrastate' ? round2(gstAmount - cgstAmount) : 0;
  const igstAmount = supplyType === 'interstate' ? gstAmount : 0;
  const totalTax = round2(gstAmount + cessAmount);
  const finalGrossTotal =
    mode === 'exclusive' ? round2(baseAmount + totalTax) : grossEntered;

  const handleCopySummary = () => {
    const lines = [
      `GST Calculation (${mode === 'exclusive' ? 'GST Exclusive' : 'GST Inclusive'})`,
      `Base / Taxable Value: ${formatMoney(baseAmount, 'INR')}`,
      supplyType === 'intrastate'
        ? `CGST (${effectiveGst / 2}%): ${formatMoney(cgstAmount, 'INR')} | SGST (${effectiveGst / 2}%): ${formatMoney(sgstAmount, 'INR')}`
        : `IGST (${effectiveGst}%): ${formatMoney(igstAmount, 'INR')}`,
      ...(cessAmount > 0 ? [`Cess (${cessRate}%): ${formatMoney(cessAmount, 'INR')}`] : []),
      `Total GST: ${formatMoney(totalTax, 'INR')}`,
      `Grand Total: ${formatMoney(finalGrossTotal, 'INR')}`,
      `In Words: ${amountToWords(finalGrossTotal, 'INR')}`,
    ].join('\n');

    navigator.clipboard?.writeText(lines).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleReset = () => {
    setMode('exclusive');
    setSupplyType('intrastate');
    setAmountInput('10000');
    setQuantityInput('1');
    setGstRate(18);
    setCessRateInput('0');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-teal-50/80 border border-teal-200 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Free Indian GST Calculator Online (INR ₹)
          </h1>
          <p className="text-sm text-slate-700 mt-1">
            Calculate GST-exclusive or GST-inclusive pricing with automatic CGST + SGST and IGST splits.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Inputs Panel */}
        <section className="lg:col-span-6 bg-sky-50/65 border border-sky-200 rounded-lg p-6 space-y-5">
          {/* Calculation Mode */}
          <div>
            <div className="text-xs font-medium text-slate-600 mb-2">Calculation Mode</div>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-md">
              <button
                type="button"
                onClick={() => setMode('exclusive')}
                className={`py-2 px-3 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  mode === 'exclusive'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                Add GST (Exclusive)
              </button>
              <button
                type="button"
                onClick={() => setMode('inclusive')}
                className={`py-2 px-3 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  mode === 'inclusive'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                Remove GST (Inclusive)
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5">
              {mode === 'exclusive'
                ? 'Enter base price before tax to add GST on top.'
                : 'Enter final MRP / billed price to extract the taxable base and GST inside it.'}
            </p>
          </div>

          {/* Amount & Quantity */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="sm:col-span-2">
              <label htmlFor="calcAmount" className="block text-xs font-medium text-slate-600 mb-1">
                {mode === 'exclusive' ? 'Net Amount (₹ Before GST)' : 'Gross Amount (₹ Including GST)'}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
                  ₹
                </span>
                <input
                  id="calcAmount"
                  type="number"
                  min="0"
                  step="any"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full pl-8 pr-3 py-2.5 text-base font-semibold text-slate-900 bg-white border border-slate-300 rounded-md font-mono-num focus:outline-none focus:ring-2 focus:ring-slate-900"
                  placeholder="10000"
                />
              </div>
            </div>

            <div>
              <label htmlFor="calcQty" className="block text-xs font-medium text-slate-600 mb-1">
                Quantity
              </label>
              <input
                id="calcQty"
                type="number"
                min="1"
                step="any"
                value={quantityInput}
                onChange={(e) => setQuantityInput(e.target.value)}
                className="w-full px-3 py-2.5 text-base font-semibold text-slate-900 bg-white border border-slate-300 rounded-md font-mono-num text-right focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          {/* GST Slab Selector */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-medium text-slate-600">GST Rate (%)</span>
              <span className="text-xs font-semibold text-slate-900 font-mono-num">
                Selected: {effectiveGst}%
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {STANDARD_SLABS.map((slab) => (
                <button
                  key={slab}
                  type="button"
                  onClick={() => setGstRate(slab)}
                  className={`py-2 text-xs font-semibold font-mono-num rounded-md border transition-colors cursor-pointer ${
                    gstRate === slab
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-blue-50/60 text-blue-800 border-blue-200 hover:bg-blue-100'
                  }`}
                >
                  {slab}%
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <label htmlFor="customGst" className="block text-[11px] text-slate-500 mb-1">
                  Custom GST (%)
                </label>
                <input
                  id="customGst"
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  value={gstRate}
                  onChange={(e) => setGstRate(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-3 py-1.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md font-mono-num focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div>
                <label htmlFor="cessRate" className="block text-[11px] text-slate-500 mb-1">
                  GST Cess (%) — Optional
                </label>
                <input
                  id="cessRate"
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  value={cessRateInput}
                  onChange={(e) => setCessRateInput(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md font-mono-num focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Supply Type */}
          <div>
            <div className="text-xs font-medium text-slate-600 mb-2">Place of Supply</div>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-md">
              <button
                type="button"
                onClick={() => setSupplyType('intrastate')}
                className={`py-2 px-3 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  supplyType === 'intrastate'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                Same State (CGST + SGST)
              </button>
              <button
                type="button"
                onClick={() => setSupplyType('interstate')}
                className={`py-2 px-3 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  supplyType === 'interstate'
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                Other State (IGST)
              </button>
            </div>
          </div>
        </section>

        {/* Right Result Breakdown Panel */}
        <section className="lg:col-span-6 bg-emerald-50/55 border border-emerald-200 rounded-lg p-6 space-y-5">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-emerald-200/80">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-slate-700" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Tax Breakdown
              </h2>
            </div>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-md transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Summary'}</span>
            </button>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600">Base / Taxable Amount</span>
              <span className="font-semibold text-slate-900 font-mono-num">
                {formatMoney(baseAmount, 'INR')}
              </span>
            </div>

            {supplyType === 'intrastate' ? (
              <>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600">
                    CGST ({round2(effectiveGst / 2)}%)
                  </span>
                  <span className="font-medium text-slate-900 font-mono-num">
                    {formatMoney(cgstAmount, 'INR')}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600">
                    SGST ({round2(effectiveGst / 2)}%)
                  </span>
                  <span className="font-medium text-slate-900 font-mono-num">
                    {formatMoney(sgstAmount, 'INR')}
                  </span>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">IGST ({effectiveGst}%)</span>
                <span className="font-medium text-slate-900 font-mono-num">
                  {formatMoney(igstAmount, 'INR')}
                </span>
              </div>
            )}

            {cessAmount > 0 && (
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">GST Cess ({cessRate}%)</span>
                <span className="font-medium text-slate-900 font-mono-num">
                  {formatMoney(cessAmount, 'INR')}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-700 font-medium">Total GST Amount</span>
              <span className="font-semibold text-slate-900 font-mono-num">
                {formatMoney(totalTax, 'INR')}
              </span>
            </div>

            <div className="flex items-center justify-between px-4 py-3.5 bg-slate-900 text-white rounded-lg mt-2">
              <span className="font-display text-sm font-bold">Total Amount (Incl. GST)</span>
              <span className="font-mono-num text-xl font-bold">
                {formatMoney(finalGrossTotal, 'INR')}
              </span>
            </div>
          </div>

          <div className="pt-1">
            <div className="text-[11px] font-medium text-slate-500">Amount in Words</div>
            <div className="text-xs font-semibold text-slate-800 mt-0.5">
              {amountToWords(finalGrossTotal, 'INR')}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              Need an official tax invoice for this amount?
            </span>
            <button
              type="button"
              onClick={() =>
                onCreateGstBillFromCalc({
                  baseRate: unitBaseRate,
                  quantity,
                  gstRate: effectiveGst,
                  isInterState: supplyType === 'interstate',
                })
              }
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Create GST Bill</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      </div>

      {/* Slab Comparison Table for Entered Amount */}
      <section className="bg-indigo-50/50 border border-indigo-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-indigo-200 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-slate-900">
            Quick Slab Comparison for {formatMoney(grossEntered, 'INR')} (
            {mode === 'exclusive' ? 'Base Price' : 'MRP / Inclusive'})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                <th className="py-2.5 px-4 text-left">GST Slab</th>
                <th className="py-2.5 px-4 text-right">Taxable Base</th>
                <th className="py-2.5 px-4 text-right">
                  {supplyType === 'intrastate' ? 'CGST + SGST' : 'IGST'}
                </th>
                <th className="py-2.5 px-4 text-right">Total Amount</th>
                <th className="py-2.5 px-4 text-left">Typical Categories</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {SLAB_GUIDE.map((row) => {
                const rowBase =
                  mode === 'exclusive'
                    ? grossEntered
                    : round2(grossEntered / (1 + row.rate / 100));
                const rowTax = round2((rowBase * row.rate) / 100);
                const rowTotal = mode === 'exclusive' ? round2(rowBase + rowTax) : grossEntered;
                return (
                  <tr
                    key={row.rate}
                    onClick={() => setGstRate(row.rate)}
                    className={`cursor-pointer transition-colors ${
                      gstRate === row.rate ? 'bg-slate-50 font-semibold' : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <td className="py-2.5 px-4 font-mono-num text-slate-900 whitespace-nowrap">
                      {row.rate}% GST
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-num text-slate-800 whitespace-nowrap">
                      {formatMoney(rowBase, 'INR')}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-num text-slate-700 whitespace-nowrap">
                      {supplyType === 'intrastate'
                        ? `${formatMoney(round2(rowTax / 2), 'INR')} + ${formatMoney(round2(rowTax - round2(rowTax / 2)), 'INR')}`
                        : formatMoney(rowTax, 'INR')}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-num text-slate-900 whitespace-nowrap">
                      {formatMoney(rowTotal, 'INR')}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600">{row.examples}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed GST Calculation Formulas & Guide */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
        <div className="space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            How GST Is Calculated in India: Exclusive vs. Inclusive Formulas
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Whether you are quoting a wholesale B2B rate before tax or extracting GST out of a retail Maximum Retail Price (MRP), using the right mathematical formula prevents under-collection or Input Tax Credit (ITC) mismatches in GSTR-1 and GSTR-3B.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <article className="bg-sky-50/65 border border-sky-200 rounded-lg p-4 space-y-2">
            <h3 className="font-display text-sm font-bold text-slate-900">
              1. Adding GST (GST-Exclusive Pricing)
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Used for most B2B invoices where tax is added on top of the net product price:
            </p>
            <div className="bg-white border border-sky-200 rounded p-3 font-mono-num text-xs text-slate-800 space-y-1">
              <div>GST Amount = (Base Price × GST %) ÷ 100</div>
              <div>Final Price = Base Price + GST Amount</div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Example: On a <span className="font-mono-num font-semibold">₹10,000</span> base rate at <strong>18% GST</strong>, total GST is <span className="font-mono-num font-semibold">₹1,800</span> (₹900 CGST + ₹900 SGST for intra-state, or ₹1,800 IGST for inter-state), giving a grand total of <span className="font-mono-num font-semibold">₹11,800</span>.
            </p>
          </article>

          <article className="bg-emerald-50/60 border border-emerald-200 rounded-lg p-4 space-y-2">
            <h3 className="font-display text-sm font-bold text-slate-900">
              2. Removing GST (GST-Inclusive / Reverse Calculation)
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Used when the customer pays an all-inclusive MRP and you need to find the taxable value inside it:
            </p>
            <div className="bg-white border border-emerald-200 rounded p-3 font-mono-num text-xs text-slate-800 space-y-1">
              <div>Taxable Base = Gross Total ÷ (1 + GST % ÷ 100)</div>
              <div>GST Included = Gross Total − Taxable Base</div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Example: If a product sells at <span className="font-mono-num font-semibold">₹11,800</span> inclusive of <strong>18% GST</strong>, dividing by <span className="font-mono-num">1.18</span> reveals a taxable base of <span className="font-mono-num font-semibold">₹10,000</span> and embedded GST of <span className="font-mono-num font-semibold">₹1,800</span>.
            </p>
          </article>
        </div>

        <div className="border-t border-slate-200 pt-4 space-y-2">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Understanding GST Compensation Cess &amp; Input Tax Credit (ITC)
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Certain luxury or sin goods (such as motor vehicles, aerated beverages, and tobacco products) attract an additional GST Compensation Cess on top of the 28% slab, calculated on the same base taxable value. Registered businesses purchasing goods or services for business use can normally claim Input Tax Credit on CGST, SGST, and IGST—reducing net tax payable at the end of the month—provided a compliant Tax Invoice bearing the buyer&apos;s GSTIN is issued and reflected in GSTR-2B.
          </p>
        </div>
      </section>

      <AdSlot placementId="inline-banner" />
    </div>
  );
}
