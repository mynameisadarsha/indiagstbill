import { Eye, PenLine } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { AdvertiseModal } from './components/AdvertiseModal';
import { DocumentEditor } from './components/DocumentEditor';
import { DownloadSuccessModal } from './components/DownloadSuccessModal';
import { GstCalculatorView } from './components/GstCalculatorView';
import { GstNewsView } from './components/GstNewsView';
import { LegalPagesView } from './components/LegalPagesView';
import { LivePreview } from './components/LivePreview';
import { SavedDocumentsView } from './components/SavedDocumentsView';
import { SeoLandingPageView } from './components/SeoLandingPageView';
import { TopNav, WorkspaceView } from './components/TopNav';
import {
  AdPlacementId,
  SponsorCreative,
  loadSponsorCreatives,
  saveSponsorCreatives,
} from './config/ads';
import {
  addDaysIso,
  createBlankDocument,
  createSampleDocument,
  todayIso,
} from './data/indianStates';
import { SEO_PAGES, getSeoPageBySlug } from './data/seoPages';
import { BillingDocument, DocumentType, TemplateStyle } from './types/billing';
import { generateDocumentPdf } from './utils/pdfGenerator';
import {
  deleteDocumentFromHistory,
  loadActiveDraft,
  loadSavedDocuments,
  saveActiveDraft,
  saveDocumentToHistory,
} from './utils/storage';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const VIEW_PATHS: Record<WorkspaceView, string> = {
  editor: '/',
  saved: '/saved-bills',
  calculator: '/gst-calculator',
  news: '/gst-news',
  about: '/about',
  privacy: '/privacy-policy',
  terms: '/terms',
  'free-gst-bill-generator': '/free-gst-bill-generator',
  'free-gst-invoice-generator-india': '/free-gst-invoice-generator-india',
  'gst-bill-maker-online': '/gst-bill-maker-online',
  'gst-invoice-pdf-generator': '/gst-invoice-pdf-generator',
  'gst-invoice-maker-without-login': '/gst-invoice-maker-without-login',
  'free-invoice-generator-for-small-business': '/free-invoice-generator-for-small-business',
  'online-gst-billing-tool': '/online-gst-billing-tool',
};

function resolveViewFromPath(pathname: string): WorkspaceView {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const match = (Object.entries(VIEW_PATHS) as Array<[WorkspaceView, string]>).find(
    ([, path]) => path === clean
  );
  return match ? match[0] : 'editor';
}

export default function App() {
  const isFirstViewRender = useRef(true);
  const [activeView, setActiveView] = useState<WorkspaceView>(() =>
    resolveViewFromPath(window.location.pathname)
  );
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');

  const [activeDoc, setActiveDoc] = useState<BillingDocument>(() => {
    const draft = loadActiveDraft();
    if (draft) return draft;
    return createBlankDocument('gst');
  });
  const [savedDocs, setSavedDocs] = useState<BillingDocument[]>(() => loadSavedDocuments());

  const [sponsorCreatives, setSponsorCreatives] = useState<
    Record<AdPlacementId, SponsorCreative>
  >(() => loadSponsorCreatives());
  const [advertiseModal, setAdvertiseModal] = useState<{
    open: boolean;
    placement: AdPlacementId;
  }>({ open: false, placement: 'top-leaderboard' });
  const [downloadModalDocNo, setDownloadModalDocNo] = useState<string | null>(null);

  useEffect(() => {
    saveActiveDraft(activeDoc);
  }, [activeDoc]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveView(resolveViewFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (view: WorkspaceView) => {
    setActiveView(view);
    const nextPath = VIEW_PATHS[view] || '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const seoPage = getSeoPageBySlug(activeView);
    const defaultDesc =
      'Create free GST tax invoices, normal bills, and quotations online in India. Auto-calculate CGST, SGST, IGST & HSN summary with instant A4 PDF download.';

    const baseTitles: Record<
      Exclude<WorkspaceView, (typeof SEO_PAGES)[number]['slug']>,
      { title: string; description: string }
    > = {
      editor: {
        title: 'Free GST Bill Generator Online India | India GST Bill',
        description: defaultDesc,
      },
      saved: {
        title: 'Saved Bills & Quotations | India GST Bill',
        description:
          'View, edit, duplicate, download A4 PDFs, or convert saved GST invoices, normal bills, and quotations stored locally in your browser.',
      },
      calculator: {
        title: 'Free Indian GST Calculator Online (CGST, SGST, IGST) | India GST Bill',
        description:
          'Calculate GST-exclusive or GST-inclusive amounts in Indian Rupees (₹) with automatic CGST + SGST, IGST, Cess, and slab comparisons.',
      },
      news: {
        title: 'Latest GST News & CBIC Updates India | India GST Bill',
        description:
          'Read latest Indian GST news, GST Council decisions, CBIC notifications, IMS reconciliation updates, and e-invoicing rules.',
      },
      about: {
        title: 'About BuzyIndia — India GST Bill',
        description:
          'Learn about India GST Bill operated by BuzyIndia (www.buzyindia.com), Hagadur, Whitefield, Bengaluru-560066.',
      },
      privacy: {
        title: 'Privacy Policy — India GST Bill (BuzyIndia)',
        description:
          'Privacy Policy for India GST Bill by BuzyIndia covering local browser billing data, Google AdSense cookies, and Google Analytics.',
      },
      terms: {
        title: 'Terms & Conditions — India GST Bill (BuzyIndia)',
        description:
          'Terms and Conditions for using the free India GST Bill generator, calculator, and GST news tools provided by BuzyIndia.',
      },
    };

    const meta = seoPage
      ? { title: seoPage.metaTitle, description: seoPage.metaDescription }
      : baseTitles[activeView as keyof typeof baseTitles];

    document.title = meta.title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = value;
    };

    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    const canonicalUrl = `${window.location.origin}${VIEW_PATHS[activeView] || '/'}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    if (isFirstViewRender.current) {
      isFirstViewRender.current = false;
      return;
    }

    window.gtag?.('event', 'page_view', {
      page_title: meta.title,
      page_location: canonicalUrl,
      page_path: VIEW_PATHS[activeView] || '/',
    });
  }, [activeView]);

  const handleSaveCreatives = (next: Record<AdPlacementId, SponsorCreative>) => {
    setSponsorCreatives(next);
    saveSponsorCreatives(next);
  };

  const openAdvertiseModal = (placement: AdPlacementId = 'top-leaderboard') => {
    setAdvertiseModal({ open: true, placement });
  };

  const handleSwitchType = (nextType: DocumentType) => {
    if (nextType === activeDoc.type) return;
    const prefix = nextType === 'gst' ? 'INV' : nextType === 'normal' ? 'BILL' : 'QTN';
    const trimmedDocNo = activeDoc.docNumber.trim();
    const nextDocNumber = trimmedDocNo
      ? `${prefix}-${trimmedDocNo.split('-').slice(1).join('-') || trimmedDocNo}`
      : '';
    setActiveDoc({
      ...activeDoc,
      type: nextType,
      currency: 'INR',
      docNumber: nextDocNumber,
      includeGstOnQuotation:
        nextType === 'quotation' ? activeDoc.includeGstOnQuotation : nextType === 'gst',
      items: activeDoc.items.map((item) => ({
        ...item,
        gstRate: nextType === 'normal' ? 0 : item.gstRate || 18,
      })),
      updatedAt: new Date().toISOString(),
    });
  };

  const handleNewDocument = (type: DocumentType = activeDoc.type) => {
    setActiveDoc(createBlankDocument(type));
    navigateTo('editor');
  };

  const handleLoadSample = () => {
    setActiveDoc(createSampleDocument(activeDoc.type));
  };

  const handleSaveDocument = (docToSave: BillingDocument = activeDoc) => {
    const updatedList = saveDocumentToHistory({
      ...docToSave,
      currency: 'INR',
      updatedAt: new Date().toISOString(),
    });
    setSavedDocs(updatedList);
  };

  const handleDeleteDocument = (id: string) => {
    setSavedDocs(deleteDocumentFromHistory(id));
  };

  const handleDuplicateDocument = (doc: BillingDocument) => {
    const prefix = doc.type === 'gst' ? 'INV' : doc.type === 'normal' ? 'BILL' : 'QTN';
    const nextDoc: BillingDocument = {
      ...doc,
      id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      docNumber: `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`,
      issueDate: todayIso(),
      dueDate: addDaysIso(15),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setSavedDocs(saveDocumentToHistory(nextDoc));
    setActiveDoc(nextDoc);
    navigateTo('editor');
  };

  const handleConvertQuotation = (doc: BillingDocument, targetType: 'gst' | 'normal') => {
    const prefix = targetType === 'gst' ? 'INV' : 'BILL';
    const converted: BillingDocument = {
      ...doc,
      id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: targetType,
      currency: 'INR',
      docNumber: `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`,
      issueDate: todayIso(),
      dueDate: addDaysIso(15),
      includeGstOnQuotation: targetType === 'gst',
      items: doc.items.map((item) => ({
        ...item,
        gstRate: targetType === 'normal' ? 0 : item.gstRate || 18,
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setSavedDocs(saveDocumentToHistory(converted));
    setActiveDoc(converted);
    navigateTo('editor');
  };

  const handleDownloadPdf = (docToExport: BillingDocument = activeDoc) => {
    generateDocumentPdf({ ...docToExport, currency: 'INR' });
    setDownloadModalDocNo(docToExport.docNumber || docToExport.type);
    window.gtag?.('event', 'download_pdf', {
      document_type: docToExport.type,
      document_number: docToExport.docNumber || 'draft',
    });
  };

  const handleCreateGstBillFromCalc = (params: {
    baseRate: number;
    quantity: number;
    gstRate: number;
    isInterState: boolean;
  }) => {
    const next = createBlankDocument('gst');
    next.taxMode = params.isInterState ? 'interstate' : 'intrastate';
    next.items = [
      {
        ...next.items[0],
        name: 'Item / Service',
        rate: params.baseRate,
        quantity: params.quantity,
        gstRate: params.gstRate,
      },
    ];
    setActiveDoc(next);
    navigateTo('editor');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopNav activeView={activeView} onNavigate={navigateTo} savedCount={savedDocs.length} />

      {/* Top Leaderboard Ad / Sponsor Banner */}
      <div className="no-print max-w-[1440px] w-full mx-auto px-4 sm:px-6 pt-4">
        <AdSlot
          placementId="top-leaderboard"
          creative={sponsorCreatives['top-leaderboard']}
          onOpenAdvertiseModal={openAdvertiseModal}
        />
      </div>

      {activeView === 'editor' && (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 space-y-5">
          {/* SEO Primary Heading */}
          <header className="no-print bg-indigo-50/80 border border-indigo-200 rounded-lg px-5 py-4">
            <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Free GST Bill Generator Online — GST Invoice, Normal Bill &amp; Quotation PDF Maker
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              Create GST tax invoices, non-GST normal bills, and quotations in INR (₹) with automatic CGST, SGST, IGST calculation, HSN/SAC summary, and instant A4 PDF download.
            </p>
          </header>

          {/* Mobile Editor / Preview Toggle */}
          <div className="no-print xl:hidden flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setMobilePane('edit')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mobilePane === 'edit'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>Edit Details</span>
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('preview')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mobilePane === 'preview'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>A4 Preview</span>
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div
              className={`no-print xl:col-span-6 ${
                mobilePane === 'edit' ? 'block' : 'hidden xl:block'
              }`}
            >
              <DocumentEditor
                doc={activeDoc}
                onChange={setActiveDoc}
                onSwitchType={handleSwitchType}
                onNewDocument={() => handleNewDocument(activeDoc.type)}
                onLoadSample={handleLoadSample}
                onSaveDocument={() => handleSaveDocument(activeDoc)}
                onDownloadPdf={() => handleDownloadPdf(activeDoc)}
              />
            </div>

            <div
              className={`xl:col-span-6 xl:sticky xl:top-20 ${
                mobilePane === 'preview' ? 'block' : 'hidden xl:block'
              }`}
            >
              <LivePreview
                doc={activeDoc}
                onChangeTemplate={(style: TemplateStyle) =>
                  setActiveDoc({ ...activeDoc, templateStyle: style })
                }
                onDownloadPdf={() => handleDownloadPdf(activeDoc)}
              />
            </div>
          </div>

          {/* Inline Partner / AdSense Banner */}
          <AdSlot
            placementId="inline-banner"
            creative={sponsorCreatives['inline-banner']}
            onOpenAdvertiseModal={openAdvertiseModal}
          />

          {/* SEO Overview & FAQ Section */}
          <section
            aria-labelledby="seo-guide-heading"
            className="no-print bg-teal-50/65 border border-teal-200 rounded-lg p-6 space-y-6"
          >
            <div>
              <h2
                id="seo-guide-heading"
                className="font-display text-lg font-bold text-slate-900"
              >
                Free Online GST Bill Generator for Indian Businesses &amp; Freelancers
              </h2>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                India GST Bill helps shopkeepers, agencies, traders, and service providers generate clean A4 billing PDFs without any subscription or login.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
              <article className="space-y-1.5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  GST Tax Invoice Generator (CGST, SGST &amp; IGST)
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Automatically detects intra-state (CGST + SGST) or inter-state (IGST) supply from your GSTIN and Place of Supply, complete with an HSN/SAC tax summary table.
                </p>
              </article>

              <article className="space-y-1.5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Free Normal Bill &amp; Cash Receipt Maker
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Switch to Normal Bill mode anytime for non-GST retail bills, receipts, and estimates in Indian Rupees (₹) with item discounts and round-off totals.
                </p>
              </article>

              <article className="space-y-1.5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Quotation Maker with Instant A4 PDF Export
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Prepare professional business quotations and price proposals with validity dates, custom subject lines, and instant A4 PDF downloads.
                </p>
              </article>
            </div>

            <div className="border-t border-teal-200 pt-5 space-y-4">
              <h2 className="font-display text-base font-bold text-slate-900">
                Frequently Asked Questions — Free GST Bill Maker India
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    How do I create and download a free GST bill PDF online?
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Fill in Document Details, From (Your Business), Bill To (Customer), and Items &amp; Services, then click Download PDF to save an A4 tax invoice immediately.
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    Does this GST bill generator support HSN/SAC codes and GST slabs?
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Yes. Add HSN/SAC codes per item with 0%, 3%, 5%, 12%, 18%, or 28% GST rates, and the PDF automatically includes a compliant HSN/SAC tax breakup table.
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    Can I upload my business logo and signature to the PDF?
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Yes. Upload your company logo and signature image directly in the editor and add bank or UPI details for instant inclusion on your A4 PDF invoice.
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">
                    Is my GST billing data private and free to use?
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Yes. All invoices, normal bills, and quotations are generated directly inside your browser with zero watermarks and no paid plans.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {activeView === 'saved' && (
        <main className="flex-1">
          <SavedDocumentsView
            documents={savedDocs}
            inlineCreative={sponsorCreatives['inline-banner']}
            onOpenDocument={(doc) => {
              setActiveDoc(doc);
              navigateTo('editor');
            }}
            onDownloadPdf={handleDownloadPdf}
            onDuplicateDocument={handleDuplicateDocument}
            onConvertQuotation={handleConvertQuotation}
            onDeleteDocument={handleDeleteDocument}
            onCreateNew={handleNewDocument}
            onOpenAdvertiseModal={openAdvertiseModal}
          />
        </main>
      )}

      {activeView === 'calculator' && (
        <main className="flex-1">
          <GstCalculatorView
            inlineCreative={sponsorCreatives['inline-banner']}
            onOpenAdvertiseModal={openAdvertiseModal}
            onCreateGstBillFromCalc={handleCreateGstBillFromCalc}
          />
        </main>
      )}

      {activeView === 'news' && (
        <main className="flex-1">
          <GstNewsView
            inlineCreative={sponsorCreatives['inline-banner']}
            onOpenAdvertiseModal={openAdvertiseModal}
            onOpenCalculator={() => navigateTo('calculator')}
            onOpenGenerator={() => navigateTo('editor')}
          />
        </main>
      )}

      {(activeView === 'about' || activeView === 'privacy' || activeView === 'terms') && (
        <main className="flex-1">
          <LegalPagesView
            page={activeView}
            inlineCreative={sponsorCreatives['inline-banner']}
            onNavigateLegal={(page) => navigateTo(page)}
            onOpenGenerator={() => navigateTo('editor')}
            onOpenAdvertiseModal={openAdvertiseModal}
          />
        </main>
      )}

      {(() => {
        const activeSeoPage = getSeoPageBySlug(activeView);
        if (!activeSeoPage) return null;
        return (
          <main className="flex-1">
            <SeoLandingPageView
              page={activeSeoPage}
              inlineCreative={sponsorCreatives['inline-banner']}
              onStartBilling={(docType) => handleNewDocument(docType)}
              onOpenCalculator={() => navigateTo('calculator')}
              onNavigateSeoPage={(slug) => navigateTo(slug)}
              onOpenAdvertiseModal={openAdvertiseModal}
            />
          </main>
        );
      })()}

      {/* Footer with SEO Tool Pages, Policy, Legal & Sponsor Links */}
      <footer className="no-print border-t border-slate-800 bg-slate-900 text-slate-300 mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-4">
          <div className="pb-4 border-b border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="font-semibold text-white">Popular GST Billing Pages:</span>
            {SEO_PAGES.map((p) => (
              <a
                key={p.slug}
                href={p.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(p.slug);
                }}
                className={`hover:underline underline-offset-4 ${
                  activeView === p.slug
                    ? 'font-semibold text-sky-300 underline'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {p.navLabel}
              </a>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div className="text-center md:text-left">
              India GST Bill · Free GST Invoice, Normal Bill &amp; Quotation Creator (INR ₹) · By{' '}
              <a
                href="https://www.buzyindia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sky-300 hover:text-white underline underline-offset-4"
              >
                BuzyIndia
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <a
                href="/saved-bills"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('saved');
                }}
                className="text-slate-300 hover:text-white font-medium hover:underline underline-offset-4"
              >
                Saved Bills
              </a>
              <a
                href="/gst-news"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('news');
                }}
                className="text-slate-300 hover:text-white font-medium hover:underline underline-offset-4"
              >
                GST News
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('about');
                }}
                className="text-slate-300 hover:text-white font-medium hover:underline underline-offset-4"
              >
                About
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('privacy');
                }}
                className="text-slate-300 hover:text-white font-medium hover:underline underline-offset-4"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('terms');
                }}
                className="text-slate-300 hover:text-white font-medium hover:underline underline-offset-4"
              >
                Terms
              </a>
              <button
                type="button"
                onClick={() => openAdvertiseModal('top-leaderboard')}
                className="text-amber-300 hover:text-amber-200 font-medium underline underline-offset-4 cursor-pointer"
              >
                Advertise / Sponsor
              </button>
              <span className="text-slate-400">© {new Date().getFullYear()} BuzyIndia</span>
            </div>
          </div>
        </div>
      </footer>

      <DownloadSuccessModal
        isOpen={downloadModalDocNo !== null}
        docNumber={downloadModalDocNo || ''}
        creative={sponsorCreatives['post-download-rect']}
        onSaveBill={() => handleSaveDocument(activeDoc)}
        onOpenAdvertiseModal={openAdvertiseModal}
        onClose={() => setDownloadModalDocNo(null)}
      />

      <AdvertiseModal
        isOpen={advertiseModal.open}
        initialPlacement={advertiseModal.placement}
        creatives={sponsorCreatives}
        onSaveCreatives={handleSaveCreatives}
        onClose={() => setAdvertiseModal((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
