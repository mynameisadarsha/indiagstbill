export type DocumentType = 'gst' | 'normal' | 'quotation';

export type TemplateStyle = 'classic' | 'modern' | 'executive';

export type CurrencyCode = 'INR';

export type TaxMode = 'auto' | 'intrastate' | 'interstate';

export type DiscountType = 'percent' | 'flat';

export interface LineItem {
  id: string;
  name: string;
  description: string;
  hsnSac: string;
  quantity: number;
  unit: string;
  rate: number;
  discount: number;
  discountType: DiscountType;
  gstRate: number;
}

export interface BusinessProfile {
  name: string;
  gstin: string;
  pan: string;
  stateCode: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  logoDataUrl: string;
  signatureDataUrl: string;
  sealDataUrl: string;
  signatoryName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  upiId: string;
}

export interface ClientDetails {
  id: string;
  name: string;
  company: string;
  gstin: string;
  stateCode: string;
  address: string;
  phone: string;
  email: string;
}

export interface BillingDocument {
  id: string;
  type: DocumentType;
  titleOverride: string;
  docNumber: string;
  issueDate: string;
  dueDate: string;
  referenceNo: string;
  subject: string;
  currency: CurrencyCode;
  templateStyle: TemplateStyle;
  accentColor: string;
  includeGstOnQuotation: boolean;
  taxMode: TaxMode;
  reverseCharge: boolean;
  seller: BusinessProfile;
  buyer: ClientDetails;
  items: LineItem[];
  extraChargeLabel: string;
  extraChargeAmount: number;
  overallDiscount: number;
  overallDiscountType: DiscountType;
  roundOff: boolean;
  amountPaid: number;
  paymentMethod: string;
  notes: string;
  terms: string;
  showAuthorizedSignature: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ComputedLineItem extends LineItem {
  grossAmount: number;
  discountAmount: number;
  taxableValue: number;
  cgstRate: number;
  sgstRate: number;
  igstRate: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalTax: number;
  lineTotal: number;
}

export interface HsnSummaryRow {
  hsnSac: string;
  taxableValue: number;
  gstRate: number;
  cgstAmount: number;
  sgstAmount: number;
  igstAmount: number;
  totalTax: number;
}

export interface DocumentTotals {
  items: ComputedLineItem[];
  isInterState: boolean;
  isGstActive: boolean;
  subtotalGross: number;
  itemDiscountTotal: number;
  taxableSubtotal: number;
  overallDiscountAmount: number;
  taxableAfterOverallDiscount: number;
  cgstTotal: number;
  sgstTotal: number;
  igstTotal: number;
  taxTotal: number;
  extraChargeAmount: number;
  rawTotal: number;
  roundOffAmount: number;
  grandTotal: number;
  amountPaid: number;
  balanceDue: number;
  hsnSummary: HsnSummaryRow[];
}
