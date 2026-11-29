import { Eye, PenLine } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { AdvertiseModal } from './components/AdvertiseModal';
import { BusinessProfileView } from './components/BusinessProfileView';
import { DocumentEditor } from './components/DocumentEditor';
import { DownloadSuccessModal } from './components/DownloadSuccessModal';
import { GstCalculatorView } from './components/GstCalculatorView';
import { LivePreview } from './components/LivePreview';
import { SavedDocumentsView } from './components/SavedDocumentsView';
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
import {
  BillingDocument,
  BusinessProfile,
  ClientDetails,
  DocumentType,
  TemplateStyle,
} from './types/billing';
import { generateDocumentPdf } from './utils/pdfGenerator';
import {
  deleteClientFromDirectory,
  deleteDocumentFromHistory,
  loadActiveDraft,
  loadBusinessProfile,
  loadSavedClients,
  loadSavedDocuments,
  saveActiveDraft,
  saveBusinessProfile,
  saveClientToDirectory,
  saveDocumentToHistory,
} from './utils/storage';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function App() {
  const isFirstViewRender = useRef(true);
  const [activeView, setActiveView] = useState<WorkspaceView>('editor');
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');

  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>(() =>
    loadBusinessProfile()
  );
  const [savedClients, setSavedClients] = useState<ClientDetails[]>(() => loadSavedClients());
  const [savedDocs, setSavedDocs] = useState<BillingDocument[]>(() => loadSavedDocuments());
  const [activeDoc, setActiveDoc] = useState<BillingDocument>(() => {
    const draft = loadActiveDraft();
    if (draft) return draft;
    const profile = loadBusinessProfile();
    const hasProfile = Boolean(profile.name || profile.gstin);
    return createBlankDocument('gst', hasProfile ? profile : undefined);
  });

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
    const viewTitles: Record<WorkspaceView, string> = {
      editor: 'Free GST Bill Generator Online India | India GST Bill',
      calculator: 'Free Indian GST Calculator Online (CGST, SGST, IGST) | India GST Bill',
      saved: 'Saved GST Bills & Quotations | India GST Bill',
      profile: 'Business GST Profile & Client Directory | India GST Bill',
    };
    document.title = viewTitles[activeView];

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;

    if (isFirstViewRender.current) {
      isFirstViewRender.current = false;
      return;
    }

    window.gtag?.('event', 'page_view', {
      page_title: viewTitles[activeView],
      page_location: canonicalUrl,
      page_path: activeView === 'editor' ? '/' : `/${activeView}`,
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
    const hasProfile = Boolean(businessProfile.name || businessProfile.gstin);
    const next = createBlankDocument(type, hasProfile ? businessProfile : undefined);
    setActiveDoc(next);
    setActiveView('editor');
  };

  const handleLoadSample = () => {
    setActiveDoc(createSampleDocument(activeDoc.type));
  };

  const handleSaveDocument = () => {
    const nextList = saveDocumentToHistory(activeDoc);
    setSavedDocs(nextList);
  };

  const handleDownloadPdf = (docToExport: BillingDocument = activeDoc) => {
    generateDocumentPdf({ ...docToExport, currency: 'INR' });
    setDownloadModalDocNo(docToExport.docNumber || docToExport.type);
    window.gtag?.('event', 'download_pdf', {
      document_type: docToExport.type,
      document_number: docToExport.docNumber || 'draft',
    });
  };

  const handleSaveDefaultBusiness = (profile: BusinessProfile = activeDoc.seller) => {
    saveBusinessProfile(profile);
    setBusinessProfile(profile);
  };

  const handleSaveClient = (client: ClientDetails) => {
    const nextClients = saveClientToDirectory(client);
    setSavedClients(nextClients);
  };

  const handleDeleteClient = (id: string) => {
    setSavedClients(deleteClientFromDirectory(id));
  };

  const handleDeleteDocument = (id: string) => {
    setSavedDocs(deleteDocumentFromHistory(id));
  };

  const handleDuplicateDocument = (source: BillingDocument) => {
    const prefix = source.type === 'gst' ? 'INV' : source.type === 'normal' ? 'BILL' : 'QTN';
    const copy: BillingDocument = {
      ...source,
      currency: 'INR',
      id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      docNumber: `${prefix}-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      issueDate: todayIso(),
      dueDate: addDaysIso(source.type === 'quotation' ? 15 : 7),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setActiveDoc(copy);
    setActiveView('editor');
  };

  const handleConvertQuotation = (source: BillingDocument, targetType: 'gst' | 'normal') => {
    const prefix = targetType === 'gst' ? 'INV' : 'BILL';
    const converted: BillingDocument = {
      ...source,
      currency: 'INR',
      id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: targetType,
      titleOverride: '',
      docNumber: `${prefix}-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      referenceNo: source.docNumber ? `Quote: ${source.docNumber}` : source.referenceNo,
      subject: '',
      issueDate: todayIso(),
      dueDate: addDaysIso(7),
      items: source.items.map((i) => ({
        ...i,
        gstRate: targetType === 'normal' ? 0 : i.gstRate || 18,
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setActiveDoc(converted);
    setActiveView('editor');
  };

  const handleBillClient = (client: ClientDetails) => {
    setActiveDoc({
      ...activeDoc,
      buyer: { ...client },
      updatedAt: new Date().toISOString(),
    });
    setActiveView('editor');
  };

  const handleCreateGstBillFromCalc = (params: {
    baseRate: number;
    quantity: number;
    gstRate: number;
    isInterState: boolean;
  }) => {
    const hasProfile = Boolean(businessProfile.name || businessProfile.gstin);
    const next = createBlankDocument('gst', hasProfile ? businessProfile : undefined);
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
    setActiveView('editor');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopNav
        activeView={activeView}
        onNavigate={setActiveView}
        savedCount={savedDocs.length}
      />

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
          <header className="no-print border-b border-slate-200 pb-3.5">
            <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Free GST Bill Generator Online — GST Invoice, Normal Bill &amp; Quotation PDF Maker
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Create GST tax invoices, non-GST normal bills, and quotations in INR (₹) with automatic CGST, SGST, IGST calculation, HSN/SAC summary, and instant A4 PDF download.
            </p>
          </header>

          {/* Mobile Editor / Preview Toggle */}
          <div className="no-print xl:hidden flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setMobilePane('edit')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mobilePane === 'edit' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>Edit Details</span>
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('preview')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mobilePane === 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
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
                savedClients={savedClients}
                onChange={setActiveDoc}
                onSwitchType={handleSwitchType}
                onNewDocument={() => handleNewDocument(activeDoc.type)}
                onLoadSample={handleLoadSample}
                onSaveDocument={handleSaveDocument}
                onSaveDefaultBusiness={() => handleSaveDefaultBusiness(activeDoc.seller)}
                onSaveClient={handleSaveClient}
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
            className="no-print bg-white border border-slate-200 rounded-lg p-6 space-y-6"
          >
            <div>
              <h2
                id="seo-guide-heading"
                className="font-display text-lg font-bold text-slate-900"
              >
                Free Online GST Bill Generator for Indian Businesses &amp; Freelancers
              </h2>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                India GST Bill helps shopkeepers, agencies, traders, and service providers generate clean A4 billing PDFs without any subscription or login.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
              <article className="space-y-1.5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  GST Tax Invoice Generator (CGST, SGST &amp; IGST)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Automatically detects intra-state (CGST + SGST) or inter-state (IGST) supply from your GSTIN and Place of Supply, complete with an HSN/SAC tax summary table.
                </p>
              </article>

              <article className="space-y-1.5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Free Normal Bill &amp; Cash Receipt Maker
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Switch to Normal Bill mode anytime for non-GST retail bills, receipts, and estimates in Indian Rupees (₹) with item discounts and round-off totals.
                </p>
              </article>

              <article className="space-y-1.5">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Quotation Maker with 1-Click Invoice Conversion
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Prepare professional business quotations and price proposals with validity dates, save them locally, and convert approved quotes into GST bills in one click.
                </p>
              </article>
            </div>

            <div className="border-t border-slate-200 pt-5 space-y-4">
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
                    Can I save my business GSTIN, logo, and client list?
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Yes. Use Business &amp; Clients to store your company logo, GSTIN, bank/UPI details, and frequent buyers so every new bill auto-fills in seconds.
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

      {activeView === 'calculator' && (
        <main className="flex-1">
          <GstCalculatorView
            inlineCreative={sponsorCreatives['inline-banner']}
            onOpenAdvertiseModal={openAdvertiseModal}
            onCreateGstBillFromCalc={handleCreateGstBillFromCalc}
          />
        </main>
      )}

      {activeView === 'saved' && (
        <main className="flex-1">
          <SavedDocumentsView
            documents={savedDocs}
            onOpenDocument={(doc) => {
              setActiveDoc({ ...doc, currency: 'INR' });
              setActiveView('editor');
            }}
            onDownloadPdf={handleDownloadPdf}
            onDuplicateDocument={handleDuplicateDocument}
            onConvertQuotation={handleConvertQuotation}
            onDeleteDocument={handleDeleteDocument}
            onCreateNew={(type) => handleNewDocument(type)}
          />
        </main>
      )}

      {activeView === 'profile' && (
        <main className="flex-1">
          <BusinessProfileView
            profile={businessProfile}
            clients={savedClients}
            onSaveProfile={handleSaveDefaultBusiness}
            onApplyProfileToActive={(prof) =>
              setActiveDoc({ ...activeDoc, seller: { ...prof } })
            }
            onSaveClient={handleSaveClient}
            onDeleteClient={handleDeleteClient}
            onBillClient={handleBillClient}
          />
        </main>
      )}

      {/* Clean Footer with Sponsor / Ad Settings */}
      <footer className="no-print border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            India GST Bill · Free GST Invoice, Normal Bill &amp; Quotation Creator (INR ₹)
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => openAdvertiseModal('top-leaderboard')}
              className="text-slate-600 hover:text-slate-900 font-medium underline underline-offset-4 cursor-pointer"
            >
              Advertise / Sponsor Settings
            </button>
            <span>© {new Date().getFullYear()} India GST Bill</span>
          </div>
        </div>
      </footer>

      <DownloadSuccessModal
        isOpen={downloadModalDocNo !== null}
        docNumber={downloadModalDocNo || ''}
        creative={sponsorCreatives['post-download-rect']}
        onSaveBill={handleSaveDocument}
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
