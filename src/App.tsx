import { Eye, PenLine } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { DocumentEditor } from './components/DocumentEditor';
import { DownloadSuccessModal } from './components/DownloadSuccessModal';
import { GstAmendmentNewsPage } from './components/GstAmendmentNewsPage';
import { GstCalculatorView } from './components/GstCalculatorView';
import { GstGuideSection } from './components/GstGuideSection';
import { GstKnowledgePageView } from './components/GstKnowledgePageView';
import { GstNewsView } from './components/GstNewsView';
import { LegalPagesView } from './components/LegalPagesView';
import { LivePreview } from './components/LivePreview';
import { SavedDocumentsView } from './components/SavedDocumentsView';
import { SeoLandingPageView } from './components/SeoLandingPageView';
import { TopNav, WorkspaceView } from './components/TopNav';
import {
  GST_KNOWLEDGE_PAGES,
  getGstKnowledgePageBySlug,
} from './data/gstKnowledgePages';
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
  'gst-amendment-bills-2026-parliament-approval': '/gst-amendment-bills-2026-parliament-approval',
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
  'what-is-gst-india-registration-returns': '/what-is-gst-india-registration-returns',
  'major-gst-court-cases-orders-india': '/major-gst-court-cases-orders-india',
  'difference-normal-gst-rule-14a-compensation-gst': '/difference-normal-gst-rule-14a-compensation-gst',
  'what-is-eway-bill-who-should-generate': '/what-is-eway-bill-who-should-generate',
  'gst-return-types-gstr1-gstr1a-gstr2a-gstr2b-gstr3b': '/gst-return-types-gstr1-gstr1a-gstr2a-gstr2b-gstr3b',
  'common-gst-return-filing-mistakes': '/common-gst-return-filing-mistakes',
  'what-is-cgst-sgst-igst-india': '/what-is-cgst-sgst-igst-india',
  'how-gst-tax-is-distributed-state-central': '/how-gst-tax-is-distributed-state-central',
  'what-is-itc-input-tax-credit-rules-india': '/what-is-itc-input-tax-credit-rules-india',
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
  const [downloadModalFilename, setDownloadModalFilename] = useState<string | null>(null);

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
    const knowledgePage = getGstKnowledgePageBySlug(activeView);
    const defaultDesc =
      'Create free GST tax invoices, normal bills, and quotations online in India. Auto-calculate CGST, SGST, IGST & HSN summary with instant A4 PDF download.';

    const baseTitles: Record<
      Exclude<
        WorkspaceView,
        (typeof SEO_PAGES)[number]['slug'] | (typeof GST_KNOWLEDGE_PAGES)[number]['slug']
      >,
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
      'gst-amendment-bills-2026-parliament-approval': {
        title: 'Parliament GST Amendment Bills 2026: Old vs New Rules | India GST Bill',
        description:
          'Detailed comparison of the CGST, IGST & UTGST (Amendment) Bills 2026 passed by Lok Sabha on Dec 24, 2026: Section 69 arrest removal, ₹5 Cr prosecution threshold, ₹10,000 SCN relief & ITC changes.',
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
      : knowledgePage
        ? { title: knowledgePage.metaTitle, description: knowledgePage.metaDescription }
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

    setMeta('meta[name="robots"]', 'name', 'robots', activeView === 'saved' ? 'noindex, follow' : 'index, follow');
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
    const filename = generateDocumentPdf({ ...docToExport, currency: 'INR' });
    setDownloadModalFilename(filename);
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

          {/* Substantial Publisher Guide & FAQ Section */}
          <GstGuideSection />

          {/* Ad slot positioned exclusively alongside rich publisher content */}
          <AdSlot placementId="inline-banner" />
        </main>
      )}

      {activeView === 'saved' && (
        <main className="flex-1">
          <SavedDocumentsView
            documents={savedDocs}
            onOpenDocument={(doc) => {
              setActiveDoc(doc);
              navigateTo('editor');
            }}
            onDownloadPdf={handleDownloadPdf}
            onDuplicateDocument={handleDuplicateDocument}
            onConvertQuotation={handleConvertQuotation}
            onDeleteDocument={handleDeleteDocument}
            onCreateNew={handleNewDocument}
          />
        </main>
      )}

      {activeView === 'calculator' && (
        <main className="flex-1">
          <GstCalculatorView onCreateGstBillFromCalc={handleCreateGstBillFromCalc} />
        </main>
      )}

      {activeView === 'news' && (
        <main className="flex-1">
          <GstNewsView
            onOpenCalculator={() => navigateTo('calculator')}
            onOpenGenerator={() => navigateTo('editor')}
            onOpenKnowledgePage={(slug) => navigateTo(slug)}
            onOpenSeoPage={(slug) => navigateTo(slug)}
            onOpenAmendmentNews={() => navigateTo('gst-amendment-bills-2026-parliament-approval')}
          />
        </main>
      )}

      {activeView === 'gst-amendment-bills-2026-parliament-approval' && (
        <main className="flex-1">
          <GstAmendmentNewsPage
            onBackToNews={() => navigateTo('news')}
            onOpenGenerator={() => navigateTo('editor')}
            onOpenCalculator={() => navigateTo('calculator')}
            onOpenItcGuide={() => navigateTo('what-is-itc-input-tax-credit-rules-india')}
          />
        </main>
      )}

      {(activeView === 'about' || activeView === 'privacy' || activeView === 'terms') && (
        <main className="flex-1">
          <LegalPagesView
            page={activeView}
            onNavigateLegal={(page) => navigateTo(page)}
            onOpenGenerator={() => navigateTo('editor')}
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
              onStartBilling={(docType) => handleNewDocument(docType)}
              onOpenCalculator={() => navigateTo('calculator')}
              onNavigateSeoPage={(slug) => navigateTo(slug)}
            />
          </main>
        );
      })()}

      {(() => {
        const activeKnowledgePage = getGstKnowledgePageBySlug(activeView);
        if (!activeKnowledgePage) return null;
        return (
          <main className="flex-1">
            <GstKnowledgePageView
              page={activeKnowledgePage}
              onSelectGuide={(slug) => navigateTo(slug)}
              onOpenGenerator={() => navigateTo('editor')}
              onOpenCalculator={() => navigateTo('calculator')}
            />
          </main>
        );
      })()}

      {/* Footer with GST Guides, SEO Tool Pages, Policy & Legal Links */}
      <footer className="no-print border-t border-slate-800 bg-slate-900 text-slate-300 mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-4">
          <div className="pb-4 border-b border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="font-semibold text-white">GST Knowledge Guides:</span>
            {GST_KNOWLEDGE_PAGES.map((g) => (
              <a
                key={g.slug}
                href={g.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(g.slug);
                }}
                className={`hover:underline underline-offset-4 ${
                  activeView === g.slug
                    ? 'font-semibold text-sky-300 underline'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {g.navLabel}
              </a>
            ))}
          </div>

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
              <span className="text-slate-400">© {new Date().getFullYear()} BuzyIndia</span>
            </div>
          </div>
        </div>
      </footer>

      <DownloadSuccessModal
        isOpen={downloadModalFilename !== null}
        filename={downloadModalFilename || ''}
        onSaveBill={() => handleSaveDocument(activeDoc)}
        onClose={() => setDownloadModalFilename(null)}
      />
    </div>
  );
}
