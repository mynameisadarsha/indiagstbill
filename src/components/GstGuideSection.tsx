export function GstGuideSection() {
  return (
    <section
      aria-labelledby="seo-guide-heading"
      className="no-print bg-teal-50/65 border border-teal-200 rounded-lg p-6 sm:p-8 space-y-8"
    >
      {/* Introduction */}
      <div className="space-y-2.5 max-w-4xl">
        <h2
          id="seo-guide-heading"
          className="font-display text-lg sm:text-xl font-bold text-slate-900"
        >
          Complete Guide to GST Invoicing, Normal Bills &amp; Tax Rules in India
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          Under India&apos;s Goods and Services Tax (GST) framework, issuing a properly formatted tax invoice is essential for every registered supplier—not only to comply with Rule 46 of the Central Goods and Services Tax (CGST) Rules, 2017, but also so your business buyers can claim Input Tax Credit (ITC) smoothly in their monthly GSTR-2B and IMS reconciliation. Whether you run a retail shop, wholesale distributorship, manufacturing unit, or consulting practice, understanding when to charge CGST + SGST versus IGST, how many HSN digits to show, and when to issue a Bill of Supply or Quotation saves time and prevents compliance notices.
        </p>
      </div>

      {/* 3 Document Types Explained */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="bg-white/80 border border-teal-200/80 rounded-lg p-5 space-y-2">
          <h3 className="font-display text-sm font-bold text-slate-900">
            1. GST Tax Invoice (Regular Registered Dealers)
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Issued by GST-registered businesses selling taxable goods or services. Automatically splits tax into Central GST (CGST) + State GST (SGST) for sales within the same state, or Integrated GST (IGST) for supplies across state lines, along with an HSN/SAC tax summary table so your client can claim ITC.
          </p>
        </article>

        <article className="bg-white/80 border border-teal-200/80 rounded-lg p-5 space-y-2">
          <h3 className="font-display text-sm font-bold text-slate-900">
            2. Normal Bill / Bill of Supply (Non-GST &amp; Exempt Sales)
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Used by unregistered small businesses below the GST registration threshold, Composition Scheme taxpayers (Section 10), and businesses supplying 100% exempted goods or services. Normal bills omit GSTIN tax columns and record clean item totals, discounts, and round-off amounts in Indian Rupees (₹).
          </p>
        </article>

        <article className="bg-white/80 border border-teal-200/80 rounded-lg p-5 space-y-2">
          <h3 className="font-display text-sm font-bold text-slate-900">
            3. Commercial Quotation / Proforma Estimate
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Sent before confirming an order or work contract to present unit pricing, applicable GST estimates, delivery timelines, and validity dates. A quotation does not create a tax liability in GSTR-1 until goods are dispatched or services are billed with a final Tax Invoice.
          </p>
        </article>
      </div>

      {/* Rule 46 Mandatory Fields + CGST/SGST vs IGST Worked Examples */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 border-t border-teal-200 pt-6">
        <article className="space-y-3">
          <h3 className="font-display text-base font-bold text-slate-900">
            Mandatory Fields on a Valid GST Tax Invoice (Rule 46)
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            According to Rule 46 of the CGST Rules, every standard GST tax invoice generated in India should include the following details to remain audit-ready:
          </p>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-5">
            <li>
              <strong>Supplier Identity:</strong> Registered trade name, complete business address, and valid 15-character GSTIN.
            </li>
            <li>
              <strong>Sequential Invoice Number:</strong> A unique consecutive serial number up to 16 characters (letters, digits, hyphens, or slashes) unique for a financial year.
            </li>
            <li>
              <strong>Date of Issue:</strong> Invoice date matching dispatch or supply timing rules under Section 31.
            </li>
            <li>
              <strong>Recipient Details &amp; Place of Supply:</strong> Buyer name, billing address, buyer GSTIN (mandatory for B2B ITC claims), and 2-digit State Code for Place of Supply.
            </li>
            <li>
              <strong>Itemized Tax Breakup:</strong> Product/service description, HSN/SAC code, quantity, unit, rate, taxable value after discount, GST slab rate (%), and separate CGST/SGST or IGST amounts.
            </li>
            <li>
              <strong>Total &amp; Signature:</strong> Grand total in figures and Indian Rupees in words, plus authorized signature (physical or digital image) where applicable.
            </li>
          </ul>
        </article>

        <article className="space-y-3">
          <h3 className="font-display text-base font-bold text-slate-900">
            CGST + SGST vs. IGST: Practical INR (₹) Examples
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            In India, the total GST rate stays the same regardless of whether you sell inside your state or across India—only the tax heads change based on Place of Supply:
          </p>
          <div className="bg-white/85 border border-teal-200 rounded-lg p-4 space-y-3 text-xs sm:text-sm text-slate-700">
            <div>
              <div className="font-semibold text-slate-900">
                Example A — Intra-State Sale (Same State: Karnataka to Karnataka)
              </div>
              <p className="mt-1 leading-relaxed">
                A Bengaluru IT consultant (State Code <strong>29</strong>) bills a client in Mysuru (State Code <strong>29</strong>) <span className="font-mono-num font-semibold">₹50,000</span> for software services under SAC 998314 at <strong>18% GST</strong>. The tax splits evenly into <strong>9% CGST (₹4,500)</strong> + <strong>9% SGST (₹4,500)</strong>, making the Grand Total <span className="font-mono-num font-semibold">₹59,000.00</span>.
              </p>
            </div>
            <div className="border-t border-teal-100 pt-3">
              <div className="font-semibold text-slate-900">
                Example B — Inter-State Sale (Different States: Karnataka to Maharashtra)
              </div>
              <p className="mt-1 leading-relaxed">
                If the same Bengaluru supplier bills a company in Mumbai (State Code <strong>27</strong>) <span className="font-mono-num font-semibold">₹50,000</span> at <strong>18% GST</strong>, the entire tax is charged as <strong>18% IGST (₹9,000)</strong>, keeping the Grand Total identical at <span className="font-mono-num font-semibold">₹59,000.00</span>.
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* HSN / SAC Code Turnover Table */}
      <div className="border-t border-teal-200 pt-6 space-y-3">
        <h3 className="font-display text-base font-bold text-slate-900">
          HSN &amp; SAC Code Digit Requirements by Annual Turnover
        </h3>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-4xl">
          Harmonized System of Nomenclature (HSN) codes classify physical goods, while Services Accounting Codes (SAC) classify services. CBIC Notification No. 78/2020 mandates the minimum digits shown on GST invoices and GSTR-1 based on your Aggregate Annual Turnover (AATO) in the preceding financial year:
        </p>
        <div className="overflow-x-auto bg-white border border-teal-200 rounded-lg">
          <table className="w-full text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-teal-100/70 text-slate-900 border-b border-teal-200">
                <th className="py-2.5 px-4 text-left font-semibold">Preceding FY Turnover</th>
                <th className="py-2.5 px-4 text-left font-semibold">B2B Invoices (Registered Buyers)</th>
                <th className="py-2.5 px-4 text-left font-semibold">B2C Invoices (Consumers)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-teal-100 text-slate-700">
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-900">Up to ₹5 Crore</td>
                <td className="py-2.5 px-4">Minimum 4-digit HSN/SAC mandatory</td>
                <td className="py-2.5 px-4">Optional (recommended for clarity)</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-900">Above ₹5 Crore</td>
                <td className="py-2.5 px-4">Minimum 6-digit HSN/SAC mandatory</td>
                <td className="py-2.5 px-4">Minimum 6-digit HSN/SAC mandatory</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-900">Exports &amp; Specified Chemicals</td>
                <td className="py-2.5 px-4">8-digit HSN code mandatory</td>
                <td className="py-2.5 px-4">Not applicable</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Expanded FAQ Section */}
      <div className="border-t border-teal-200 pt-6 space-y-4">
        <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
          Frequently Asked Questions — Indian GST Bill &amp; Invoice Rules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white/75 border border-teal-200/80 rounded-lg p-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              1. How do I create and download a free GST bill PDF online?
            </h3>
            <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
              Fill in Document Details (Invoice Number and Date), From (your business name, GSTIN, and address), Bill To (customer details and Place of Supply), and your Items &amp; Services with HSN/SAC codes and GST rates. Click Download PDF to export a crisp, print-ready A4 invoice immediately.
            </p>
          </div>
          <div className="bg-white/75 border border-teal-200/80 rounded-lg p-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              2. How does the generator know when to apply CGST + SGST vs. IGST?
            </h3>
            <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
              When Auto-detect is selected, it compares the first two digits of your Business GSTIN (or selected Business State) with the customer&apos;s Place of Supply state code. Matching codes apply 50/50 CGST + SGST; differing state codes apply 100% IGST automatically.
            </p>
          </div>
          <div className="bg-white/75 border border-teal-200/80 rounded-lg p-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              3. Can I make bills without a GSTIN or for small retail sales?
            </h3>
            <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
              Yes. Switch the top mode selector to Normal Bill to hide GSTIN, Place of Supply, HSN, and tax breakup columns—ideal for unregistered shops, Composition dealers issuing a Bill of Supply, or personal cash receipts.
            </p>
          </div>
          <div className="bg-white/75 border border-teal-200/80 rounded-lg p-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              4. Does this tool support all official Indian GST tax slabs?
            </h3>
            <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
              Yes. Each item row lets you select 0%, 3% (gold/bullion), 5%, 12%, 18%, or 28%, and the invoice automatically groups every HSN/SAC code and rate into the bottom HSN/SAC Tax Summary table.
            </p>
          </div>
          <div className="bg-white/75 border border-teal-200/80 rounded-lg p-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              5. How is Round Off calculated on Indian invoices?
            </h3>
            <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
              When Round Off Total is enabled, fractional paise amounts are rounded to the nearest whole Indian Rupee (e.g., ₹1,180.40 becomes ₹1,180.00 with -₹0.40 round-off; ₹1,180.60 becomes ₹1,181.00 with +₹0.40 round-off), matching standard Indian accounting practice.
            </p>
          </div>
          <div className="bg-white/75 border border-teal-200/80 rounded-lg p-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              6. Can I convert a saved quotation directly into a GST bill?
            </h3>
            <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
              Yes. Click Save Bill while drafting a quotation, then open Saved Bills from the top menu and click To GST Bill or To Normal Bill to convert all line items, customer info, and seller details into a new invoice.
            </p>
          </div>
          <div className="bg-white/75 border border-teal-200/80 rounded-lg p-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              7. What about e-Invoicing (IRN &amp; QR Code) for larger businesses?
            </h3>
            <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
              In India, mandatory e-invoicing via the Invoice Registration Portal (IRP) applies to businesses with aggregate annual turnover exceeding ₹5 Crore. Businesses below ₹5 Crore can directly issue standard GST Tax Invoices generated here without an IRN.
            </p>
          </div>
          <div className="bg-white/75 border border-teal-200/80 rounded-lg p-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              8. Where is my business data and customer list stored?
            </h3>
            <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">
              Everything runs inside your web browser. Your business details, GSTINs, logos, signatures, and saved bills are stored privately in your own browser&apos;s localStorage and are never uploaded to external servers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
