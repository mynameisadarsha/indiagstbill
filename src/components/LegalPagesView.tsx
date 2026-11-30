import { Building2, ExternalLink, FileCheck2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { AdPlacementId, SponsorCreative } from '../config/ads';
import { AdSlot } from './AdSlot';

export type LegalPageType = 'about' | 'privacy' | 'terms';

interface LegalPagesViewProps {
  page: LegalPageType;
  inlineCreative: SponsorCreative;
  onNavigateLegal: (page: LegalPageType) => void;
  onOpenGenerator: () => void;
  onOpenAdvertiseModal: (placementId: AdPlacementId) => void;
}

export function LegalPagesView({
  page,
  inlineCreative,
  onNavigateLegal,
  onOpenGenerator,
  onOpenAdvertiseModal,
}: LegalPagesViewProps) {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="bg-indigo-50/80 border border-indigo-200 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {(
            [
              { id: 'about', label: 'About Us' },
              { id: 'privacy', label: 'Privacy Policy' },
              { id: 'terms', label: 'Terms & Conditions' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigateLegal(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                page === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenGenerator}
          className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-xs transition-colors whitespace-nowrap cursor-pointer"
        >
          Back to GST Bill Generator
        </button>
      </div>

      {page === 'about' && (
        <article className="bg-slate-100/65 border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
          <header className="space-y-2 border-b border-slate-100 pb-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>About India GST Bill · Powered by BuzyIndia</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              About Us — India GST Bill by BuzyIndia
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              India GST Bill is a free web utility built by <strong>BuzyIndia</strong> to help Indian MSMEs, retail shops, freelancers, consultants, and service businesses create accurate GST tax invoices, normal bills, and quotations in Indian Rupees (₹) with instant A4 PDF export.
            </p>
          </header>

          <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <h2 className="font-display text-lg font-bold text-slate-900">
              What We Provide Free of Cost
            </h2>
            <p>
              Small businesses often need quick, compliant GST billing without complex accounting software subscriptions or forced sign-ups. Our platform gives you a fast, browser-based workspace featuring:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
              <li>
                <strong>Free GST Bill Generator:</strong> Automatic CGST + SGST (intra-state) and IGST (inter-state) calculations, HSN/SAC tax summaries, and amount-in-words in Indian Rupees.
              </li>
              <li>
                <strong>Normal Bill &amp; Quotation Maker:</strong> Clean non-GST bills, cash receipts, and business proposals exported directly as print-ready A4 PDFs.
              </li>
              <li>
                <strong>Indian GST Calculator &amp; GST News:</strong> Instant GST-exclusive and GST-inclusive calculations along with updates on GST Council decisions and CBIC portal changes.
              </li>
            </ul>
          </section>

          <section className="bg-sky-50/80 border border-sky-200 rounded-lg p-5 space-y-4">
            <h2 className="font-display text-base font-bold text-slate-900">
              Company &amp; Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <div className="text-xs font-medium text-slate-500">Company Name</div>
                <div className="font-semibold text-slate-900">BuzyIndia</div>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-medium text-slate-500">Official Website</div>
                <div>
                  <a
                    href="https://www.buzyindia.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:underline underline-offset-4"
                  >
                    <span>www.buzyindia.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-medium text-slate-500">Contact Address</div>
                <div className="flex items-start gap-2 text-slate-800">
                  <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>Hagadur, Whitefield, Bengaluru - 560066, Karnataka, India</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-medium text-slate-500">Phone Number</div>
                <div className="flex items-center gap-2 text-slate-800 font-mono-num">
                  <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                  <a
                    href="tel:+917795585046"
                    className="font-semibold text-slate-900 hover:underline underline-offset-4"
                  >
                    7795585046
                  </a>
                </div>
              </div>
            </div>
          </section>
        </article>
      )}

      {page === 'privacy' && (
        <article className="bg-slate-100/65 border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
          <header className="space-y-2 border-b border-slate-100 pb-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacy Policy</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Privacy Policy — India GST Bill (BuzyIndia)
            </h1>
            <p className="text-xs text-slate-500 font-mono-num">
              Last Updated: November 29, 2026
            </p>
          </header>

          <div className="space-y-5 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                1. Browser-Only Billing Data &amp; Local Storage
              </h2>
              <p>
                India GST Bill (operated by <strong>BuzyIndia</strong>) processes your invoices, normal bills, quotations, GSTIN numbers, customer addresses, and uploaded logos/signatures locally inside your own web browser. We do not collect, upload, sell, or store your billing documents on external servers. Your active draft is stored only in your browser&apos;s localStorage for your convenience and can be cleared anytime by clearing browser site data or clicking &ldquo;New&rdquo;.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                2. Google AdSense &amp; Advertising Cookies
              </h2>
              <p>
                To keep this GST bill generator completely free for users, we partner with Google AdSense and direct sponsors to display advertisements.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites on the internet.
                </li>
                <li>
                  Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.
                </li>
                <li>
                  Users may opt out of personalized advertising by visiting{' '}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-slate-900 underline underline-offset-4"
                  >
                    Google Ads Settings
                  </a>{' '}
                  or{' '}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-slate-900 underline underline-offset-4"
                  >
                    www.aboutads.info
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                3. Analytics &amp; Usage Measurement
              </h2>
              <p>
                We use Google Analytics (Measurement ID: <span className="font-mono-num">G-VJ3HH7R021</span>) and Google Tag Manager to understand aggregate traffic volume, page views, device types, and PDF download counts so we can improve site reliability and performance. These analytics metrics do not include the contents of your invoices or customer details.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                4. External Links
              </h2>
              <p>
                Our GST News section and sponsor banners may link to external websites (such as official CBIC / GSTN portals or sponsor sites). BuzyIndia is not responsible for the privacy practices or content of external websites.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                5. Contact Information
              </h2>
              <p>
                For any privacy-related questions or requests, please contact <strong>BuzyIndia</strong> at Hagadur, Whitefield, Bengaluru - 560066, Phone: <span className="font-mono-num">7795585046</span>, or visit{' '}
                <a
                  href="https://www.buzyindia.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-slate-900 underline underline-offset-4"
                >
                  www.buzyindia.com
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      )}

      {page === 'terms' && (
        <article className="bg-slate-100/65 border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
          <header className="space-y-2 border-b border-slate-100 pb-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Terms &amp; Conditions</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Terms &amp; Conditions — India GST Bill (BuzyIndia)
            </h1>
            <p className="text-xs text-slate-500 font-mono-num">
              Last Updated: November 29, 2026
            </p>
          </header>

          <div className="space-y-5 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using India GST Bill (operated by <strong>BuzyIndia</strong>,{' '}
                <a
                  href="https://www.buzyindia.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-slate-900 underline underline-offset-4"
                >
                  www.buzyindia.com
                </a>
                ), you agree to comply with these Terms &amp; Conditions. The tool is provided free of charge for creating GST bills, normal bills, quotations, and GST tax estimates.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                2. Tax Compliance &amp; Accuracy Responsibility
              </h2>
              <p>
                While every care is taken to ensure accurate CGST, SGST, IGST, HSN summary, and GST calculator math, India GST Bill is a formatting and calculation utility—not a substitute for professional chartered accountant (CA) advice or official GST portal filing. Users are solely responsible for verifying GSTIN numbers, HSN/SAC classifications, applicable tax slabs, e-invoicing thresholds, and final invoice totals before issuing documents or filing returns on <span className="font-mono-num">gst.gov.in</span>.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                3. No Warranty &amp; Limitation of Liability
              </h2>
              <p>
                The service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. Because document drafts are saved locally in your browser, BuzyIndia is not liable for data loss caused by clearing browser cache, device failure, or third-party browser extensions.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                4. Advertisements &amp; Third-Party Content
              </h2>
              <p>
                India GST Bill displays advertisements served through Google AdSense and direct business sponsors. BuzyIndia does not endorse third-party advertised products or services and is not responsible for transactions entered into with third-party advertisers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                5. Governing Law &amp; Contact
              </h2>
              <p>
                These Terms are governed by the laws of India, with jurisdiction in Bengaluru, Karnataka. For support or inquiries, contact <strong>BuzyIndia</strong>, Hagadur, Whitefield, Bengaluru - 560066, Phone: <span className="font-mono-num">7795585046</span>.
              </p>
            </section>
          </div>
        </article>
      )}

      <AdSlot
        placementId="inline-banner"
        creative={inlineCreative}
        onOpenAdvertiseModal={onOpenAdvertiseModal}
      />
    </div>
  );
}
