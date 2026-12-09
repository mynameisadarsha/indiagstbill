import {
  BillingDocument,
  ComputedLineItem,
  CurrencyCode,
  DocumentTotals,
  HsnSummaryRow,
} from '../types/billing';

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; pdfSymbol: string; majorWord: string; minorWord: string; locale: string }
> = {
  INR: { symbol: '₹', pdfSymbol: 'Rs. ', majorWord: 'Rupees', minorWord: 'Paise', locale: 'en-IN' },
};

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function formatMoney(amount: number, currency: CurrencyCode = 'INR', forPdf = false): string {
  const meta = CURRENCY_META[currency] || CURRENCY_META.INR;
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString(meta.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const prefix = amount < 0 ? '-' : '';
  return `${prefix}${forPdf ? meta.pdfSymbol : meta.symbol}${formatted}`;
}

const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function formatDisplayDate(dateStr?: string): string {
  const raw = (dateStr || '').trim();
  if (!raw) return '—';

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (isoMatch) {
    const [, year, month, day] = isoMatch;
    const monthIndex = Number(month) - 1;
    if (monthIndex >= 0 && monthIndex < 12) {
      return `${day.padStart(2, '0')} ${MONTH_SHORT_NAMES[monthIndex]} ${year}`;
    }
  }

  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime())) {
    const day = String(parsed.getDate()).padStart(2, '0');
    const monthName = MONTH_SHORT_NAMES[parsed.getMonth()];
    const year = parsed.getFullYear();
    return `${day} ${monthName} ${year}`;
  }

  return raw;
}

export function getPdfFilename(doc: Pick<BillingDocument, 'docNumber' | 'type' | 'issueDate'>): string {
  const safeDocNo = (doc.docNumber || doc.type || 'document')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_');
  const formattedDate = formatDisplayDate(doc.issueDate);
  const fallbackNow = new Date();
  const datePart =
    formattedDate !== '—'
      ? formattedDate
      : `${String(fallbackNow.getDate()).padStart(2, '0')} ${MONTH_SHORT_NAMES[fallbackNow.getMonth()]} ${fallbackNow.getFullYear()}`;
  const safeDate = datePart.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9_-]/g, '');
  return `${safeDocNo}_${safeDate}.pdf`;
}

export function calculateDocumentTotals(doc: BillingDocument): DocumentTotals {
  const isGstActive =
    doc.type === 'gst' || (doc.type === 'quotation' && doc.includeGstOnQuotation);

  let isInterState = false;
  if (isGstActive) {
    if (doc.taxMode === 'interstate') {
      isInterState = true;
    } else if (doc.taxMode === 'intrastate') {
      isInterState = false;
    } else {
      const sellerState = (doc.seller.stateCode || '').trim();
      const buyerState = (doc.buyer.stateCode || '').trim();
      isInterState = Boolean(sellerState && buyerState && sellerState !== buyerState);
    }
  }

  let subtotalGross = 0;
  let itemDiscountTotal = 0;
  let taxableSubtotal = 0;

  // First pass: calculate line gross, discount, taxable value
  const prelimItems = doc.items.map((item) => {
    const qty = Math.max(0, Number(item.quantity) || 0);
    const rate = Math.max(0, Number(item.rate) || 0);
    const grossAmount = round2(qty * rate);
    const rawDisc = Math.max(0, Number(item.discount) || 0);
    const discountAmount =
      item.discountType === 'percent'
        ? round2((grossAmount * Math.min(100, rawDisc)) / 100)
        : round2(Math.min(grossAmount, rawDisc));
    const taxableValue = round2(Math.max(0, grossAmount - discountAmount));

    subtotalGross += grossAmount;
    itemDiscountTotal += discountAmount;
    taxableSubtotal += taxableValue;

    return { item, grossAmount, discountAmount, taxableValue };
  });

  subtotalGross = round2(subtotalGross);
  itemDiscountTotal = round2(itemDiscountTotal);
  taxableSubtotal = round2(taxableSubtotal);

  const rawOverallDiscount = Math.max(0, Number(doc.overallDiscount) || 0);
  const overallDiscountAmount =
    doc.overallDiscountType === 'percent'
      ? round2((taxableSubtotal * Math.min(100, rawOverallDiscount)) / 100)
      : round2(Math.min(taxableSubtotal, rawOverallDiscount));

  const discountRatio =
    taxableSubtotal > 0 ? (taxableSubtotal - overallDiscountAmount) / taxableSubtotal : 1;

  let cgstTotal = 0;
  let sgstTotal = 0;
  let igstTotal = 0;

  const hsnMap = new Map<string, HsnSummaryRow>();

  const computedItems: ComputedLineItem[] = prelimItems.map(
    ({ item, grossAmount, discountAmount, taxableValue }) => {
      const effectiveTaxable = round2(taxableValue * discountRatio);
      const gstRate = isGstActive ? Math.max(0, Number(item.gstRate) || 0) : 0;

      const cgstRate = isGstActive && !isInterState ? gstRate / 2 : 0;
      const sgstRate = isGstActive && !isInterState ? gstRate / 2 : 0;
      const igstRate = isGstActive && isInterState ? gstRate : 0;

      const cgstAmount = round2((effectiveTaxable * cgstRate) / 100);
      const sgstAmount = round2((effectiveTaxable * sgstRate) / 100);
      const igstAmount = round2((effectiveTaxable * igstRate) / 100);
      const totalTax = round2(cgstAmount + sgstAmount + igstAmount);
      const lineTotal = round2(taxableValue + totalTax);

      cgstTotal += cgstAmount;
      sgstTotal += sgstAmount;
      igstTotal += igstAmount;

      if (isGstActive) {
        const hsnKey = `${(item.hsnSac || 'NA').trim() || 'NA'}__${gstRate}`;
        const existing = hsnMap.get(hsnKey);
        if (existing) {
          existing.taxableValue = round2(existing.taxableValue + effectiveTaxable);
          existing.cgstAmount = round2(existing.cgstAmount + cgstAmount);
          existing.sgstAmount = round2(existing.sgstAmount + sgstAmount);
          existing.igstAmount = round2(existing.igstAmount + igstAmount);
          existing.totalTax = round2(existing.totalTax + totalTax);
        } else {
          hsnMap.set(hsnKey, {
            hsnSac: (item.hsnSac || '—').trim() || '—',
            taxableValue: effectiveTaxable,
            gstRate,
            cgstAmount,
            sgstAmount,
            igstAmount,
            totalTax,
          });
        }
      }

      return {
        ...item,
        grossAmount,
        discountAmount,
        taxableValue,
        cgstRate,
        sgstRate,
        igstRate,
        cgstAmount,
        sgstAmount,
        igstAmount,
        totalTax,
        lineTotal,
      };
    }
  );

  cgstTotal = round2(cgstTotal);
  sgstTotal = round2(sgstTotal);
  igstTotal = round2(igstTotal);
  const taxTotal = round2(cgstTotal + sgstTotal + igstTotal);
  const taxableAfterOverallDiscount = round2(Math.max(0, taxableSubtotal - overallDiscountAmount));
  const extraChargeAmount = 0;
  const rawTotal = round2(taxableAfterOverallDiscount + taxTotal);
  const roundedTotal = doc.roundOff ? Math.round(rawTotal) : rawTotal;
  const roundOffAmount = round2(roundedTotal - rawTotal);
  const grandTotal = round2(roundedTotal);

  const amountPaid = 0;
  const balanceDue = round2(grandTotal);

  return {
    items: computedItems,
    isInterState,
    isGstActive,
    subtotalGross,
    itemDiscountTotal,
    taxableSubtotal,
    overallDiscountAmount,
    taxableAfterOverallDiscount,
    cgstTotal,
    sgstTotal,
    igstTotal,
    taxTotal,
    extraChargeAmount,
    rawTotal,
    roundOffAmount,
    grandTotal,
    amountPaid,
    balanceDue,
    hsnSummary: Array.from(hsnMap.values()),
  };
}

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigits(n: number): string {
  if (n < 20) return ONES[n];
  const ten = Math.floor(n / 10);
  const one = n % 10;
  return `${TENS[ten]}${one ? ` ${ONES[one]}` : ''}`.trim();
}

function threeDigits(n: number): string {
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  if (!hundred) return twoDigits(rest);
  if (!rest) return `${ONES[hundred]} Hundred`;
  return `${ONES[hundred]} Hundred ${twoDigits(rest)}`;
}

function integerToIndianWords(num: number): string {
  if (num === 0) return 'Zero';
  let n = Math.floor(Math.abs(num));
  const parts: string[] = [];

  const crore = Math.floor(n / 10000000);
  n %= 10000000;
  const lakh = Math.floor(n / 100000);
  n %= 100000;
  const thousand = Math.floor(n / 1000);
  n %= 1000;

  if (crore > 0) parts.push(`${integerToIndianWords(crore)} Crore`);
  if (lakh > 0) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand > 0) parts.push(`${twoDigits(thousand)} Thousand`);
  if (n > 0) parts.push(threeDigits(n));

  return parts.join(' ').trim();
}

export function amountToWords(amount: number, currency: CurrencyCode = 'INR'): string {
  const meta = CURRENCY_META[currency] || CURRENCY_META.INR;
  const rounded = round2(Math.abs(amount));
  const whole = Math.floor(rounded);
  const fraction = Math.round((rounded - whole) * 100);

  const wholeWords = integerToIndianWords(whole);

  if (fraction === 0) {
    return `${meta.majorWord} ${wholeWords} Only`;
  }

  const fracWords = twoDigits(fraction);
  return `${meta.majorWord} ${wholeWords} and ${fracWords} ${meta.minorWord} Only`;
}
