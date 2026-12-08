import { jsPDF } from 'jspdf';
import { CHAPTERS_META } from '../../data/chapters';
import {
  LAN_MAN_WAN_TABLE,
  WAN_DEVICES,
  WAN_PROTOCOLS,
  WAN_TECHNOLOGIES
} from '../../data/networkData';

const PAGE_W = 297; // A4 landscape width (mm)
const PAGE_H = 210; // A4 landscape height (mm)
const MARGIN = 18;
const CONTENT_W = PAGE_W - MARGIN * 2;

const NAVY: [number, number, number] = [11, 29, 63];
const SLATE: [number, number, number] = [51, 78, 123];
const MUTED: [number, number, number] = [91, 112, 147];
const ELECTRIC: [number, number, number] = [0, 102, 255];
const CYAN: [number, number, number] = [6, 182, 212];
const ICE_BG: [number, number, number] = [241, 246, 252];
const BORDER: [number, number, number] = [214, 224, 238];
const WHITE: [number, number, number] = [255, 255, 255];

/**
 * Normalizes Unicode punctuation/symbols not supported by standard PDF Type1 Helvetica
 * while preserving French Latin-1 accented characters (é, è, ê, à, ç, î, ô, ù, etc.).
 */
function cleanText(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2194/g, '<->')
    .replace(/\u2192/g, '->')
    .replace(/\u2022/g, '-')
    .replace(/\u00B5/g, 'u')
    .replace(/\u0153/g, 'oe')
    .replace(/\u0152/g, 'OE')
    .replace(/\u2248/g, '~')
    .replace(/\u2265/g, '>=')
    .replace(/\u2264/g, '<=');
}

function drawPageChrome(doc: jsPDF, sectionLabel: string) {
  // Light ivory background
  doc.setFillColor(250, 251, 253);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  // Top accent bar
  doc.setFillColor(...ELECTRIC);
  doc.rect(0, 0, PAGE_W, 2.2, 'F');

  // Running header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...ELECTRIC);
  doc.text(cleanText(sectionLabel.toUpperCase()), MARGIN, 12);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...MUTED);
  doc.text('WAN EXPERIENCE 3D - Support de Cours Universitaire', PAGE_W - MARGIN, 12, {
    align: 'right'
  });

  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, 15, PAGE_W - MARGIN, 15);
}

function drawSlideTitle(doc: jsPDF, title: string, subtitle: string) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...NAVY);
  doc.text(cleanText(title), MARGIN, 26);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...SLATE);
  doc.text(cleanText(subtitle), MARGIN, 32.5);
}

function drawBox(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: [number, number, number] = WHITE,
  stroke: [number, number, number] = BORDER
) {
  doc.setFillColor(...fill);
  doc.setDrawColor(...stroke);
  doc.setLineWidth(0.35);
  doc.roundedRect(x, y, w, h, 2.5, 2.5, 'FD');
}

function drawWrappedText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight = 4.6
): number {
  const lines = doc.splitTextToSize(cleanText(text), maxWidth) as string[];
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

function drawNodeBox(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  sub: string,
  accent: [number, number, number] = ELECTRIC
) {
  drawBox(doc, x, y, w, h, WHITE, accent);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...NAVY);
  doc.text(cleanText(title), x + w / 2, y + h / 2 - 1, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...accent);
  doc.text(cleanText(sub), x + w / 2, y + h / 2 + 4, { align: 'center' });
}

export function generateWanPresentationPdf(triggerDownload = true): jsPDF {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  // =========================================================
  // PAGE 1: COVER PAGE (Light Academic Executive Design)
  // =========================================================
  doc.setFillColor(250, 251, 253);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  // Left vertical accent stripe
  doc.setFillColor(...ELECTRIC);
  doc.rect(0, 0, 7, PAGE_H, 'F');
  doc.setFillColor(...CYAN);
  doc.rect(7, 0, 2, PAGE_H, 'F');

  // Subtle decorative geometry right side
  doc.setDrawColor(215, 230, 250);
  doc.setLineWidth(0.5);
  doc.circle(246, 105, 58, 'S');
  doc.circle(246, 105, 40, 'S');
  doc.setDrawColor(...ELECTRIC);
  doc.line(195, 105, 297, 105);

  // Badge
  drawBox(doc, 24, 34, 68, 9, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...ELECTRIC);
  doc.text('WIDE AREA NETWORK (WAN)', 58, 40, { align: 'center' });

  // Main Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(32);
  doc.setTextColor(...NAVY);
  doc.text('WAN - Connecter le Monde', 24, 64);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13.5);
  doc.setTextColor(...SLATE);
  drawWrappedText(
    doc,
    'Architecture des réseaux étendus, comparatif LAN/MAN/WAN, technologies longue distance, protocoles de routage et de liaison, sécurité IPsec, étude de cas internationale et perspectives SD-WAN.',
    24,
    77,
    160,
    6.2
  );

  // Key metadata boxes
  const coverCards = [
    { label: 'Contenu du Support', value: '10 Chapitres Complets', w: 50 },
    { label: 'Couches Modèle OSI', value: 'Couches 1, 2 et 3 (IP/MPLS)', w: 54 },
    { label: 'Cas Pratique', value: 'Tunis / Paris / Dubaï / Cloud', w: 62 }
  ];
  let cardX = 24;
  coverCards.forEach((c) => {
    drawBox(doc, cardX, 122, c.w, 22, WHITE, BORDER);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(cleanText(c.label), cardX + 4, 129);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(c.value), cardX + 4, 137);
    cardX += c.w + 4;
  });

  // Footer info on cover
  doc.setDrawColor(...BORDER);
  doc.line(24, 182, PAGE_W - MARGIN, 182);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...NAVY);
  doc.text('Document Pédagogique Universitaire - Réseaux Informatiques & Télécommunications', 24, 190);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...MUTED);
  doc.text('Format A4 Paysage - Texte Sélectionnable', PAGE_W - MARGIN, 190, { align: 'right' });

  // =========================================================
  // PAGE 2: TABLE OF CONTENTS
  // =========================================================
  doc.addPage();
  drawPageChrome(doc, 'Sommaire du Cours');
  drawSlideTitle(
    doc,
    'Table des Matières',
    'Progression académique complète en 10 chapitres sur les réseaux étendus (WAN)'
  );

  CHAPTERS_META.forEach((ch, idx) => {
    const col = idx < 5 ? 0 : 1;
    const row = idx % 5;
    const x = MARGIN + col * 133;
    const y = 42 + row * 28.5;
    drawBox(doc, x, y, 128, 24.5, WHITE, BORDER);

    drawBox(doc, x + 4, y + 4.5, 11, 7.5, ICE_BG, ELECTRIC);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...ELECTRIC);
    doc.text(ch.number, x + 9.5, y + 9.7, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...NAVY);
    doc.text(cleanText(ch.title), x + 19, y + 9.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...SLATE);
    drawWrappedText(doc, ch.subtitle, x + 19, y + 15, 105, 3.8);
  });

  // =========================================================
  // PAGE 3: CHAPTER 1 - INTRODUCTION TO WAN
  // =========================================================
  doc.addPage();
  const ch1 = CHAPTERS_META[0];
  drawPageChrome(doc, `Chapitre ${ch1.number} - ${ch1.title}`);
  drawSlideTitle(doc, ch1.title, ch1.subtitle);

  // Left: Summary & Vocabulary
  drawBox(doc, MARGIN, 40, 128, 52, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...ELECTRIC);
  doc.text('Définition & Objectifs du WAN', MARGIN + 5, 48);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...NAVY);
  drawWrappedText(doc, ch1.summary, MARGIN + 5, 55, 118, 4.6);

  drawBox(doc, MARGIN, 97, 128, 92, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...NAVY);
  doc.text('Vocabulaire & Concepts Clés', MARGIN + 5, 105);
  let yPos = 112;
  ch1.vocabulary.forEach((v) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(v.term), MARGIN + 5, yPos);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...SLATE);
    yPos = drawWrappedText(doc, v.definition, MARGIN + 5, yPos + 4.2, 118, 3.9) + 3.5;
  });

  // Right: Vector Diagram + Key Takeaways
  drawBox(doc, MARGIN + 135, 40, 126, 76, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...NAVY);
  doc.text('Schéma : Interconnexion de LAN distants via un WAN', MARGIN + 140, 48);

  doc.setDrawColor(...ELECTRIC);
  doc.setLineWidth(0.7);
  doc.line(MARGIN + 172, 78, MARGIN + 225, 78);
  drawNodeBox(doc, MARGIN + 142, 66, 32, 24, 'LAN Site A', '10.10.0.0/16', ELECTRIC);
  drawNodeBox(doc, MARGIN + 184, 64, 28, 28, 'WAN', 'Opérateur FAI', CYAN);
  drawNodeBox(doc, MARGIN + 222, 66, 32, 24, 'LAN Site B', '10.20.0.0/16', ELECTRIC);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...SLATE);
  doc.text(
    'Modèle OSI : Couche 1 (Physique) + Couche 2 (Liaison) + Couche 3 (IP/Routage)',
    MARGIN + 198,
    106,
    { align: 'center' }
  );

  drawBox(doc, MARGIN + 135, 122, 126, 67, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...NAVY);
  doc.text('Points Clés à Retenir', MARGIN + 140, 130);
  yPos = 138;
  ch1.keyTakeaways.forEach((pt) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...SLATE);
    yPos = drawWrappedText(doc, `- ${pt}`, MARGIN + 140, yPos, 116, 4.2) + 2.5;
  });

  // =========================================================
  // PAGE 4: CHAPTER 2 - LAN vs MAN vs WAN
  // =========================================================
  doc.addPage();
  const ch2 = CHAPTERS_META[1];
  drawPageChrome(doc, `Chapitre ${ch2.number} - ${ch2.title}`);
  drawSlideTitle(doc, ch2.title, ch2.subtitle);

  // Comparison Table
  const colWidths = [44, 68, 70, 79];
  const tableX = MARGIN;
  let tableY = 42;
  const headers = ['Critère', 'LAN (Local Area Network)', 'MAN (Metropolitan)', 'WAN (Wide Area Network)'];

  let cx = tableX;
  headers.forEach((h, i) => {
    doc.setFillColor(...(i === 3 ? ELECTRIC : NAVY));
    doc.rect(cx, tableY, colWidths[i], 10, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...WHITE);
    doc.text(cleanText(h), cx + 3, tableY + 6.5);
    cx += colWidths[i];
  });
  tableY += 10;

  LAN_MAN_WAN_TABLE.forEach((row, rIdx) => {
    const rowH = 17;
    const cells = [row.criterion, row.lan, row.man, row.wan];
    let cellX = tableX;
    cells.forEach((cell, cIdx) => {
      const altRow: [number, number, number] = [248, 250, 253];
      const cellFill: [number, number, number] = cIdx === 3 ? ICE_BG : rIdx % 2 === 1 ? altRow : WHITE;
      doc.setFillColor(...cellFill);
      doc.setDrawColor(...BORDER);
      doc.rect(cellX, tableY, colWidths[cIdx], rowH, 'FD');
      doc.setFont('helvetica', cIdx === 0 || cIdx === 3 ? 'bold' : 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...(cIdx === 0 ? NAVY : SLATE));
      drawWrappedText(doc, cell, cellX + 3, tableY + 5.5, colWidths[cIdx] - 6, 3.8);
      cellX += colWidths[cIdx];
    });
    tableY += rowH;
  });

  drawBox(doc, MARGIN, 160, CONTENT_W, 28, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...ELECTRIC);
  doc.text('Synthèse d\'Ingénierie :', MARGIN + 5, 168);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...NAVY);
  drawWrappedText(
    doc,
    'Plus la distance augmente, plus la latence de propagation croît (env. 5 us/km dans la fibre) et plus le coût opérationnel (OPEX) par Mbps devient déterminant. D\'où la nécessité de mutualiser le transport via MPLS ou SD-WAN.',
    MARGIN + 5,
    174.5,
    CONTENT_W - 10,
    4.5
  );

  // =========================================================
  // PAGE 5: CHAPTER 3 - WAN ARCHITECTURE
  // =========================================================
  doc.addPage();
  const ch3 = CHAPTERS_META[2];
  drawPageChrome(doc, `Chapitre ${ch3.number} - ${ch3.title}`);
  drawSlideTitle(doc, ch3.title, ch3.subtitle);

  // Vector Architecture Topology Diagram
  drawBox(doc, MARGIN, 40, CONTENT_W, 64, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...NAVY);
  doc.text('Chaîne Physique & Logique : du Domaine Client (CPE) au Cœur Opérateur (POP / ISP)', MARGIN + 5, 48);

  // Demarcation vertical dashed-like line
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.6);
  doc.line(MARGIN + 118, 52, MARGIN + 118, 98);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(185, 28, 28);
  doc.text('Point de Démarcation', MARGIN + 118, 101, { align: 'center' });

  // Links
  doc.setDrawColor(...ELECTRIC);
  doc.setLineWidth(0.7);
  doc.line(MARGIN + 38, 72, MARGIN + 225, 72);

  drawNodeBox(doc, MARGIN + 8, 60, 32, 24, 'Siège / LAN', 'Switchs L2/L3', NAVY);
  drawNodeBox(doc, MARGIN + 46, 60, 34, 24, 'Routeur DTE', 'CPE Client', ELECTRIC);
  drawNodeBox(doc, MARGIN + 85, 60, 30, 24, 'DCE / ETCD', 'ONT / CSU-DSU', CYAN);
  drawNodeBox(doc, MARGIN + 132, 60, 42, 24, 'POP & ISP', 'Boucle Locale -> Core', ELECTRIC);
  drawNodeBox(doc, MARGIN + 182, 54, 36, 17, 'Cloud & DC', 'ERP / SaaS', CYAN);
  drawNodeBox(doc, MARGIN + 182, 74, 36, 17, 'Succursales', 'Paris / Dubaï', NAVY);

  // 4 Terminologies cards bottom
  ch3.vocabulary.forEach((v, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = MARGIN + col * 133;
    const by = 110 + row * 40;
    drawBox(doc, bx, by, 128, 35, row === 0 ? ICE_BG : WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(v.term), bx + 5, by + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...SLATE);
    drawWrappedText(doc, v.definition, bx + 5, by + 15, 118, 4.3);
  });

  // =========================================================
  // PAGE 6 & 7: CHAPTER 4 - WAN TECHNOLOGIES (8 TECHNOLOGIES)
  // =========================================================
  doc.addPage();
  const ch4 = CHAPTERS_META[3];
  drawPageChrome(doc, `Chapitre ${ch4.number} - ${ch4.title} (1/2)`);
  drawSlideTitle(doc, `${ch4.title} - Technologies Clés (1/2)`, 'Lignes Louées, MPLS, VPN et VPN IPsec');

  WAN_TECHNOLOGIES.slice(0, 4).forEach((tech, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = MARGIN + col * 133;
    const by = 40 + row * 74;
    drawBox(doc, bx, by, 128, 69, WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(tech.name), bx + 5, by + 8.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...MUTED);
    let nextY = drawWrappedText(
      doc,
      `Débit : ${tech.throughput} | Latence : ${tech.latency}`,
      bx + 5,
      by + 13.5,
      118,
      3.4
    );

    doc.setFontSize(8.1);
    doc.setTextColor(...NAVY);
    nextY = drawWrappedText(doc, tech.definition, bx + 5, nextY + 1.8, 118, 3.8);
    doc.setTextColor(...SLATE);
    nextY = drawWrappedText(doc, `Principe : ${tech.principle}`, bx + 5, nextY + 2, 118, 3.8);
    doc.setTextColor(...ELECTRIC);
    drawWrappedText(
      doc,
      `+ ${tech.advantages[0]} | - ${tech.disadvantages[0]}`,
      bx + 5,
      nextY + 2.5,
      118,
      3.7
    );
  });

  doc.addPage();
  drawPageChrome(doc, `Chapitre ${ch4.number} - ${ch4.title} (2/2)`);
  drawSlideTitle(
    doc,
    `${ch4.title} - Technologies Clés (2/2)`,
    'SD-WAN, Metro Ethernet, Fibre Optique et Satellite'
  );

  WAN_TECHNOLOGIES.slice(4, 8).forEach((tech, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = MARGIN + col * 133;
    const by = 40 + row * 74;
    drawBox(doc, bx, by, 128, 69, WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(tech.name), bx + 5, by + 8.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...MUTED);
    let nextY = drawWrappedText(
      doc,
      `Débit : ${tech.throughput} | Latence : ${tech.latency}`,
      bx + 5,
      by + 13.5,
      118,
      3.4
    );

    doc.setFontSize(8.1);
    doc.setTextColor(...NAVY);
    nextY = drawWrappedText(doc, tech.definition, bx + 5, nextY + 1.8, 118, 3.8);
    doc.setTextColor(...SLATE);
    nextY = drawWrappedText(doc, `Principe : ${tech.principle}`, bx + 5, nextY + 2, 118, 3.8);
    doc.setTextColor(...ELECTRIC);
    drawWrappedText(
      doc,
      `+ ${tech.advantages[0]} | - ${tech.disadvantages[0]}`,
      bx + 5,
      nextY + 2.5,
      118,
      3.7
    );
  });

  // =========================================================
  // PAGE 8: CHAPTER 5 - WAN PROTOCOLS
  // =========================================================
  doc.addPage();
  const ch5 = CHAPTERS_META[4];
  drawPageChrome(doc, `Chapitre ${ch5.number} - ${ch5.title}`);
  drawSlideTitle(doc, ch5.title, ch5.subtitle);

  WAN_PROTOCOLS.forEach((proto, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = MARGIN + col * 133;
    const by = 40 + row * 37.5;
    drawBox(doc, bx, by, 128, 33.5, WHITE, BORDER);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...NAVY);
    doc.text(cleanText(`${proto.name}`), bx + 4, by + 7);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(`${proto.category} - ${proto.osiLayer}`), bx + 124, by + 7, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...SLATE);
    drawWrappedText(doc, `${proto.role} ${proto.mechanism}`, bx + 4, by + 13, 120, 3.8);
  });

  // =========================================================
  // PAGE 9: CHAPTER 6 - WAN DEVICES
  // =========================================================
  doc.addPage();
  const ch6 = CHAPTERS_META[5];
  drawPageChrome(doc, `Chapitre ${ch6.number} - ${ch6.title}`);
  drawSlideTitle(doc, ch6.title, ch6.subtitle);

  WAN_DEVICES.forEach((dev, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const bx = MARGIN + col * 88;
    const by = 42 + row * 74;
    drawBox(doc, bx, by, 84, 69, WHITE, BORDER);

    drawBox(doc, bx + 4, by + 5, 76, 7.5, ICE_BG, ELECTRIC);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(dev.osiLayer), bx + 42, by + 10, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...NAVY);
    drawWrappedText(doc, dev.name, bx + 4, by + 18, 76, 4.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...SLATE);
    const ny = drawWrappedText(doc, dev.description, bx + 4, by + 28, 76, 3.8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...NAVY);
    drawWrappedText(doc, `Rôle WAN : ${dev.wanFunction}`, bx + 4, ny + 2.5, 76, 3.7);
  });

  // =========================================================
  // PAGE 10: CHAPTER 7 - WAN SECURITY
  // =========================================================
  doc.addPage();
  const ch7 = CHAPTERS_META[6];
  drawPageChrome(doc, `Chapitre ${ch7.number} - ${ch7.title}`);
  drawSlideTitle(doc, ch7.title, ch7.subtitle);

  // Comparison diagram: Unencrypted vs IPsec Tunnel
  drawBox(doc, MARGIN, 42, 128, 62, [254, 242, 242], [239, 68, 68]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(185, 28, 28);
  doc.text('Flux Non Sécurisé (En Clair)', MARGIN + 5, 50);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...NAVY);
  drawWrappedText(
    doc,
    'Siège Tunis ---> [ Paquet IP en clair : USER/ERP lisible ] ---> Internet Public ---> Agence Paris. Risque majeur d\'interception (sniffing) et d\'altération en transit.',
    MARGIN + 5,
    58,
    118,
    4.5
  );

  drawBox(doc, MARGIN + 133, 42, 128, 62, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...ELECTRIC);
  doc.text('Flux Sécurisé (Tunnel IPsec IKEv2 + NGFW)', MARGIN + 138, 50);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...NAVY);
  drawWrappedText(
    doc,
    'Siège Tunis (NGFW) ===[ Tunnel ESP AES-256-GCM + SHA-256 ]===> Agence Paris (NGFW). Confidentialité, intégrité cryptographique et authentification mutuelle garanties.',
    MARGIN + 138,
    58,
    118,
    4.5
  );

  // 4 Key Takeaways / Security Measures
  drawBox(doc, MARGIN, 111, CONTENT_W, 78, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...NAVY);
  doc.text('Mécanismes Fondamentaux de Protection WAN', MARGIN + 5, 119);
  yPos = 127;
  ch7.keyTakeaways.forEach((pt) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...SLATE);
    yPos = drawWrappedText(doc, `- ${pt}`, MARGIN + 5, yPos, CONTENT_W - 10, 4.6) + 3;
  });

  // =========================================================
  // PAGE 11: CHAPTER 8 - ADVANTAGES, LIMITATIONS & CHALLENGES
  // =========================================================
  doc.addPage();
  const ch8 = CHAPTERS_META[7];
  drawPageChrome(doc, `Chapitre ${ch8.number} - ${ch8.title}`);
  drawSlideTitle(doc, ch8.title, ch8.subtitle);

  drawBox(doc, MARGIN, 42, 128, 102, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...ELECTRIC);
  doc.text('Avantages Stratégiques', MARGIN + 6, 51);
  const advList = [
    'Connectivité globale unifiée entre filiales et continents.',
    'Centralisation des serveurs ERP, bases de données et sauvegardes.',
    'Scalabilité rapide vers les services Cloud (SaaS / IaaS).',
    'Continuité d\'activité (PRA) par réplication inter-datacenters.'
  ];
  yPos = 61;
  advList.forEach((a) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...NAVY);
    yPos = drawWrappedText(doc, `+ ${a}`, MARGIN + 6, yPos, 116, 4.8) + 4;
  });

  drawBox(doc, MARGIN + 133, 42, 128, 102, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...NAVY);
  doc.text('Limites & Défis d\'Ingénierie', MARGIN + 139, 51);
  const limList = [
    'Latence physique incompressible (~200 000 km/s dans la fibre) et gigue.',
    'Bande passante WAN inférieure et bien plus coûteuse qu\'en LAN.',
    'Coûts OPEX récurrents importants sur liaisons MPLS/FTTO dédiées.',
    'Exposition accrue aux risques cyber, DDoS et coupures de câbles.'
  ];
  yPos = 61;
  limList.forEach((l) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...SLATE);
    yPos = drawWrappedText(doc, `- ${l}`, MARGIN + 139, yPos, 116, 4.8) + 4;
  });

  drawBox(doc, MARGIN, 151, CONTENT_W, 38, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...ELECTRIC);
  doc.text('Conclusion d\'Ingénierie :', MARGIN + 5, 159);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...SLATE);
  drawWrappedText(doc, ch8.summary, MARGIN + 5, 166, CONTENT_W - 10, 4.5);

  // =========================================================
  // PAGE 12: CHAPTER 9 - REAL-WORLD CASE STUDY
  // =========================================================
  doc.addPage();
  const ch9 = CHAPTERS_META[8];
  drawPageChrome(doc, `Chapitre ${ch9.number} - ${ch9.title}`);
  drawSlideTitle(doc, ch9.title, ch9.subtitle);

  // Vector Case Study Topology
  drawBox(doc, MARGIN, 40, CONTENT_W, 68, WHITE, BORDER);
  doc.setDrawColor(...ELECTRIC);
  doc.setLineWidth(0.7);
  doc.line(MARGIN + 52, 74, MARGIN + 115, 58);
  doc.line(MARGIN + 52, 74, MARGIN + 115, 90);
  doc.line(MARGIN + 160, 58, MARGIN + 205, 74);
  doc.line(MARGIN + 160, 90, MARGIN + 205, 74);

  drawNodeBox(doc, MARGIN + 10, 62, 44, 24, 'Siège Tunis', '10.10.0.0/16', ELECTRIC);
  drawNodeBox(doc, MARGIN + 112, 46, 48, 22, 'Agence Paris', '10.20.0.0/16', ELECTRIC);
  drawNodeBox(doc, MARGIN + 112, 79, 48, 22, 'Agence Dubaï', '10.30.0.0/16', ELECTRIC);
  drawNodeBox(doc, MARGIN + 202, 62, 48, 24, 'Cloud DC Europe', '172.31.100.0/24', CYAN);

  // Key Case Study Operational Details
  ch9.keyTakeaways.forEach((pt, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = MARGIN + col * 133;
    const by = 114 + row * 37;
    drawBox(doc, bx, by, 128, 33, idx === 0 ? ICE_BG : WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(`Décision Architecturale 0${idx + 1}`, bx + 5, by + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(...NAVY);
    drawWrappedText(doc, pt, bx + 5, by + 14.5, 118, 4.1);
  });

  // =========================================================
  // PAGE 13: CHAPTER 10 - CONCLUSION
  // =========================================================
  doc.addPage();
  const ch10 = CHAPTERS_META[9];
  drawPageChrome(doc, `Chapitre ${ch10.number} - ${ch10.title}`);
  drawSlideTitle(doc, ch10.title, ch10.subtitle);

  drawBox(doc, MARGIN, 42, CONTENT_W, 38, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...NAVY);
  doc.text('Synthèse Académique', MARGIN + 6, 51);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...SLATE);
  drawWrappedText(doc, ch10.summary, MARGIN + 6, 58, CONTENT_W - 12, 4.8);

  ch10.keyTakeaways.forEach((pt, idx) => {
    const by = 87 + idx * 28;
    drawBox(doc, MARGIN, by, CONTENT_W, 23, WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...ELECTRIC);
    doc.text(`Point Clé 0${idx + 1}`, MARGIN + 6, by + 9);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(...NAVY);
    drawWrappedText(doc, pt, MARGIN + 35, by + 9, CONTENT_W - 42, 4.5);
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...ELECTRIC);
  doc.text(
    'Fin du support de présentation - WAN EXPERIENCE 3D (Cours Réseaux Informatiques)',
    PAGE_W / 2,
    183,
    { align: 'center' }
  );

  // =========================================================
  // ADD CONSISTENT PAGE NUMBERS TO ALL PAGES
  // =========================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    if (p > 1) {
      doc.setDrawColor(...BORDER);
      doc.setLineWidth(0.3);
      doc.line(MARGIN, PAGE_H - 14, PAGE_W - MARGIN, PAGE_H - 14);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...MUTED);
      doc.text(
        'Support autonome de cours universitaire - Wide Area Network (WAN)',
        MARGIN,
        PAGE_H - 8.5
      );
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...NAVY);
      doc.text(`Page ${p} / ${totalPages}`, PAGE_W - MARGIN, PAGE_H - 8.5, { align: 'right' });
    }
  }

  if (triggerDownload) {
    doc.save('WAN-Experience-3D-Presentation-Cours.pdf');
  }
  return doc;
}
