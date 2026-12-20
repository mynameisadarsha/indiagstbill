import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { BillingDocument } from '../types/billing';
import {
  amountToWords,
  calculateDocumentTotals,
  formatDisplayDate,
  formatMoney,
  getPdfFilename,
} from './calculations';
import { getStateName } from '../data/indianStates';

type Rgb = [number, number, number];

function hexToRgb(hex: string): Rgb {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [15, 23, 42];
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return [15, 23, 42];
  return [r, g, b];
}

function tintRgb(rgb: Rgb, factor = 0.92): Rgb {
  return [
    Math.round(rgb[0] + (255 - rgb[0]) * factor),
    Math.round(rgb[1] + (255 - rgb[1]) * factor),
    Math.round(rgb[2] + (255 - rgb[2]) * factor),
  ];
}

function getDocumentHeading(doc: BillingDocument): string {
  if (doc.titleOverride.trim()) return doc.titleOverride.trim().toUpperCase();
  if (doc.type === 'gst') return 'TAX INVOICE';
  if (doc.type === 'quotation') return 'QUOTATION';
  return 'BILL / RECEIPT';
}

function detectImageFormat(dataUrl: string): 'PNG' | 'JPEG' | 'WEBP' {
  if (dataUrl.startsWith('data:image/png')) return 'PNG';
  if (dataUrl.startsWith('data:image/webp')) return 'WEBP';
  return 'JPEG';
}

function addContainedImage(
  pdf: jsPDF,
  dataUrl: string,
  boxRightX: number,
  boxBottomY: number,
  maxW: number,
  maxH: number
): number {
  let drawW = maxW;
  let drawH = maxH;
  try {
    const props = pdf.getImageProperties(dataUrl);
    if (props.width > 0 && props.height > 0) {
      const ratio = Math.min(maxW / props.width, maxH / props.height);
      drawW = props.width * ratio;
      drawH = props.height * ratio;
    }
  } catch {
    // Fallback to max bounding box
  }
  const x = boxRightX - drawW;
  const y = boxBottomY - drawH;
  pdf.addImage(dataUrl, detectImageFormat(dataUrl), x, y, drawW, drawH, undefined, 'FAST');
  return drawW;
}

export function generateDocumentPdf(billingDoc: BillingDocument): string {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const totals = calculateDocumentTotals(billingDoc);
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const accentRgb = hexToRgb(billingDoc.accentColor || '#0F172A');
  const softAccentRgb = tintRgb(accentRgb, 0.93);
  const heading = getDocumentHeading(billingDoc);

  let y = margin;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 16) {
      pdf.addPage();
      y = margin;
    }
  };

  // --- HEADER AREA BASED ON TEMPLATE STYLE ---
  if (billingDoc.templateStyle === 'executive') {
    pdf.setFillColor(...accentRgb);
    pdf.rect(0, 0, pageWidth, 34, 'F');

    let leftTextX = margin;
    if (billingDoc.seller.logoDataUrl) {
      try {
        pdf.addImage(
          billingDoc.seller.logoDataUrl,
          detectImageFormat(billingDoc.seller.logoDataUrl),
          margin,
          6,
          20,
          20,
          undefined,
          'FAST'
        );
        leftTextX = margin + 24;
      } catch {
        // Ignore invalid image
      }
    }

    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(15);
    pdf.text(billingDoc.seller.name || 'Your Business Name', leftTextX, 14);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    const subParts: string[] = [];
    if (billingDoc.seller.gstin && totals.isGstActive) subParts.push(`GSTIN: ${billingDoc.seller.gstin}`);
    if (billingDoc.seller.phone) subParts.push(billingDoc.seller.phone);
    if (billingDoc.seller.email) subParts.push(billingDoc.seller.email);
    if (subParts.length > 0) {
      pdf.text(subParts.join('  |  '), leftTextX, 20.5);
    }

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(17);
    pdf.text(heading, pageWidth - margin, 15, { align: 'right' });
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9.5);
    pdf.text(`# ${billingDoc.docNumber || 'DRAFT'}`, pageWidth - margin, 22, { align: 'right' });

    y = 41;
  } else {
    // Classic or Modern header
    if (billingDoc.templateStyle === 'modern') {
      pdf.setFillColor(...accentRgb);
      pdf.rect(0, 0, pageWidth, 3, 'F');
      y = 13;
    }

    let leftTextX = margin;
    let logoBottomY = y;
    if (billingDoc.seller.logoDataUrl) {
      try {
        pdf.addImage(
          billingDoc.seller.logoDataUrl,
          detectImageFormat(billingDoc.seller.logoDataUrl),
          margin,
          y,
          18,
          18,
          undefined,
          'FAST'
        );
        leftTextX = margin + 22;
        logoBottomY = y + 19;
      } catch {
        // Ignore invalid image
      }
    }

    // Right side Title + Number
    pdf.setTextColor(...accentRgb);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(19);
    pdf.text(heading, pageWidth - margin, y + 6, { align: 'right' });

    pdf.setTextColor(71, 85, 105);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.5);
    pdf.text(`No: ${billingDoc.docNumber || 'DRAFT'}`, pageWidth - margin, y + 12, { align: 'right' });

    // Left side Seller Header
    pdf.setTextColor(15, 23, 42);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(13.5);
    const sellerTitleLines = pdf.splitTextToSize(
      billingDoc.seller.name || 'Your Business Name',
      contentWidth * 0.56
    );
    pdf.text(sellerTitleLines, leftTextX, y + 5);

    let sellerY = y + 5 + sellerTitleLines.length * 5;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.setTextColor(71, 85, 105);

    if (billingDoc.seller.address) {
      const addrLines = pdf.splitTextToSize(billingDoc.seller.address, contentWidth * 0.56);
      pdf.text(addrLines, leftTextX, sellerY);
      sellerY += addrLines.length * 4;
    }

    const contactLine = [
      billingDoc.seller.phone ? `Ph: ${billingDoc.seller.phone}` : '',
      billingDoc.seller.email ? billingDoc.seller.email : '',
    ]
      .filter(Boolean)
      .join('  |  ');
    if (contactLine) {
      pdf.text(contactLine, leftTextX, sellerY);
      sellerY += 4.2;
    }

    const cleanedGstin = billingDoc.seller.gstin.trim().toUpperCase();
    const derivedPan =
      billingDoc.type === 'gst' && cleanedGstin.length >= 12
        ? cleanedGstin.slice(2, 12)
        : '';
    const taxIds = [
      totals.isGstActive && cleanedGstin ? `GSTIN: ${cleanedGstin}` : '',
      derivedPan ? `PAN: ${derivedPan}` : '',
    ]
      .filter(Boolean)
      .join('  |  ');
    if (taxIds) {
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(30, 41, 59);
      pdf.text(taxIds, leftTextX, sellerY);
      sellerY += 4.5;
    }

    y = Math.max(sellerY, logoBottomY, y + 18) + 2;
    pdf.setDrawColor(226, 232, 240);
    pdf.setLineWidth(0.35);
    pdf.line(margin, y, pageWidth - margin, y);
    y += 6;
  }

  // --- PARTY & METADATA GRID ---
  const leftColWidth = contentWidth * 0.54;
  const rightColX = margin + leftColWidth + 8;
  const rightColWidth = contentWidth - leftColWidth - 8;

  const startInfoY = y;
  let leftY = startInfoY;

  if (billingDoc.templateStyle === 'executive' && billingDoc.seller.address) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(100, 116, 139);
    pdf.text('FROM', margin, leftY);
    leftY += 4;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.setTextColor(51, 65, 85);
    const sAddr = pdf.splitTextToSize(billingDoc.seller.address, leftColWidth);
    pdf.text(sAddr, margin, leftY);
    leftY += sAddr.length * 4 + 3;
  }

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  pdf.text(billingDoc.type === 'quotation' ? 'QUOTATION FOR' : 'BILL TO', margin, leftY);
  leftY += 4.5;

  const buyerPrimary = billingDoc.buyer.company || billingDoc.buyer.name || 'Customer Name';
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10.5);
  pdf.setTextColor(15, 23, 42);
  pdf.text(buyerPrimary, margin, leftY);
  leftY += 4.5;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.5);
  pdf.setTextColor(51, 65, 85);

  if (billingDoc.buyer.company && billingDoc.buyer.name) {
    pdf.text(`Attn: ${billingDoc.buyer.name}`, margin, leftY);
    leftY += 4;
  }
  if (billingDoc.buyer.address) {
    const bAddr = pdf.splitTextToSize(billingDoc.buyer.address, leftColWidth);
    pdf.text(bAddr, margin, leftY);
    leftY += bAddr.length * 4;
  }
  const buyerContact = [
    billingDoc.buyer.phone ? `Ph: ${billingDoc.buyer.phone}` : '',
    billingDoc.buyer.email ? billingDoc.buyer.email : '',
  ]
    .filter(Boolean)
    .join('  |  ');
  if (buyerContact) {
    pdf.text(buyerContact, margin, leftY);
    leftY += 4;
  }
  if (totals.isGstActive && billingDoc.buyer.gstin) {
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Buyer GSTIN: ${billingDoc.buyer.gstin}`, margin, leftY);
    leftY += 4;
  }
  if (totals.isGstActive && billingDoc.buyer.stateCode) {
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Place of Supply: ${getStateName(billingDoc.buyer.stateCode)}`, margin, leftY);
    leftY += 4;
  }

  // Right Column: Metadata Table
  let rightY = startInfoY;
  const metaRows: Array<[string, string]> = [
    [billingDoc.type === 'quotation' ? 'Quote No.' : billingDoc.type === 'gst' ? 'Invoice No.' : 'Bill No.', billingDoc.docNumber || '—'],
    ['Issue Date', formatDisplayDate(billingDoc.issueDate)],
    [billingDoc.type === 'quotation' ? 'Valid Until' : 'Due Date', formatDisplayDate(billingDoc.dueDate)],
  ];
  if (billingDoc.referenceNo) {
    metaRows.push(['Reference / PO', billingDoc.referenceNo]);
  }
  if (billingDoc.type === 'gst') {
    metaRows.push(['Tax Type', totals.isInterState ? 'IGST (Inter-State)' : 'CGST + SGST (Intra-State)']);
  }

  metaRows.forEach(([label, val]) => {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.setTextColor(100, 116, 139);
    pdf.text(label, rightColX, rightY);

    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(15, 23, 42);
    pdf.text(val, rightColX + rightColWidth, rightY, { align: 'right' });
    rightY += 4.8;
  });

  y = Math.max(leftY, rightY) + 4;

  // Subject line (especially for Quotations)
  if (billingDoc.subject.trim()) {
    pdf.setFillColor(...softAccentRgb);
    pdf.roundedRect(margin, y, contentWidth, 8, 1.5, 1.5, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.5);
    pdf.setTextColor(...accentRgb);
    pdf.text(`Subject: ${billingDoc.subject.trim()}`, margin + 3, y + 5.2);
    y += 11;
  }

  // --- LINE ITEMS TABLE ---
  const showHsn = totals.isGstActive;
  const showGstCols = totals.isGstActive;
  const hasDiscount = billingDoc.items.some((i) => Number(i.discount) > 0);

  const headRow: string[] = ['#', 'Item & Description'];
  if (showHsn) headRow.push('HSN/SAC');
  headRow.push('Qty', 'Rate');
  if (hasDiscount) headRow.push('Disc.');
  if (showGstCols) headRow.push('Taxable', 'GST');
  headRow.push('Amount');

  const bodyRows = totals.items.map((item, idx) => {
    const descText = item.description ? `${item.name || 'Item'}\n${item.description}` : item.name || 'Item';
    const row: string[] = [String(idx + 1), descText];
    if (showHsn) row.push(item.hsnSac || '—');
    row.push(`${item.quantity} ${item.unit || ''}`.trim(), formatMoney(item.rate, billingDoc.currency, true));
    if (hasDiscount) {
      row.push(
        item.discountAmount > 0
          ? item.discountType === 'percent'
            ? `${item.discount}%`
            : formatMoney(item.discountAmount, billingDoc.currency, true)
          : '—'
      );
    }
    if (showGstCols) {
      row.push(formatMoney(item.taxableValue, billingDoc.currency, true));
      row.push(`${item.gstRate}%\n${formatMoney(item.totalTax, billingDoc.currency, true)}`);
    }
    row.push(formatMoney(item.lineTotal, billingDoc.currency, true));
    return row;
  });

  const colStyles: Record<number, { halign?: 'left' | 'right' | 'center'; cellWidth?: number }> = {
    0: { halign: 'center', cellWidth: 9 },
    1: { halign: 'left' },
  };

  let colIdx = 2;
  if (showHsn) {
    colStyles[colIdx++] = { halign: 'center', cellWidth: 18 };
  }
  colStyles[colIdx++] = { halign: 'right', cellWidth: 18 }; // Qty
  colStyles[colIdx++] = { halign: 'right', cellWidth: 23 }; // Rate
  if (hasDiscount) {
    colStyles[colIdx++] = { halign: 'right', cellWidth: 17 };
  }
  if (showGstCols) {
    colStyles[colIdx++] = { halign: 'right', cellWidth: 24 };
    colStyles[colIdx++] = { halign: 'right', cellWidth: 22 };
  }
  colStyles[colIdx] = { halign: 'right', cellWidth: 26 };

  autoTable(pdf, {
    startY: y,
    margin: { left: margin, right: margin },
    head: [headRow],
    body: bodyRows,
    theme: billingDoc.templateStyle === 'classic' ? 'grid' : 'striped',
    styles: {
      font: 'helvetica',
      fontSize: 8.2,
      cellPadding: { top: 2.5, right: 2.2, bottom: 2.5, left: 2.2 },
      textColor: [30, 41, 59],
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
      valign: 'top',
    },
    headStyles: {
      fillColor: accentRgb,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      halign: 'left',
    },
    columnStyles: colStyles,
    didParseCell: (data) => {
      if (data.section === 'head') {
        const align = colStyles[data.column.index]?.halign;
        if (align) data.cell.styles.halign = align;
      }
    },
  });

  y = ((pdf as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 30) + 6;

  // --- SUMMARY & AMOUNT IN WORDS ---
  ensureSpace(46);
  const summaryLeftW = contentWidth * 0.52;
  const summaryRightX = margin + summaryLeftW + 8;
  const summaryRightW = contentWidth - summaryLeftW - 8;

  const summaryStartY = y;

  // Left: Amount in Words & Bank Details
  let leftSummaryY = summaryStartY;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(100, 116, 139);
  pdf.text('AMOUNT IN WORDS', margin, leftSummaryY);
  leftSummaryY += 4;

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  pdf.setTextColor(15, 23, 42);
  const wordsLines = pdf.splitTextToSize(
    amountToWords(totals.grandTotal, billingDoc.currency),
    summaryLeftW
  );
  pdf.text(wordsLines, margin, leftSummaryY);
  leftSummaryY += wordsLines.length * 4.2 + 4;

  const hasBank =
    billingDoc.seller.bankName ||
    billingDoc.seller.accountNumber ||
    billingDoc.seller.ifscCode ||
    billingDoc.seller.upiId;
  if (hasBank) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(100, 116, 139);
    pdf.text('PAYMENT / BANK DETAILS', margin, leftSummaryY);
    leftSummaryY += 4;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.2);
    pdf.setTextColor(51, 65, 85);
    if (billingDoc.seller.bankName) {
      pdf.text(`Bank: ${billingDoc.seller.bankName}`, margin, leftSummaryY);
      leftSummaryY += 3.8;
    }
    if (billingDoc.seller.accountNumber) {
      pdf.text(`A/C No: ${billingDoc.seller.accountNumber}`, margin, leftSummaryY);
      leftSummaryY += 3.8;
    }
    if (billingDoc.seller.ifscCode) {
      pdf.text(`IFSC: ${billingDoc.seller.ifscCode}`, margin, leftSummaryY);
      leftSummaryY += 3.8;
    }
    if (billingDoc.seller.upiId) {
      pdf.text(`UPI ID: ${billingDoc.seller.upiId}`, margin, leftSummaryY);
      leftSummaryY += 3.8;
    }
  }

  // Right: Totals Breakdown
  let rightSummaryY = summaryStartY;
  const drawTotalRow = (label: string, value: string, bold = false, highlight = false) => {
    if (highlight) {
      pdf.setFillColor(...softAccentRgb);
      pdf.roundedRect(summaryRightX - 2, rightSummaryY - 3.8, summaryRightW + 4, 6.8, 1, 1, 'F');
    }
    pdf.setFont('helvetica', bold ? 'bold' : 'normal');
    pdf.setFontSize(bold ? 9.5 : 8.5);
    pdf.setTextColor(highlight ? accentRgb[0] : 51, highlight ? accentRgb[1] : 65, highlight ? accentRgb[2] : 85);
    pdf.text(label, summaryRightX, rightSummaryY);
    pdf.setTextColor(highlight ? accentRgb[0] : 15, highlight ? accentRgb[1] : 23, highlight ? accentRgb[2] : 42);
    pdf.text(value, summaryRightX + summaryRightW, rightSummaryY, { align: 'right' });
    rightSummaryY += bold ? 6.2 : 4.8;
  };

  drawTotalRow(
    totals.isGstActive ? 'Taxable Subtotal' : 'Subtotal',
    formatMoney(totals.taxableSubtotal, billingDoc.currency, true)
  );
  if (totals.overallDiscountAmount > 0) {
    drawTotalRow(
      'Overall Discount',
      `-${formatMoney(totals.overallDiscountAmount, billingDoc.currency, true)}`
    );
  }
  if (totals.isGstActive) {
    if (totals.isInterState) {
      drawTotalRow('IGST', formatMoney(totals.igstTotal, billingDoc.currency, true));
    } else {
      drawTotalRow('CGST', formatMoney(totals.cgstTotal, billingDoc.currency, true));
      drawTotalRow('SGST', formatMoney(totals.sgstTotal, billingDoc.currency, true));
    }
  }
  if (totals.extraChargeAmount !== 0) {
    drawTotalRow(
      billingDoc.extraChargeLabel || 'Extra Charges',
      formatMoney(totals.extraChargeAmount, billingDoc.currency, true)
    );
  }
  if (billingDoc.roundOff && totals.roundOffAmount !== 0) {
    const sign = totals.roundOffAmount > 0 ? '+' : '';
    drawTotalRow('Round Off', `${sign}${formatMoney(totals.roundOffAmount, billingDoc.currency, true)}`);
  }

  rightSummaryY += 1;
  drawTotalRow('Grand Total', formatMoney(totals.grandTotal, billingDoc.currency, true), true, true);

  if (billingDoc.type !== 'quotation' && totals.amountPaid > 0) {
    drawTotalRow(
      `Paid (${billingDoc.paymentMethod || 'Received'})`,
      formatMoney(totals.amountPaid, billingDoc.currency, true)
    );
    drawTotalRow('Balance Due', formatMoney(totals.balanceDue, billingDoc.currency, true), true);
  }

  y = Math.max(leftSummaryY, rightSummaryY) + 5;

  // --- HSN SUMMARY TABLE FOR GST INVOICES ---
  if (totals.isGstActive && totals.hsnSummary.length > 0 && billingDoc.type === 'gst') {
    ensureSpace(32);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(100, 116, 139);
    pdf.text('HSN / SAC TAX SUMMARY', margin, y);
    y += 2.5;

    const hsnHead = totals.isInterState
      ? ['HSN / SAC', 'Taxable Value', 'IGST Rate', 'IGST Amount', 'Total Tax']
      : ['HSN / SAC', 'Taxable Value', 'CGST', 'SGST', 'Total Tax'];

    const hsnBody = totals.hsnSummary.map((row) =>
      totals.isInterState
        ? [
            row.hsnSac,
            formatMoney(row.taxableValue, billingDoc.currency, true),
            `${row.gstRate}%`,
            formatMoney(row.igstAmount, billingDoc.currency, true),
            formatMoney(row.totalTax, billingDoc.currency, true),
          ]
        : [
            row.hsnSac,
            formatMoney(row.taxableValue, billingDoc.currency, true),
            `${row.gstRate / 2}% (${formatMoney(row.cgstAmount, billingDoc.currency, true)})`,
            `${row.gstRate / 2}% (${formatMoney(row.sgstAmount, billingDoc.currency, true)})`,
            formatMoney(row.totalTax, billingDoc.currency, true),
          ]
    );

    autoTable(pdf, {
      startY: y,
      margin: { left: margin, right: margin },
      head: [hsnHead],
      body: hsnBody,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7.5,
        cellPadding: 2,
        textColor: [51, 65, 85],
        lineColor: [226, 232, 240],
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: [241, 245, 249],
        textColor: [51, 65, 85],
        fontStyle: 'bold',
      },
      columnStyles: {
        0: { halign: 'left' },
        1: { halign: 'right' },
        2: { halign: 'right' },
        3: { halign: 'right' },
        4: { halign: 'right' },
      },
    });

    y = ((pdf as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 20) + 6;
  }

  // --- NOTES, TERMS & SIGNATURE / SEAL ---
  const showSignatoryBlock =
    billingDoc.showAuthorizedSignature ??
    Boolean(billingDoc.seller.signatureDataUrl || billingDoc.seller.sealDataUrl);

  if (billingDoc.notes.trim() || billingDoc.terms.trim() || showSignatoryBlock) {
    ensureSpace(42);
    const footerLeftW = showSignatoryBlock ? contentWidth * 0.58 : contentWidth;
    const sigRightX = pageWidth - margin;
    let footerLeftY = y;

    if (billingDoc.notes.trim()) {
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(100, 116, 139);
      pdf.text('NOTES', margin, footerLeftY);
      footerLeftY += 3.8;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      pdf.setTextColor(51, 65, 85);
      const nLines = pdf.splitTextToSize(billingDoc.notes.trim(), footerLeftW);
      pdf.text(nLines, margin, footerLeftY);
      footerLeftY += nLines.length * 3.8 + 3;
    }

    if (billingDoc.terms.trim()) {
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8);
      pdf.setTextColor(100, 116, 139);
      pdf.text('TERMS & CONDITIONS', margin, footerLeftY);
      footerLeftY += 3.8;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.8);
      pdf.setTextColor(71, 85, 105);
      const tLines = pdf.splitTextToSize(billingDoc.terms.trim(), footerLeftW);
      pdf.text(tLines, margin, footerLeftY);
      footerLeftY += tLines.length * 3.6;
    }

    if (showSignatoryBlock) {
      const sigStartY = y;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.2);
      pdf.setTextColor(51, 65, 85);
      pdf.text(`For ${billingDoc.seller.name || 'Your Business'}`, sigRightX, sigStartY + 2, {
        align: 'right',
      });

      const imageBottomY = sigStartY + 18;
      let nextRightX = sigRightX;

      if (billingDoc.seller.signatureDataUrl) {
        try {
          const usedW = addContainedImage(
            pdf,
            billingDoc.seller.signatureDataUrl,
            nextRightX,
            imageBottomY,
            34,
            13
          );
          nextRightX -= usedW + 3;
        } catch {
          // Ignore invalid signature image
        }
      }

      if (billingDoc.seller.sealDataUrl) {
        try {
          addContainedImage(
            pdf,
            billingDoc.seller.sealDataUrl,
            nextRightX,
            imageBottomY,
            15,
            14
          );
        } catch {
          // Ignore invalid seal image
        }
      }

      const lineY = imageBottomY + 2;
      pdf.setDrawColor(148, 163, 184);
      pdf.setLineWidth(0.3);
      pdf.line(sigRightX - 48, lineY, sigRightX, lineY);

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.2);
      pdf.setTextColor(15, 23, 42);
      pdf.text(
        billingDoc.seller.signatoryName.trim() || 'Authorized Signatory',
        sigRightX,
        lineY + 4,
        { align: 'right' }
      );
    }
  }

  // Page Footer across all pages
  const totalPages = pdf.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    pdf.setPage(p);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(7.5);
    pdf.setTextColor(148, 163, 184);
    pdf.text(
      `This is a computer-generated ${heading.toLowerCase()}.`,
      margin,
      pageHeight - 8
    );
    pdf.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 8, {
      align: 'right',
    });
  }

  const filename = getPdfFilename(billingDoc);
  pdf.save(filename);
  return filename;
}
