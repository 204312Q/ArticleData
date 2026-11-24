import type { PDFFont, PDFPage } from 'pdf-lib';

import path from 'path';
import { readFile } from 'fs/promises';
import { rgb, PDFDocument, StandardFonts } from 'pdf-lib';

import { CHECKLIST_SECTIONS } from './checklist-data';

// ----------------------------------------------------------------------

// Printable A4 template. Built from the same CHECKLIST_SECTIONS as the web
// page, so editing the checklist text updates both.

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 36;

const PRIMARY = rgb(0.91, 0.4, 0.5);
const PANEL = rgb(0.99, 0.91, 0.925);
const TEXT = rgb(0.13, 0.15, 0.17);
const MUTED = rgb(0.39, 0.43, 0.47);
const LINE = rgb(0.85, 0.87, 0.89);

const PHONE = '6914 9900';
const WEBSITE = 'www.chillipadiconfinement.com';

// Standard PDF fonts only cover WinAnsi; keep curly quotes readable and
// replace anything else unsupported so encoding never throws.
const UNSUPPORTED = new RegExp('[^\u0020-\u007E\u00A1-\u00FF\u2018\u2019\u201C\u201D]', 'g');
const clean = (text: string) => text.replace(UNSUPPORTED, '');

function wrap(text: string, font: PDFFont, size: number, maxWidth: number) {
  const lines: string[] = [];
  let line = '';
  clean(text)
    .split(' ')
    .forEach((word) => {
      const next = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) <= maxWidth) {
        line = next;
      } else {
        lines.push(line);
        line = word;
      }
    });
  if (line) lines.push(line);
  return lines;
}

type ChecklistPdfOptions = {
  /** Ticks, flattened in section order. Omit for a blank checklist. */
  done?: boolean[];
};

export async function buildChecklistPdf({
  done = [],
}: ChecklistPdfOptions = {}): Promise<Uint8Array> {
  // Flat index of each section's first item, to look up its tick.
  const sectionOffsets: number[] = [];
  CHECKLIST_SECTIONS.reduce((offset, section) => {
    sectionOffsets.push(offset);
    return offset + section.items.length;
  }, 0);
  const pdf = await PDFDocument.create();
  pdf.setTitle('Confinement Checklist: Getting Ready for Baby');
  pdf.setAuthor('Chilli Padi Confinement');

  const page: PDFPage = pdf.addPage([PAGE_W, PAGE_H]);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  // ---- Header band ----
  const headerH = 118;
  page.drawRectangle({ x: 0, y: PAGE_H - headerH, width: PAGE_W, height: headerH, color: rgb(1, 1, 1) });

  try {
    const logoBytes = await readFile(path.join(process.cwd(), 'public', 'logo', 'logo-full.png'));
    const logo = await pdf.embedPng(logoBytes);
    const scaled = logo.scale(32 / logo.height);
    page.drawImage(logo, {
      x: (PAGE_W - scaled.width) / 2,
      y: PAGE_H - 14 - scaled.height,
      width: scaled.width,
      height: scaled.height,
    });
  } catch {
    page.drawText('Chilli Padi Confinement', {
      x: (PAGE_W - bold.widthOfTextAtSize('Chilli Padi Confinement', 14)) / 2,
      y: PAGE_H - 14,
      size: 14,
      font: bold,
      color: PRIMARY,
    });
  }

  const title = 'Getting ready for';
  const titleSize = 20;
  const titleWidth = bold.widthOfTextAtSize(title, titleSize);
  const titleLineWidth = 190;
  const titleGap = 8;
  const titleStart = (PAGE_W - titleWidth - titleGap - titleLineWidth) / 2;
  page.drawText(title, { x: titleStart, y: PAGE_H - 61, size: titleSize, font: bold, color: TEXT });
  page.drawLine({
    start: { x: titleStart + titleWidth + titleGap, y: PAGE_H - 63 },
    end: { x: titleStart + titleWidth + titleGap + titleLineWidth, y: PAGE_H - 63 },
    thickness: 1.2,
    color: TEXT,
  });
  const sub = 'Your birth & confinement preparation checklist.';
  page.drawText(sub, {
    x: (PAGE_W - bold.widthOfTextAtSize(sub, 12)) / 2,
    y: PAGE_H - 83,
    size: 12,
    font: bold,
    color: TEXT,
  });
  const tagline = 'A little planning now, one less thing to think about later.';
  page.drawText(tagline, {
    x: (PAGE_W - regular.widthOfTextAtSize(tagline, 10)) / 2,
    y: PAGE_H - 101,
    size: 10,
    font: regular,
    color: MUTED,
  });

  // ---- Checklist cards (single column) ----
  const cardW = PAGE_W - MARGIN * 2;
  const itemSize = 8.5;
  const itemLineH = 13;
  const itemGap = 7;
  const sectionGap = 12;
  const textW = cardW - 70;
  let cursorY = PAGE_H - headerH + 7;

  CHECKLIST_SECTIONS.forEach((section, sectionIndex) => {
    const items = section.items.map((item) => wrap(item, regular, itemSize, textW));
    const rowH = 24 + items.reduce((sum, lines) => sum + lines.length * itemLineH + itemGap, 0) + 5;
    const x = MARGIN;
    const top = cursorY;
    const number = sectionIndex + 1;

    page.drawRectangle({ x, y: top - rowH, width: cardW, height: rowH, borderColor: LINE, borderWidth: 0.75 });
    page.drawRectangle({ x, y: top - 24, width: cardW, height: 24, color: PANEL });
    page.drawCircle({ x: x + 16, y: top - 12, size: 8, color: PRIMARY });
    const numStr = String(number);
    page.drawText(numStr, {
      x: x + 16 - bold.widthOfTextAtSize(numStr, 8) / 2,
      y: top - 15,
      size: 8,
      font: bold,
      color: rgb(1, 1, 1),
    });
    page.drawText(clean(section.title), {
      x: x + 30,
      y: top - 15,
      size: 9.5,
      font: bold,
      color: TEXT,
      maxWidth: cardW - 36,
    });

    let y = top - 24 - 10;
    items.forEach((lines, itemIndex) => {
      const isDone = done[sectionOffsets[sectionIndex] + itemIndex] === true;
      page.drawRectangle({
        x: x + 22,
        y: y - 6,
        width: 8,
        height: 8,
        borderColor: isDone ? PRIMARY : MUTED,
        borderWidth: 0.8,
      });
      if (isDone) {
        page.drawLine({ start: { x: x + 23.5, y: y - 2.5 }, end: { x: x + 25.5, y: y - 4.5 }, thickness: 1.4, color: PRIMARY });
        page.drawLine({ start: { x: x + 25.5, y: y - 4.5 }, end: { x: x + 30.5, y: y + 2.5 }, thickness: 1.4, color: PRIMARY });
      }
      lines.forEach((line, i) => {
        page.drawText(line, { x: x + 40, y: y - 5 - i * itemLineH, size: itemSize, font: regular, color: TEXT });
      });
      y -= lines.length * itemLineH + itemGap;
    });
    cursorY -= rowH + sectionGap;
  });

  // ---- Due date and support contact band ----
  const footerX = MARGIN;
  const footerW = PAGE_W - MARGIN * 2;
  const bandY = cursorY - 22;
  page.drawRectangle({ x: footerX, y: bandY, width: footerW, height: 22, color: PANEL });
  page.drawText('Due date:', { x: footerX + 12, y: bandY + 7, size: 9, font: bold, color: TEXT });
  page.drawLine({ start: { x: footerX + 60, y: bandY + 5 }, end: { x: PAGE_W / 2 - 10, y: bandY + 5 }, thickness: 0.7, color: MUTED });
  page.drawLine({ start: { x: PAGE_W / 2, y: bandY + 3 }, end: { x: PAGE_W / 2, y: bandY + 19 }, thickness: 0.8, color: PRIMARY });
  page.drawText('Support contact:', { x: PAGE_W / 2 + 12, y: bandY + 7, size: 9, font: bold, color: TEXT });
  page.drawLine({ start: { x: PAGE_W / 2 + 100, y: bandY + 5 }, end: { x: PAGE_W - footerX - 10, y: bandY + 5 }, thickness: 0.7, color: MUTED });

  // ---- Brand and contact footer ----
  const footerRowY = bandY - 30;
  try {
    const logoBytes = await readFile(path.join(process.cwd(), 'public', 'logo', 'logo-full.png'));
    const logo = await pdf.embedPng(logoBytes);
    const scale = Math.min(118 / logo.width, 25 / logo.height);
    const width = logo.width * scale;
    const height = logo.height * scale;
    page.drawImage(logo, { x: (footerX + 180 - width) / 2, y: footerRowY, width, height });
  } catch {
    const brand = 'Chilli Padi';
    page.drawText(brand, { x: (footerX + 180 - bold.widthOfTextAtSize(brand, 10)) / 2, y: footerRowY + 7, size: 10, font: bold, color: PRIMARY });
  }
  page.drawLine({ start: { x: 180, y: footerRowY + 2 }, end: { x: 180, y: footerRowY + 23 }, thickness: 0.6, color: MUTED });
  const websiteTextWidth = regular.widthOfTextAtSize(WEBSITE, 8.5);
  const websiteGroupX = 180 + (225 - (15 + websiteTextWidth)) / 2;
  page.drawCircle({ x: websiteGroupX + 4.5, y: footerRowY + 12, size: 4.5, borderColor: PRIMARY, borderWidth: 1 });
  page.drawLine({ start: { x: websiteGroupX, y: footerRowY + 12 }, end: { x: websiteGroupX + 9, y: footerRowY + 12 }, thickness: 0.7, color: PRIMARY });
  page.drawLine({ start: { x: websiteGroupX + 4.5, y: footerRowY + 7.5 }, end: { x: websiteGroupX + 4.5, y: footerRowY + 16.5 }, thickness: 0.7, color: PRIMARY });
  page.drawText(WEBSITE, { x: websiteGroupX + 15, y: footerRowY + 8, size: 8.5, font: regular, color: TEXT });
  page.drawLine({ start: { x: 405, y: footerRowY + 2 }, end: { x: 405, y: footerRowY + 23 }, thickness: 0.6, color: MUTED });
  const phoneTextWidth = regular.widthOfTextAtSize(PHONE, 8.5);
  const phoneGroupX = 405 + (PAGE_W - MARGIN - 405 - (15 + phoneTextWidth)) / 2;
  page.drawSvgPath(
    'M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01z',
    { x: phoneGroupX, y: footerRowY + 17, scale: 0.42, color: PRIMARY }
  );
  page.drawText(PHONE, { x: phoneGroupX + 15, y: footerRowY + 8, size: 8.5, font: regular, color: TEXT });

  return pdf.save();
}
