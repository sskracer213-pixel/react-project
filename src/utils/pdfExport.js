// Zero-dependency Canvas-to-PDF generator for Farmer Prescription Report
// Renders an A4-proportioned report on Canvas (supports English + Tamil text via system fonts)
// and wraps the JPEG stream in a valid PDF 1.4 document.

function buildPdfFromJpegDataUrl(jpegDataUrl, pixelWidth, pixelHeight) {
  const base64 = jpegDataUrl.split(',')[1];
  const binaryStr = atob(base64);
  const imgBytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i += 1) {
    imgBytes[i] = binaryStr.charCodeAt(i);
  }

  // A4 in PDF points: 595.28 x 841.89
  const pageW = 595.28;
  const pageH = 841.89;

  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [0]; // object 0 unused
  let currentOffset = 0;

  const pushStr = (str) => {
    const bytes = encoder.encode(str);
    chunks.push(bytes);
    currentOffset += bytes.length;
  };

  const pushBytes = (bytes) => {
    chunks.push(bytes);
    currentOffset += bytes.length;
  };

  const startObj = (id) => {
    offsets[id] = currentOffset;
    pushStr(`${id} 0 obj\n`);
  };

  pushStr('%PDF-1.4\n');

  // 1: Catalog
  startObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  startObj(2);
  pushStr('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // 3: Page
  startObj(3);
  pushStr(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  // 4: Image XObject
  startObj(4);
  pushStr(
    `<< /Type /XObject /Subtype /Image /Width ${pixelWidth} /Height ${pixelHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
  );
  pushBytes(imgBytes);
  pushStr('\nendstream\nendobj\n');

  // 5: Content Stream
  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
  startObj(5);
  pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

  const xrefOffset = currentOffset;
  pushStr(`xref\n0 6\n0000000000 65535 f \n`);
  for (let i = 1; i <= 5; i += 1) {
    const off = String(offsets[i]).padStart(10, '0');
    pushStr(`${off} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  return new Blob(chunks, { type: 'application/pdf' });
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text || '').split(/\s+/);
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export function downloadPrescriptionPdf(prescription) {
  const width = 1240;
  const height = 1754; // A4 @ ~150 DPI
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  // Header Banner
  ctx.fillStyle = '#15803d';
  ctx.fillRect(0, 0, width, 150);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px "Noto Sans Tamil", Inter, Arial, sans-serif';
  ctx.fillText('SMART FARMER ASSISTANT — FARMER PRESCRIPTION', 60, 66);
  ctx.font = '20px "Noto Sans Tamil", Inter, Arial, sans-serif';
  ctx.fillStyle = '#dcfce7';
  ctx.fillText(
    `Report ID: ${prescription.id}   |   Generated: ${new Date(
      prescription.generatedAt
    ).toLocaleString()}`,
    60,
    108
  );

  let y = 200;
  const left = 60;
  const boxW = width - 120;

  const drawSectionHeader = (title) => {
    ctx.fillStyle = '#ecfdf5';
    ctx.fillRect(left, y, boxW, 40);
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 20px "Noto Sans Tamil", Inter, Arial, sans-serif';
    ctx.fillText(title, left + 16, y + 27);
    y += 58;
  };

  const drawRow = (label, value) => {
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 17px "Noto Sans Tamil", Inter, Arial, sans-serif';
    ctx.fillText(`${label}:`, left + 12, y);
    ctx.fillStyle = '#0f172a';
    ctx.font = '17px "Noto Sans Tamil", Inter, Arial, sans-serif';
    y = wrapText(ctx, String(value || '—'), left + 290, y, boxW - 310, 24);
    y += 8;
  };

  // 1. Farmer Information
  drawSectionHeader('1. FARMER INFORMATION');
  drawRow('Farmer Name', prescription.farmer.name);
  drawRow('Email / Mobile', `${prescription.farmer.email}  |  ${prescription.farmer.mobile}`);
  drawRow(
    'Land Details',
    `${prescription.summary.totalAcres} Acres (${prescription.farmer.landsSummary})`
  );
  y += 14;

  // 2. Crop Information
  drawSectionHeader('2. CROP & SEED INFORMATION');
  drawRow('Selected Crop', prescription.crop.name);
  drawRow(
    'Seed Variety',
    `${prescription.crop.variety} (${prescription.crop.hybridType})`
  );
  drawRow('Starting Date', prescription.schedule.startingDate);
  drawRow('Current Crop Age', `${prescription.crop.currentCropAge} Days`);
  y += 14;

  // 3. Crop Schedule
  drawSectionHeader('3. SOWING INSPECTION SCHEDULE (15-DAY CYCLE)');
  drawRow('Starting Date', prescription.schedule.startingDate);
  drawRow('Ending Date', prescription.schedule.endingDate);
  drawRow('Next Inspection Date', prescription.schedule.nextInspectionDate);
  y += 14;

  // 4. Pesticide Information
  drawSectionHeader('4. PESTICIDE & SPRAY TANK INFORMATION');
  drawRow('Liquid Pesticide', prescription.liquid.name);
  drawRow('Liquid Price', `₹${prescription.liquid.price}`);
  drawRow('Liquid Label Instructions', prescription.liquid.instructions);
  drawRow('Liquid Tank Calculation', prescription.liquid.tankSummary);
  y += 8;
  drawRow('Powder Pesticide', prescription.powder.name);
  drawRow('Powder Price', `₹${prescription.powder.price}`);
  drawRow('Powder Label Instructions', prescription.powder.instructions);
  drawRow('Powder Tank Calculation', prescription.powder.tankSummary);
  y += 14;

  // 5. Final Summary
  drawSectionHeader('5. FINAL SUMMARY');
  drawRow('Total Land & Tanks', `${prescription.summary.totalAcres} Acres  |  ${prescription.summary.tanksSummary}`);
  drawRow('Estimated Inputs Cost', `₹${prescription.summary.estimatedExpense}`);

  // Safety Footer
  ctx.strokeStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.moveTo(left, height - 110);
  ctx.lineTo(width - left, height - 110);
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.font = '15px "Noto Sans Tamil", Inter, Arial, sans-serif';
  wrapText(
    ctx,
    'Safety Reminder: Always verify exact dosage, Pre-Harvest Interval (PHI), and PPE on the physical product label. Do not mix incompatible products. Consult your local agricultural officer for field-specific confirmation.',
    left,
    height - 78,
    boxW,
    22
  );

  const jpegUrl = canvas.toDataURL('image/jpeg', 0.92);
  const blob = buildPdfFromJpegDataUrl(jpegUrl, width, height);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = (prescription.farmer.name || 'Farmer').replace(/[^a-zA-Z0-9_-]/g, '_');
  link.href = url;
  link.download = `SmartFarmer_Prescription_${safeName}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
