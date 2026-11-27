import { BillingDocument, BusinessProfile, ClientDetails, DocumentType } from '../types/billing';

export interface IndianState {
  code: string;
  name: string;
}

export const INDIAN_STATES: IndianState[] = [
  { code: '01', name: 'Jammu & Kashmir' },
  { code: '02', name: 'Himachal Pradesh' },
  { code: '03', name: 'Punjab' },
  { code: '04', name: 'Chandigarh' },
  { code: '05', name: 'Uttarakhand' },
  { code: '06', name: 'Haryana' },
  { code: '07', name: 'Delhi' },
  { code: '08', name: 'Rajasthan' },
  { code: '09', name: 'Uttar Pradesh' },
  { code: '10', name: 'Bihar' },
  { code: '11', name: 'Sikkim' },
  { code: '12', name: 'Arunachal Pradesh' },
  { code: '13', name: 'Nagaland' },
  { code: '14', name: 'Manipur' },
  { code: '15', name: 'Mizoram' },
  { code: '16', name: 'Tripura' },
  { code: '17', name: 'Meghalaya' },
  { code: '18', name: 'Assam' },
  { code: '19', name: 'West Bengal' },
  { code: '20', name: 'Jharkhand' },
  { code: '21', name: 'Odisha' },
  { code: '22', name: 'Chhattisgarh' },
  { code: '23', name: 'Madhya Pradesh' },
  { code: '24', name: 'Gujarat' },
  { code: '26', name: 'Dadra & Nagar Haveli and Daman & Diu' },
  { code: '27', name: 'Maharashtra' },
  { code: '29', name: 'Karnataka' },
  { code: '30', name: 'Goa' },
  { code: '31', name: 'Lakshadweep' },
  { code: '32', name: 'Kerala' },
  { code: '33', name: 'Tamil Nadu' },
  { code: '34', name: 'Puducherry' },
  { code: '35', name: 'Andaman & Nicobar Islands' },
  { code: '36', name: 'Telangana' },
  { code: '37', name: 'Andhra Pradesh' },
  { code: '38', name: 'Ladakh' },
  { code: '97', name: 'Other Territory' },
];

export const GST_RATES = [0, 3, 5, 12, 18, 28];

export const COMMON_UNITS = ['Nos', 'Pcs', 'Hrs', 'Days', 'Kg', 'Gm', 'Ltr', 'Mtr', 'Box', 'Set', 'Sq.ft', 'Service'];

export const ACCENT_COLORS = [
  { label: 'Obsidian Slate', hex: '#0F172A' },
  { label: 'Cobalt Ink', hex: '#1E40AF' },
  { label: 'Forest Pine', hex: '#0F766E' },
  { label: 'Graphite Blue', hex: '#334155' },
  { label: 'Burgundy', hex: '#881337' },
];

export function extractStateCodeFromGstin(gstin: string): string | null {
  const cleaned = gstin.trim().toUpperCase();
  if (cleaned.length >= 2 && /^\d{2}/.test(cleaned)) {
    const code = cleaned.slice(0, 2);
    if (INDIAN_STATES.some((s) => s.code === code)) {
      return code;
    }
  }
  return null;
}

export function isValidGstin(gstin: string): boolean {
  const cleaned = gstin.trim().toUpperCase();
  if (!cleaned) return true;
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(cleaned);
}

export function getStateName(code: string): string {
  const found = INDIAN_STATES.find((s) => s.code === code);
  return found ? `${found.code} - ${found.name}` : code || 'Not Specified';
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export const EMPTY_BUSINESS: BusinessProfile = {
  name: '',
  gstin: '',
  pan: '',
  stateCode: '27',
  address: '',
  phone: '',
  email: '',
  website: '',
  logoDataUrl: '',
  signatureDataUrl: '',
  signatoryName: '',
  bankName: '',
  accountNumber: '',
  ifscCode: '',
  upiId: '',
};

export const EMPTY_CLIENT: ClientDetails = {
  id: '',
  name: '',
  company: '',
  gstin: '',
  stateCode: '27',
  address: '',
  phone: '',
  email: '',
};

export function createBlankDocument(type: DocumentType, seller?: BusinessProfile): BillingDocument {
  const id = `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const prefix = type === 'gst' ? 'INV' : type === 'normal' ? 'BILL' : 'QTN';
  const rand = Math.floor(100 + Math.random() * 900);
  const year = new Date().getFullYear();

  return {
    id,
    type,
    titleOverride: '',
    docNumber: `${prefix}-${year}-${rand}`,
    issueDate: todayIso(),
    dueDate: addDaysIso(type === 'quotation' ? 15 : 7),
    referenceNo: '',
    subject: type === 'quotation' ? 'Project Proposal & Cost Estimate' : '',
    currency: 'INR',
    templateStyle: 'classic',
    accentColor: '#0F172A',
    includeGstOnQuotation: type === 'quotation',
    taxMode: 'auto',
    reverseCharge: false,
    seller: seller ? { ...seller } : { ...EMPTY_BUSINESS },
    buyer: { ...EMPTY_CLIENT, stateCode: seller?.stateCode || '27' },
    items: [
      {
        id: `item_${Date.now()}`,
        name: '',
        description: '',
        hsnSac: type === 'gst' ? '9983' : '',
        quantity: 1,
        unit: 'Nos',
        rate: 0,
        discount: 0,
        discountType: 'percent',
        gstRate: type === 'normal' ? 0 : 18,
      },
    ],
    extraChargeLabel: 'Shipping / Handling',
    extraChargeAmount: 0,
    overallDiscount: 0,
    overallDiscountType: 'flat',
    roundOff: true,
    amountPaid: 0,
    paymentMethod: 'UPI / Bank Transfer',
    notes:
      type === 'quotation'
        ? 'Thank you for considering our proposal. Please reach out for any clarifications.'
        : 'Thank you for your business.',
    terms:
      type === 'quotation'
        ? '1. Quotation is valid until the date specified above.\n2. 50% advance upon confirmation; balance on delivery.\n3. Taxes as applicable at the time of invoicing.'
        : '1. Goods once sold will not be taken back.\n2. Payment is due within the specified due date.\n3. Subject to local jurisdiction.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function createSampleDocument(type: DocumentType): BillingDocument {
  const id = `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const year = new Date().getFullYear();

  const sampleSeller: BusinessProfile = {
    name: 'Vanguard Tech Solutions Pvt. Ltd.',
    gstin: '27AABCV4829K1Z5',
    pan: 'AABCV4829K',
    stateCode: '27',
    address: '402, Meridian Business Park, Andheri East, Mumbai, Maharashtra 400069',
    phone: '+91 98204 51230',
    email: 'accounts@vanguardtech.in',
    website: 'www.vanguardtech.in',
    logoDataUrl: '',
    signatureDataUrl: '',
    signatoryName: 'Rohan Deshmukh',
    bankName: 'HDFC Bank, Andheri East',
    accountNumber: '50200048192044',
    ifscCode: 'HDFC0000142',
    upiId: 'vanguardtech@hdfcbank',
  };

  if (type === 'gst') {
    return {
      id,
      type: 'gst',
      titleOverride: '',
      docNumber: `INV-${year}-042`,
      issueDate: todayIso(),
      dueDate: addDaysIso(14),
      referenceNo: 'PO-2026-881',
      subject: '',
      currency: 'INR',
      templateStyle: 'classic',
      accentColor: '#0F172A',
      includeGstOnQuotation: true,
      taxMode: 'auto',
      reverseCharge: false,
      seller: sampleSeller,
      buyer: {
        id: 'sample_client_1',
        name: 'Ananya Sharma',
        company: 'Crestline Retail Enterprises',
        gstin: '27AADCC9102M1Z2',
        stateCode: '27',
        address: '14, MG Road, Camp, Pune, Maharashtra 411001',
        phone: '+91 98192 77341',
        email: 'finance@crestlineretail.in',
      },
      items: [
        {
          id: 's_item_1',
          name: 'POS Billing Terminal Hardware',
          description: 'Dual-screen touchscreen terminal with thermal printer',
          hsnSac: '8471',
          quantity: 2,
          unit: 'Nos',
          rate: 24500,
          discount: 5,
          discountType: 'percent',
          gstRate: 18,
        },
        {
          id: 's_item_2',
          name: 'Cloud Inventory Annual License',
          description: 'Multi-store GST sync & stock management subscription',
          hsnSac: '998314',
          quantity: 1,
          unit: 'Set',
          rate: 12000,
          discount: 0,
          discountType: 'percent',
          gstRate: 18,
        },
        {
          id: 's_item_3',
          name: 'Barcode Thermal Paper Rolls',
          description: '80mm x 50m high-grade thermal rolls (Pack of 50)',
          hsnSac: '4811',
          quantity: 4,
          unit: 'Box',
          rate: 1250,
          discount: 0,
          discountType: 'percent',
          gstRate: 12,
        },
      ],
      extraChargeLabel: 'Packaging & Insured Courier',
      extraChargeAmount: 450,
      overallDiscount: 0,
      overallDiscountType: 'flat',
      roundOff: true,
      amountPaid: 0,
      paymentMethod: 'NEFT / RTGS',
      notes: 'All hardware carries a 1-year standard manufacturer warranty.',
      terms:
        '1. Payment due within 14 days from invoice date.\n2. Interest @18% p.a. will be charged on overdue bills.\n3. Subject to Mumbai Jurisdiction.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  if (type === 'normal') {
    return {
      id,
      type: 'normal',
      titleOverride: '',
      docNumber: `BILL-${year}-119`,
      issueDate: todayIso(),
      dueDate: todayIso(),
      referenceNo: 'WALK-IN-402',
      subject: '',
      currency: 'INR',
      templateStyle: 'modern',
      accentColor: '#0F766E',
      includeGstOnQuotation: false,
      taxMode: 'auto',
      reverseCharge: false,
      seller: {
        ...sampleSeller,
        name: 'Studio Craft Interiors & Decor',
        gstin: '',
        address: 'Shop 8, Linking Road, Bandra West, Mumbai 400050',
        email: 'hello@studiocraft.in',
        signatoryName: 'Meera Kapoor',
      },
      buyer: {
        id: 'sample_client_2',
        name: 'Vikram Malhotra',
        company: '',
        gstin: '',
        stateCode: '27',
        address: 'Flat 704, Sea Breeze Towers, Worli, Mumbai 400018',
        phone: '+91 98211 66409',
        email: 'vikram.m@example.com',
      },
      items: [
        {
          id: 'n_item_1',
          name: 'Handcrafted Teakwood Console Table',
          description: 'Matte walnut finish, 48 x 16 inches',
          hsnSac: '',
          quantity: 1,
          unit: 'Nos',
          rate: 18500,
          discount: 1000,
          discountType: 'flat',
          gstRate: 0,
        },
        {
          id: 'n_item_2',
          name: 'Brass Pendant Wall Sconces',
          description: 'Warm LED filament included',
          hsnSac: '',
          quantity: 2,
          unit: 'Pcs',
          rate: 3200,
          discount: 0,
          discountType: 'percent',
          gstRate: 0,
        },
        {
          id: 'n_item_3',
          name: 'On-Site Assembly & Wall Mounting',
          description: 'Technician visit and hardware fasteners',
          hsnSac: '',
          quantity: 1,
          unit: 'Service',
          rate: 1200,
          discount: 0,
          discountType: 'percent',
          gstRate: 0,
        },
      ],
      extraChargeLabel: 'Local Tempo Delivery',
      extraChargeAmount: 600,
      overallDiscount: 0,
      overallDiscountType: 'flat',
      roundOff: true,
      amountPaid: 15000,
      paymentMethod: 'UPI',
      notes: 'Balance payable upon delivery inspection.',
      terms: '1. Custom-made furniture is non-refundable.\n2. Delivery slot confirmed 24 hours prior.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  return {
    id,
    type: 'quotation',
    titleOverride: '',
    docNumber: `QTN-${year}-027`,
    issueDate: todayIso(),
    dueDate: addDaysIso(21),
    referenceNo: 'RFP-2026-Q3',
    subject: 'Office Network Infrastructure & CCTV Upgrade Proposal',
    currency: 'INR',
    templateStyle: 'executive',
    accentColor: '#1E40AF',
    includeGstOnQuotation: true,
    taxMode: 'interstate',
    reverseCharge: false,
    seller: sampleSeller,
    buyer: {
      id: 'sample_client_3',
      name: 'Siddharth Nair',
      company: 'Horizon Logistics Hub LLP',
      gstin: '29AABCH7721Q1Z9',
      stateCode: '29',
      address: 'Plot 22, Whitefield Industrial Area, Bengaluru, Karnataka 560066',
      phone: '+91 99001 43218',
      email: 'procurement@horizonlogistics.in',
    },
    items: [
      {
        id: 'q_item_1',
        name: '4K IP Dome Security Cameras',
        description: 'PoE night-vision weatherproof cameras (30m IR range)',
        hsnSac: '8525',
        quantity: 12,
        unit: 'Nos',
        rate: 5800,
        discount: 5,
        discountType: 'percent',
        gstRate: 18,
      },
      {
        id: 'q_item_2',
        name: '16-Channel 4K NVR with 8TB Surveillance HDD',
        description: 'Rack-mountable recorder with mobile app access',
        hsnSac: '8521',
        quantity: 1,
        unit: 'Set',
        rate: 28500,
        discount: 0,
        discountType: 'percent',
        gstRate: 18,
      },
      {
        id: 'q_item_3',
        name: 'CAT6 Shielded Cabling & Commissioning',
        description: 'Supply, conduit laying, termination & testing',
        hsnSac: '9954',
        quantity: 1,
        unit: 'Service',
        rate: 16000,
        discount: 0,
        discountType: 'percent',
        gstRate: 18,
      },
    ],
    extraChargeLabel: 'Travel & Site Logistics',
    extraChargeAmount: 2500,
    overallDiscount: 0,
    overallDiscountType: 'flat',
    roundOff: true,
    amountPaid: 0,
    paymentMethod: 'Bank Transfer',
    notes: 'Estimated completion timeline: 5 working days from purchase order confirmation.',
    terms:
      '1. Quotation valid for 21 days from issue date.\n2. 50% advance with PO, 40% on material delivery, 10% after commissioning.\n3. 2-year onsite support included.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}
