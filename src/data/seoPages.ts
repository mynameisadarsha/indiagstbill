import { DocumentType } from '../types/billing';

export type SeoPageSlug =
  | 'free-gst-bill-generator'
  | 'free-gst-invoice-generator-india'
  | 'gst-bill-maker-online'
  | 'gst-invoice-pdf-generator'
  | 'gst-invoice-maker-without-login'
  | 'free-invoice-generator-for-small-business'
  | 'online-gst-billing-tool';

export interface SeoPageConfig {
  slug: SeoPageSlug;
  path: `/${SeoPageSlug}`;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  subtitle: string;
  defaultDocType: DocumentType;
  primaryCta: string;
  highlights: Array<{ title: string; body: string }>;
  steps: Array<{ step: string; title: string; detail: string }>;
  checklistTitle: string;
  checklist: string[];
  guideTitle: string;
  guideParagraphs: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export const SEO_PAGES: SeoPageConfig[] = [
  {
    slug: 'free-gst-bill-generator',
    path: '/free-gst-bill-generator',
    navLabel: 'Free GST Bill Generator',
    metaTitle: 'Free GST Bill Generator Online India | India GST Bill',
    metaDescription:
      'Use our Free GST Bill Generator to create CGST, SGST, and IGST bills in INR with HSN summary and instant A4 PDF download. No signup required.',
    kicker: '100% Free Indian Billing Tool',
    h1: 'Free GST Bill Generator',
    subtitle:
      'Generate compliant GST bills in Indian Rupees (₹) with automatic CGST + SGST or IGST tax splits, HSN/SAC breakup, and instant A4 PDF download.',
    defaultDocType: 'gst',
    primaryCta: 'Create Free GST Bill Now',
    highlights: [
      {
        title: 'Automatic CGST, SGST & IGST Split',
        body: 'Enter your state or GSTIN and the buyer’s Place of Supply. Intra-state bills split tax into CGST + SGST, while inter-state bills apply IGST automatically.',
      },
      {
        title: 'HSN / SAC Tax Summary Table',
        body: 'Include HSN or SAC codes for every product or service line item and get a clean tax summary table formatted for Indian accounting.',
      },
      {
        title: 'Zero Watermarks & Instant PDF',
        body: 'Export crisp A4 GST bills with your business logo, signature image, and bank/UPI payment details without watermarks or monthly fees.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Enter Seller & Buyer Details',
        detail: 'Add your trade name, GSTIN, address, and the customer’s billing info or Place of Supply.',
      },
      {
        step: '02',
        title: 'Add Items, HSN & GST Slab',
        detail: 'Input item names, quantities, rates in INR, discounts, and 0%–28% GST slabs.',
      },
      {
        step: '03',
        title: 'Preview & Download A4 PDF',
        detail: 'Pick Classic, Modern, or Executive layout and click Download PDF for an instant copy.',
      },
    ],
    checklistTitle: 'What Every Valid Indian GST Bill Should Include',
    checklist: [
      'Supplier name, registered address, and 15-digit GSTIN.',
      'Unique sequential invoice number and date of issue.',
      'Recipient name, billing address, GSTIN (for B2B), and Place of Supply state.',
      'Item description, HSN/SAC code, taxable value, and CGST/SGST/IGST breakup.',
      'Total invoice value in figures and Indian Rupees in words.',
    ],
    guideTitle: 'How a Compliant Free GST Bill Protects Your Input Tax Credit & Cash Flow',
    guideParagraphs: [
      'Every time a registered Indian business sells goods or services to another GST-registered buyer, the buyer relies on your Tax Invoice to claim Input Tax Credit (ITC) in Form GSTR-2B and reconcile entries inside the GST Portal Invoice Management System (IMS). Missing a Place of Supply state code, transposing a digit in a 15-character GSTIN, or leaving out HSN codes can delay vendor payments by weeks.',
      'India GST Bill eliminates manual spreadsheet errors by calculating taxable amounts after item-level and overall discounts, automatically splitting tax into equal CGST and SGST percentages for intra-state sales or IGST for inter-state supplies, and generating a dedicated HSN/SAC tax summary table ready for your monthly GSTR-1 Table 12 return.',
    ],
    faqs: [
      {
        question: 'Is this Free GST Bill Generator completely free?',
        answer:
          'Yes. You can create and download unlimited GST bills, normal bills, and quotations in PDF format at zero cost.',
      },
      {
        question: 'Can I generate both B2B and B2C GST bills?',
        answer:
          'Yes. Buyer GSTIN is optional, so you can issue B2B tax invoices with buyer GSTIN or B2C retail bills seamlessly.',
      },
      {
        question: 'Does it calculate Indian Rupees in words automatically?',
        answer:
          'Yes. Grand totals are automatically converted into Indian numbering format (Lakhs and Crores) in Rupees and Paise.',
      },
    ],
  },
  {
    slug: 'free-gst-invoice-generator-india',
    path: '/free-gst-invoice-generator-india',
    navLabel: 'Free GST Invoice Generator India',
    metaTitle: 'Free GST Invoice Generator India (INR ₹) | India GST Bill',
    metaDescription:
      'Create Indian GST tax invoices in INR (₹) with all 37 state codes, GSTIN validation, HSN summary, and instant A4 PDF download.',
    kicker: 'Built Exclusively for India (INR ₹)',
    h1: 'Free GST Invoice Generator India',
    subtitle:
      'Tailored for Indian businesses across all 37 states and union territories with GSTIN format checks, state code detection, and Indian Rupee formatting.',
    defaultDocType: 'gst',
    primaryCta: 'Launch India GST Invoice Generator',
    highlights: [
      {
        title: 'All 37 Indian State & UT Codes',
        body: 'Typing a 15-character GSTIN automatically detects the state code (such as 27-Maharashtra, 29-Karnataka, or 07-Delhi) and updates Place of Supply.',
      },
      {
        title: 'Indian Numbering & UPI Ready',
        body: 'Amounts display in standard Indian grouping (₹1,25,000.00) with dedicated fields for your bank account, IFSC code, and UPI ID.',
      },
      {
        title: 'GST & Non-GST Switching',
        body: 'Need a regular retail receipt or a commercial quotation instead? Switch document types in one click inside the same editor.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Auto-Detect State from GSTIN',
        detail: 'Paste seller and buyer GSTINs to validate format and populate state codes automatically.',
      },
      {
        step: '02',
        title: 'Configure Discounts & Round-Off',
        detail: 'Apply per-item or overall discounts (% or flat ₹) and toggle automatic Indian round-off.',
      },
      {
        step: '03',
        title: 'Export Print-Ready Tax Invoice',
        detail: 'Download an A4 PDF ready to share via WhatsApp, email, or physical print.',
      },
    ],
    checklistTitle: 'Why Indian Businesses Prefer INR-Native Invoicing',
    checklist: [
      'Automatic PAN extraction from your 15-character GSTIN.',
      'Compliant Intra-State (CGST + SGST) vs Inter-State (IGST) regime detection.',
      'Supports all official Indian GST slabs: 0%, 3%, 5%, 12%, 18%, and 28%.',
      'Clean UPI ID and NEFT/IMPS bank details block for faster customer payments.',
    ],
    guideTitle: 'Why INR-Native State Code & GSTIN Validation Matters Across All 37 Indian States',
    guideParagraphs: [
      'Unlike global invoice templates built around USD or European VAT, Indian GST billing follows strict state-code rules. The first two digits of every Indian GSTIN represent the state or union territory—such as 07 for Delhi, 27 for Maharashtra, 29 for Karnataka, and 33 for Tamil Nadu—and the next ten characters embed the business PAN.',
      'Our India-first generator checks GSTIN formatting in real time, extracts your PAN automatically, formats all rupee totals using the Indian numbering system (Lakhs and Crores), and converts final payable amounts into clear Rupees and Paise in words so accountants and auditors can verify every line immediately.',
    ],
    faqs: [
      {
        question: 'Does the GST invoice generator support all Indian states?',
        answer:
          'Yes. All 37 Indian states and union territories with official two-digit GST state codes are built in.',
      },
      {
        question: 'Can I force IGST or CGST+SGST manually?',
        answer:
          'Yes. While auto-detect handles most cases, you can override the tax regime to Force Intra-State or Force Inter-State anytime.',
      },
      {
        question: 'Are foreign currencies removed to keep billing simple?',
        answer:
          'Yes. Every bill, calculation, and PDF uses Indian Rupees (₹ / Rs.) exclusively.',
      },
    ],
  },
  {
    slug: 'gst-bill-maker-online',
    path: '/gst-bill-maker-online',
    navLabel: 'GST Bill Maker Online',
    metaTitle: 'GST Bill Maker Online — Create Bills Fast | India GST Bill',
    metaDescription:
      'Fast GST bill maker online for shops, wholesalers, and freelancers. Edit live A4 preview on desktop or mobile and download PDF instantly.',
    kicker: 'Instant Browser-Based Bill Maker',
    h1: 'GST Bill Maker Online',
    subtitle:
      'Make GST bills, normal bills, and price quotations directly in your browser with a real-time A4 preview on desktop and mobile.',
    defaultDocType: 'gst',
    primaryCta: 'Open Online GST Bill Maker',
    highlights: [
      {
        title: 'Live Side-by-Side A4 Preview',
        body: 'Watch your bill update in real time as you type item quantities, rates, and taxes—no guessing how the final page will look.',
      },
      {
        title: '3 Clean Professional Templates',
        body: 'Switch between Classic, Modern, and Executive header designs and 5 business accent colors before exporting.',
      },
      {
        title: 'Works on Phone, Tablet & PC',
        body: 'Responsive edit and preview tabs let shop owners and field executives create bills from mobile phones as easily as laptops.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Choose Bill Mode',
        detail: 'Pick GST Bill, Normal Bill, or Quotation depending on your customer requirement.',
      },
      {
        step: '02',
        title: 'Fill Items & Custom Notes',
        detail: 'Add multiple line items, reorder rows, and include payment terms or delivery notes.',
      },
      {
        step: '03',
        title: 'Pick Template & Download',
        detail: 'Select Classic, Modern, or Executive style and export your PDF immediately.',
      },
    ],
    checklistTitle: 'Features Inside Our Online GST Bill Maker',
    checklist: [
      'Real-time line total, subtotal, and tax calculation as you type.',
      'Upload company logo and authorized signature image directly from your device.',
      'Duplicate or reorder line items quickly for multi-item orders.',
      'Print directly from browser or download a clean A4 PDF file.',
    ],
    guideTitle: 'Switching Smoothly Between Tax Invoices, Retail Bills & Quotations Online',
    guideParagraphs: [
      'Indian traders and service agencies rarely issue just one type of document. You might send a commercial Quotation to win a client order, issue a GST Tax Invoice upon delivery, or prepare a Normal non-GST Bill for an exempt supply or cash counter receipt.',
      'With our online GST bill maker, you can toggle between GST Bill, Normal Bill, and Quotation modes inside one workspace, save bills locally in your browser under Saved Bills, and convert an approved quotation directly into a GST Tax Invoice without retyping customer addresses or item descriptions.',
    ],
    faqs: [
      {
        question: 'Do I need to install any software to use this GST bill maker?',
        answer:
          'No installation is needed. It runs directly inside Chrome, Safari, Edge, or mobile browsers.',
      },
      {
        question: 'Can I customize the invoice heading?',
        answer:
          'Yes. Use the Heading Override field to print Tax Invoice, Proforma Invoice, Cash Memo, or Estimate as needed.',
      },
      {
        question: 'Can I make non-GST normal bills too?',
        answer:
          'Yes. Switch to Normal Bill mode to hide GSTIN/HSN columns and generate straightforward receipts.',
      },
    ],
  },
  {
    slug: 'gst-invoice-pdf-generator',
    path: '/gst-invoice-pdf-generator',
    navLabel: 'GST Invoice PDF Generator',
    metaTitle: 'GST Invoice PDF Generator — A4 Print-Ready | India GST Bill',
    metaDescription:
      'Export crisp, vector A4 GST invoice PDFs with structured item tables, HSN tax breakup, amount in words, and bank/UPI details for free.',
    kicker: 'Crisp Vector A4 PDF Export',
    h1: 'GST Invoice PDF Generator',
    subtitle:
      'Generate sharp, lightweight, print-ready A4 PDF invoices with clean tables, HSN tax summaries, and custom branding ready for WhatsApp or email.',
    defaultDocType: 'gst',
    primaryCta: 'Generate GST Invoice PDF',
    highlights: [
      {
        title: 'Sharp Vector Text & Tables',
        body: 'Unlike blurry screenshot converters, our PDF generator builds crisp vector tables and text that print cleanly on laser and inkjet printers.',
      },
      {
        title: 'Automatic Multi-Page Pagination',
        body: 'Long bills with dozens of items automatically flow onto additional A4 pages with page numbers and clean column alignment.',
      },
      {
        title: 'Print & Download Anytime',
        body: 'Download the PDF file named after your invoice number or trigger direct browser printing from the preview toolbar.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Add Branding & Party Info',
        detail: 'Upload an optional PNG/JPEG logo and enter your business and buyer details.',
      },
      {
        step: '02',
        title: 'Verify A4 Sheet Layout',
        detail: 'Inspect the live A4 preview with Compact or 100% zoom before downloading.',
      },
      {
        step: '03',
        title: 'Save PDF to Your Device',
        detail: 'Click Download PDF above or below the preview to save your invoice immediately.',
      },
    ],
    checklistTitle: 'Why Clean PDF Formatting Matters for GST Audits',
    checklist: [
      'Clear separation of taxable value, CGST/SGST or IGST, and grand total.',
      'Dedicated HSN/SAC summary table at the bottom of GST invoices.',
      'Accurate "Rs." formatting and Indian amount-in-words line for accounting clarity.',
      'No third-party brand logos or promotional watermarks stamped on your invoice.',
    ],
    guideTitle: 'Why Clean Vector A4 PDFs Outperform Screenshot or Word Invoice Templates',
    guideParagraphs: [
      'Many small businesses start with Word documents or mobile screenshot apps that produce blurry text, misaligned columns, or awkwardly split pages when printing a 15-item order. Blurred GSTIN digits or clipped HSN summaries create friction for your buyer’s accounts team.',
      'Our PDF generator builds crisp vector A4 sheets (210 × 297 mm) with structured borders, right-aligned tabular numerals, automatic multi-page headers and page numbers, embedded PNG/JPEG company logos and signatures, and zero promotional watermarks.',
    ],
    faqs: [
      {
        question: 'What paper size are the exported PDFs formatted for?',
        answer:
          'Every PDF is formatted to standard A4 portrait dimensions (210 × 297 mm), ideal for Indian office printers.',
      },
      {
        question: 'Are uploaded logos and signatures included in the PDF?',
        answer:
          'Yes. Both PNG and JPEG/WebP business logos and signature images are embedded into the exported A4 PDF.',
      },
      {
        question: 'Is there any daily limit on PDF downloads?',
        answer:
          'No. You can generate and download as many GST invoice PDFs as your business needs.',
      },
    ],
  },
  {
    slug: 'gst-invoice-maker-without-login',
    path: '/gst-invoice-maker-without-login',
    navLabel: 'GST Invoice Maker Without Login',
    metaTitle: 'GST Invoice Maker Without Login — No Signup | India GST Bill',
    metaDescription:
      'Create GST invoices, normal bills, and quotations without login, registration, or password. Fast, private, browser-based billing in India.',
    kicker: 'No Registration · No Password · Instant Access',
    h1: 'GST Invoice Maker Without Login',
    subtitle:
      'Start creating GST bills within seconds—no account creation, no email OTP, no credit card, and no server storage of your private business data.',
    defaultDocType: 'gst',
    primaryCta: 'Start Billing Without Login',
    highlights: [
      {
        title: 'Open & Bill in Seconds',
        body: 'Skip onboarding forms and account verification. Land on the editor, enter your details, and export your PDF right away.',
      },
      {
        title: 'Private Browser-Only Processing',
        body: 'Your customer names, prices, GSTINs, and uploaded images stay inside your own browser—nothing is sent to external billing servers.',
      },
      {
        title: 'Zero Subscription Lock-In',
        body: 'No trial countdowns or paywalls blocking your PDF download after 3 invoices. Free access stays open every day.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Open the Editor Directly',
        detail: 'No sign-in screen—every input starts blank and ready for your own business details.',
      },
      {
        step: '02',
        title: 'Draft Your Invoice or Quote',
        detail: 'Your in-progress draft stays safe across refreshes via local browser storage.',
      },
      {
        step: '03',
        title: 'Download & Clear Anytime',
        detail: 'Export your PDF and click New whenever you are ready for the next customer.',
      },
    ],
    checklistTitle: 'Benefits of No-Login GST Invoicing',
    checklist: [
      'Zero spam emails or marketing phone calls after downloading a bill.',
      'Ideal for quick counter billing, shared office PCs, and urgent client quotes.',
      'Full control over your sensitive pricing and buyer data.',
      'Instant access to GST Calculator and latest GST News without signing in.',
    ],
    guideTitle: 'Browser-Only Privacy: Keep Client GSTINs & Pricing Off Third-Party Clouds',
    guideParagraphs: [
      'Traditional cloud billing apps ask for your phone number, email OTP, and business PAN before letting you preview a single bill—often followed by daily sales calls or sudden paywalls after your first five invoices.',
      'Because India GST Bill performs every tax calculation and PDF export locally inside your browser, your client lists, wholesale margins, bank account numbers, and invoice drafts stay strictly on your own device unless you choose to clear your browser storage.',
    ],
    faqs: [
      {
        question: 'Do you store my invoices or customer GSTINs on a server?',
        answer:
          'No. All calculations and PDF generation happen locally inside your browser for complete privacy.',
      },
      {
        question: 'Will I hit a paywall when clicking Download PDF?',
        answer:
          'Never. PDF generation is completely free and unrestricted without needing an account.',
      },
      {
        question: 'What happens if I accidentally refresh the page while typing?',
        answer:
          'Your active draft is preserved in your browser’s local storage until you click New or clear site data.',
      },
    ],
  },
  {
    slug: 'free-invoice-generator-for-small-business',
    path: '/free-invoice-generator-for-small-business',
    navLabel: 'Free Invoice Generator for Small Business',
    metaTitle: 'Free Invoice Generator for Small Business India | India GST Bill',
    metaDescription:
      'Built for Indian MSMEs, retail shops, traders, and freelancers. Create GST invoices, non-GST bills, and quotations free with PDF export.',
    kicker: 'Built for Indian MSMEs, Shops & Freelancers',
    h1: 'Free Invoice Generator for Small Business',
    subtitle:
      'Whether you run a retail store, wholesale trade, consulting practice, or freelance agency, create polished bills and quotations at zero software cost.',
    defaultDocType: 'gst',
    primaryCta: 'Create Small Business Invoice',
    highlights: [
      {
        title: 'Supports Both GST & Composition/Small Shops',
        body: 'Registered under regular GST? Use GST Bill mode. Running a small non-GST shop? Switch to Normal Bill mode in one tap.',
      },
      {
        title: 'Win Deals with Professional Quotations',
        body: 'Send structured price estimates with Validity Date, Proposal Subject, and optional GST breakdown before converting work into a final bill.',
      },
      {
        title: 'Built-In Units & Discount Controls',
        body: 'Select common Indian business units (Nos, Pcs, Kg, Box, Hrs, Service) and apply percentage or flat ₹ discounts effortlessly.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Pick GST Bill, Normal Bill, or Quote',
        detail: 'Use one free tool for every customer interaction—estimates, counter bills, and tax invoices.',
      },
      {
        step: '02',
        title: 'Add Bank & UPI Payment Details',
        detail: 'Make it easy for clients to pay you immediately via UPI ID, IFSC, and bank transfer.',
      },
      {
        step: '03',
        title: 'Share PDF via WhatsApp or Email',
        detail: 'Export an A4 PDF and send it directly to your customer on mobile or desktop.',
      },
    ],
    checklistTitle: 'Who Uses India GST Bill Every Day?',
    checklist: [
      'Freelance designers, developers, digital marketers, and consultants.',
      'Local traders, hardware stores, electronics dealers, and wholesalers.',
      'Interior studios, repair technicians, and service contractors.',
      'Startups and MSMEs looking to cut recurring accounting software expenses.',
    ],
    guideTitle: 'Practical Invoicing Tips for Indian Freelancers, Retail Shops & Growing MSMEs',
    guideParagraphs: [
      'For Indian small businesses—especially solo consultants, shopkeepers, and early-stage agencies—recurring software subscriptions add unnecessary overhead when you only generate 10 to 50 invoices a month. Yet handing out plain handwritten slips or unformatted spreadsheets makes your business look informal to corporate clients.',
      'Include clear NEFT/IMPS bank details and your business UPI ID on every invoice, use sequential financial-year invoice numbers (such as INV/26-27/001), and send a structured Quotation before starting custom projects so scope, validity dates, and applicable GST slabs are agreed upfront.',
    ],
    faqs: [
      {
        question: 'Can small non-GST businesses use this tool?',
        answer:
          'Yes. Simply choose Normal Bill mode to generate clean non-GST bills and receipts without GSTIN or tax columns.',
      },
      {
        question: 'Can I create quotations for new clients before billing?',
        answer:
          'Yes. Select Quotation mode to include a quotation subject, validity date, and optional GST estimate.',
      },
      {
        question: 'Can I add custom terms and conditions for my shop?',
        answer:
          'Yes. Edit the Notes and Terms & Conditions boxes freely to match your business warranty and payment policies.',
      },
    ],
  },
  {
    slug: 'online-gst-billing-tool',
    path: '/online-gst-billing-tool',
    navLabel: 'Online GST Billing Tool',
    metaTitle: 'Online GST Billing Tool & Calculator India | India GST Bill',
    metaDescription:
      'All-in-one online GST billing tool for India: create GST invoices, normal bills, quotations, calculate CGST/SGST/IGST, and read GST news.',
    kicker: 'Complete Browser GST Suite',
    h1: 'Online GST Billing Tool',
    subtitle:
      'Everything you need for daily Indian GST billing in one place: tax invoice creator, non-GST bill maker, quotation generator, GST calculator, and GST updates.',
    defaultDocType: 'gst',
    primaryCta: 'Launch Online GST Billing Tool',
    highlights: [
      {
        title: 'Unified Billing + GST Calculator',
        body: 'Verify GST-inclusive or GST-exclusive pricing in the GST Calculator and push calculated rates straight into a new GST bill in one click.',
      },
      {
        title: 'Live GST News & CBIC Advisories',
        body: 'Stay informed on GST Council decisions, e-invoicing updates, and IMS portal changes right alongside your billing workspace.',
      },
      {
        title: 'Clean, Distraction-Free Interface',
        body: 'Focused keyboard-friendly inputs, tabular financial figures, and instant sample loading to test layouts anytime.',
      },
    ],
    steps: [
      {
        step: '01',
        title: 'Check Tax in GST Calculator',
        detail: 'Compute inclusive or exclusive GST for 0%–28% slabs and transfer values to a bill.',
      },
      {
        step: '02',
        title: 'Customize Invoice & Tax Regime',
        detail: 'Fine-tune HSN/SAC codes, discounts, round-off, and buyer Place of Supply.',
      },
      {
        step: '03',
        title: 'Export A4 PDF Instantly',
        detail: 'Download or print your finished GST bill with complete tax compliance tables.',
      },
    ],
    checklistTitle: 'Included Inside Our Online GST Billing Tool',
    checklist: [
      'GST Tax Invoice Generator with CGST, SGST, IGST & HSN summary.',
      'Normal Bill & Quotation PDF Maker with 3 visual styles.',
      'Exclusive & Inclusive Indian GST Calculator with Cess and Slab Comparison.',
      'Curated Indian GST News covering CBIC notifications and GSTN updates.',
    ],
    guideTitle: 'One Unified Toolkit: Calculate Tax, Check GST Updates & Issue Invoices Together',
    guideParagraphs: [
      'Before raising a GST bill, business owners frequently need to reverse-calculate taxable value from a GST-inclusive MRP or double-check whether a customer falls under intra-state CGST + SGST or inter-state IGST. Switching between multiple websites slows down daily counter billing.',
      'By combining an Indian GST Calculator (with 0%–28% slab comparisons and Cess support), a full GST Invoicing Compliance Guide, up-to-date CBIC & GSTN news briefs, and a browser-based Saved Bills library, India GST Bill gives you a complete daily billing workflow at zero cost.',
    ],
    faqs: [
      {
        question: 'Can I calculate reverse/inclusive GST before making an invoice?',
        answer:
          'Yes. Open our GST Calculator, choose Remove GST (Inclusive), and click Create GST Bill to pre-fill the taxable rate automatically.',
      },
      {
        question: 'Does the billing tool support item-wise GST rates?',
        answer:
          'Yes. Each line item can have its own GST slab (0%, 3%, 5%, 12%, 18%, or 28%) and HSN/SAC code.',
      },
      {
        question: 'Who operates India GST Bill?',
        answer:
          'India GST Bill is built and maintained by BuzyIndia (www.buzyindia.com) based in Whitefield, Bengaluru.',
      },
    ],
  },
];

export function getSeoPageBySlug(slug: string): SeoPageConfig | undefined {
  return SEO_PAGES.find((p) => p.slug === slug);
}
