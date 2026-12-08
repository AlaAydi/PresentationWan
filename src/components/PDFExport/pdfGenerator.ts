import { jsPDF } from 'jspdf';
import { CHAPTERS_META } from '../../data/chapters';
import {
  LAN_MAN_WAN_TABLE,
  SIM_LINKS,
  SIM_NODES,
  WAN_DEVICES,
  WAN_PROTOCOLS,
  WAN_TECHNOLOGIES
} from '../../data/networkData';
import { findOptimalRoute } from '../../utils/routing';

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
  doc.setFillColor(250, 251, 253);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  doc.setFillColor(...ELECTRIC);
  doc.rect(0, 0, PAGE_W, 2.2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...ELECTRIC);
  doc.text(cleanText(sectionLabel.toUpperCase()), MARGIN, 12);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...MUTED);
  doc.text('WAN EXPERIENCE 3D - Présenté par Ala Aydi', PAGE_W - MARGIN, 12, {
    align: 'right'
  });

  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, 15, PAGE_W - MARGIN, 15);
}

function drawSlideTitle(doc: jsPDF, title: string, subtitle: string) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19.5);
  doc.setTextColor(...NAVY);
  doc.text(cleanText(title), MARGIN, 25.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...SLATE);
  doc.text(cleanText(subtitle), MARGIN, 31.8);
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
  doc.setFontSize(8.8);
  doc.setTextColor(...NAVY);
  doc.text(cleanText(title), x + w / 2, y + h / 2 - 1, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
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
  // PAGE 1: COVER PAGE
  // =========================================================
  doc.setFillColor(250, 251, 253);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  doc.setFillColor(...ELECTRIC);
  doc.rect(0, 0, 7, PAGE_H, 'F');
  doc.setFillColor(...CYAN);
  doc.rect(7, 0, 2, PAGE_H, 'F');

  doc.setDrawColor(215, 230, 250);
  doc.setLineWidth(0.5);
  doc.circle(246, 105, 58, 'S');
  doc.circle(246, 105, 40, 'S');
  doc.setDrawColor(...ELECTRIC);
  doc.line(195, 105, 297, 105);

  drawBox(doc, 24, 30, 72, 9, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...ELECTRIC);
  doc.text('WIDE AREA NETWORK (WAN)', 60, 36, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(32);
  doc.setTextColor(...NAVY);
  doc.text('WAN - Connecter le Monde', 24, 58);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.setTextColor(...SLATE);
  drawWrappedText(
    doc,
    'Découvrez comment les réseaux étendus (Wide Area Networks) relient les villes, les pays et les continents à travers une infrastructure globale de communication optique, IP/MPLS et logicielle.',
    24,
    70,
    162,
    6
  );

  // Author Attribution Box
  drawBox(doc, 24, 98, 120, 15, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...SLATE);
  doc.text('Présenté par :', 29, 107.2);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...NAVY);
  doc.text('Ala Aydi', 53, 107.4);

  const coverCards = [
    { label: 'Programme du Cours', value: '10 Chapitres + Lab', w: 50 },
    { label: 'Couches Modèle OSI', value: 'Couches 1, 2 et 3 (IP/MPLS)', w: 54 },
    { label: 'Étude de Cas', value: 'Tunis / Paris / Dubaï / Cloud', w: 62 }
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

  doc.setDrawColor(...BORDER);
  doc.line(24, 182, PAGE_W - MARGIN, 182);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...NAVY);
  doc.text('Support Pédagogique Universitaire - Ala Aydi | Réseaux Informatiques', 24, 190);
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
    'Structure complète alignée avec les 10 chapitres et le simulateur du site'
  );

  CHAPTERS_META.forEach((ch, idx) => {
    const col = idx < 5 ? 0 : 1;
    const row = idx % 5;
    const x = MARGIN + col * 133;
    const y = 39 + row * 27.5;
    drawBox(doc, x, y, 128, 24, WHITE, BORDER);

    drawBox(doc, x + 4, y + 4.5, 11, 7.5, ICE_BG, ELECTRIC);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...ELECTRIC);
    doc.text(ch.number, x + 9.5, y + 9.7, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(...NAVY);
    doc.text(cleanText(ch.title), x + 19, y + 9.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...SLATE);
    drawWrappedText(doc, ch.subtitle, x + 19, y + 14.8, 105, 3.6);
  });

  drawBox(doc, MARGIN, 178, CONTENT_W, 11, ICE_BG, CYAN);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...NAVY);
  doc.text(
    'LAB (Page 13) : Simulateur Interactif de Topologie, Calcul de Chemin Dijkstra & Basculement Automatique WAN',
    PAGE_W / 2,
    185,
    { align: 'center' }
  );

  // =========================================================
  // PAGE 3: CHAPTER 1 - INTRODUCTION AUX RÉSEAUX WAN
  // =========================================================
  doc.addPage();
  const ch1 = CHAPTERS_META[0];
  drawPageChrome(doc, `Chapitre ${ch1.number} - ${ch1.title}`);
  drawSlideTitle(doc, ch1.title, ch1.subtitle);

  drawBox(doc, MARGIN, 38, 128, 44, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...ELECTRIC);
  doc.text('Définition & Objectifs du WAN', MARGIN + 5, 45.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...NAVY);
  drawWrappedText(doc, ch1.summary, MARGIN + 5, 51.5, 118, 4.3);

  drawBox(doc, MARGIN, 86, 128, 102, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...NAVY);
  doc.text('Vocabulaire & Concepts Clés', MARGIN + 5, 93.5);
  let yPos = 100;
  ch1.vocabulary.forEach((v) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(v.term), MARGIN + 5, yPos);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...SLATE);
    yPos = drawWrappedText(doc, v.definition, MARGIN + 5, yPos + 4, 118, 3.8) + 3.2;
  });

  drawBox(doc, MARGIN + 134, 38, 127, 68, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...NAVY);
  doc.text('Schéma : Interconnexion de LAN distants via un WAN', MARGIN + 139, 46);

  doc.setDrawColor(...ELECTRIC);
  doc.setLineWidth(0.7);
  doc.line(MARGIN + 170, 72, MARGIN + 225, 72);
  drawNodeBox(doc, MARGIN + 140, 60, 32, 24, 'LAN Site A', '10.10.0.0/16', ELECTRIC);
  drawNodeBox(doc, MARGIN + 183, 58, 29, 28, 'WAN', 'Opérateur FAI', CYAN);
  drawNodeBox(doc, MARGIN + 223, 60, 32, 24, 'LAN Site B', '10.20.0.0/16', ELECTRIC);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(...SLATE);
  doc.text(
    'Modèle OSI : Couche 1 (Physique) + Couche 2 (Liaison) + Couche 3 (IP/Routage)',
    MARGIN + 197.5,
    98,
    { align: 'center' }
  );

  drawBox(doc, MARGIN + 134, 110, 127, 78, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...NAVY);
  doc.text('Points Clés & Exemples Réels', MARGIN + 139, 118);
  yPos = 124.5;
  [
    ...ch1.keyTakeaways,
    'Exemples : réseaux bancaires, > 550 câbles sous-marins, réseaux académiques (RNU, GÉANT).'
  ].forEach((pt) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(...SLATE);
    yPos = drawWrappedText(doc, `- ${pt}`, MARGIN + 139, yPos, 117, 3.9) + 2;
  });

  // =========================================================
  // PAGE 4: CHAPTER 2 - LAN vs MAN vs WAN
  // =========================================================
  doc.addPage();
  const ch2 = CHAPTERS_META[1];
  drawPageChrome(doc, `Chapitre ${ch2.number} - ${ch2.title}`);
  drawSlideTitle(doc, ch2.title, ch2.subtitle);

  const colWidths = [44, 68, 70, 79];
  const tableX = MARGIN;
  let tableY = 40;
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

  drawBox(doc, MARGIN, 158, CONTENT_W, 30, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...ELECTRIC);
  doc.text('Synthèse d\'Ingénierie :', MARGIN + 5, 166);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...NAVY);
  drawWrappedText(
    doc,
    'Plus la distance augmente, plus la latence de propagation croît (~5 us/km dans la fibre) et plus le produit Bande Passante x Délai (BDP) et le coût OPEX par Mbps deviennent structurants. La mutualisation via MPLS ou SD-WAN répond à cette contrainte.',
    MARGIN + 5,
    172.5,
    CONTENT_W - 10,
    4.4
  );

  // =========================================================
  // PAGE 5: CHAPTER 3 - WAN ARCHITECTURE
  // =========================================================
  doc.addPage();
  const ch3 = CHAPTERS_META[2];
  drawPageChrome(doc, `Chapitre ${ch3.number} - ${ch3.title}`);
  drawSlideTitle(doc, ch3.title, ch3.subtitle);

  drawBox(doc, MARGIN, 38, CONTENT_W, 66, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...NAVY);
  doc.text('Chaîne Physique & Logique : du Domaine Client (CPE) au Cœur Opérateur (POP / ISP) & Cloud', MARGIN + 5, 45.5);

  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.6);
  doc.line(MARGIN + 132, 50, MARGIN + 132, 98);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.4);
  doc.setTextColor(185, 28, 28);
  doc.text('Point de Démarcation', MARGIN + 132, 101.5, { align: 'center' });

  doc.setDrawColor(...ELECTRIC);
  doc.setLineWidth(0.7);
  doc.line(MARGIN + 20, 72, MARGIN + 240, 72);

  drawNodeBox(doc, MARGIN + 6, 61, 28, 22, 'Siège LAN', '10.10.0.0/16', NAVY);
  drawNodeBox(doc, MARGIN + 38, 61, 26, 22, 'Switch', 'L2 / L3 QoS', SLATE);
  drawNodeBox(doc, MARGIN + 68, 61, 30, 22, 'Routeur DTE', 'CPE Client', ELECTRIC);
  drawNodeBox(doc, MARGIN + 102, 61, 27, 22, 'DCE / ETCD', 'ONT / Modem', CYAN);
  drawNodeBox(doc, MARGIN + 144, 61, 44, 22, 'POP & ISP', 'Boucle Locale -> Core', ELECTRIC);
  drawNodeBox(doc, MARGIN + 196, 52, 54, 18, 'Datacenter & Cloud', 'ERP / SaaS 100G', CYAN);
  drawNodeBox(doc, MARGIN + 196, 74, 54, 18, 'Succursales', 'Paris / Dubaï (5G+Fibre)', NAVY);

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
    doc.setFontSize(8.4);
    doc.setTextColor(...SLATE);
    drawWrappedText(doc, v.definition, bx + 5, by + 15, 118, 4.2);
  });

  // =========================================================
  // PAGE 6 & 7: CHAPTER 4 - WAN TECHNOLOGIES (SWITCHING + 8 TECH)
  // =========================================================
  doc.addPage();
  const ch4 = CHAPTERS_META[3];
  drawPageChrome(doc, `Chapitre ${ch4.number} - ${ch4.title} (1/2)`);
  drawSlideTitle(
    doc,
    `${ch4.title} (1/2)`,
    'Modes de commutation & technologies : Lignes Louées, MPLS, VPN et VPN IPsec'
  );

  // Switching modes banner matching website
  const modes = [
    { name: 'Commutation de Circuits', desc: 'RTC / RNIS : chemin dédié fixe, latence stable.' },
    { name: 'Commutation de Paquets', desc: 'IP / MPLS / Frame Relay : partage statistique.' },
    { name: 'Commutation de Cellules', desc: 'ATM : cellules fixes 53 octets pour QoS voix/vidéo.' }
  ];
  modes.forEach((m, i) => {
    const mx = MARGIN + i * 88;
    drawBox(doc, mx, 37, 84, 18, ICE_BG, ELECTRIC);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(m.name), mx + 3.5, 43.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...NAVY);
    drawWrappedText(doc, m.desc, mx + 3.5, 48.5, 77, 3.4);
  });

  WAN_TECHNOLOGIES.slice(0, 4).forEach((tech, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = MARGIN + col * 133;
    const by = 59 + row * 66;
    drawBox(doc, bx, by, 128, 62, WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(tech.name), bx + 5, by + 7.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...MUTED);
    let nextY = drawWrappedText(
      doc,
      `Débit : ${tech.throughput} | Latence : ${tech.latency}`,
      bx + 5,
      by + 12.2,
      118,
      3.3
    );

    doc.setFontSize(7.9);
    doc.setTextColor(...NAVY);
    nextY = drawWrappedText(doc, tech.definition, bx + 5, nextY + 1.5, 118, 3.6);
    doc.setTextColor(...SLATE);
    nextY = drawWrappedText(doc, `Principe : ${tech.principle}`, bx + 5, nextY + 1.5, 118, 3.5);
    doc.setTextColor(...ELECTRIC);
    drawWrappedText(
      doc,
      `+ ${tech.advantages[0]} | - ${tech.disadvantages[0]}`,
      bx + 5,
      nextY + 1.8,
      118,
      3.4
    );
  });

  doc.addPage();
  drawPageChrome(doc, `Chapitre ${ch4.number} - ${ch4.title} (2/2)`);
  drawSlideTitle(
    doc,
    `${ch4.title} (2/2)`,
    'SD-WAN, Metro Ethernet, Fibre Optique FTTO/DWDM et Satellite GEO/LEO'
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

  // Taxonomy strip matching site Chapter 5
  const protoGroups = [
    'Routage : OSPF (IGP) & BGP-4 (EGP)',
    'Transport : TCP (fiable) & UDP (temps réel)',
    'Forwarding & Sécurité : IP, MPLS, IPsec',
    'Encapsulation L2 : HDLC, PPP, PPPoE'
  ];
  protoGroups.forEach((grp, i) => {
    const gx = MARGIN + i * 66;
    drawBox(doc, gx, 37, 63, 10, ICE_BG, ELECTRIC);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.9);
    doc.setTextColor(...NAVY);
    doc.text(cleanText(grp), gx + 31.5, 43.2, { align: 'center' });
  });

  WAN_PROTOCOLS.forEach((proto, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = MARGIN + col * 133;
    const by = 51 + row * 35;
    drawBox(doc, bx, by, 128, 31.5, WHITE, BORDER);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...NAVY);
    doc.text(cleanText(proto.name), bx + 4, by + 6.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(`${proto.category} - ${proto.osiLayer}`), bx + 124, by + 6.5, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.7);
    doc.setTextColor(...SLATE);
    drawWrappedText(doc, `${proto.role} ${proto.mechanism}`, bx + 4, by + 12, 120, 3.6);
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
    const by = 40 + row * 74;
    drawBox(doc, bx, by, 84, 69, WHITE, BORDER);

    drawBox(doc, bx + 4, by + 5, 76, 7.5, ICE_BG, ELECTRIC);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(dev.osiLayer), bx + 42, by + 10, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    doc.setTextColor(...NAVY);
    drawWrappedText(doc, dev.name, bx + 4, by + 17.5, 76, 4.1);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...SLATE);
    const ny = drawWrappedText(doc, dev.description, bx + 4, by + 27.5, 76, 3.7);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...NAVY);
    drawWrappedText(doc, `Rôle WAN : ${dev.wanFunction}`, bx + 4, ny + 2, 76, 3.6);
  });

  // =========================================================
  // PAGE 10: CHAPTER 7 - WAN SECURITY
  // =========================================================
  doc.addPage();
  const ch7 = CHAPTERS_META[6];
  drawPageChrome(doc, `Chapitre ${ch7.number} - ${ch7.title}`);
  drawSlideTitle(doc, ch7.title, ch7.subtitle);

  drawBox(doc, MARGIN, 40, 128, 52, [254, 242, 242], [239, 68, 68]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(185, 28, 28);
  doc.text('Flux Non Sécurisé (En Clair)', MARGIN + 5, 48);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...NAVY);
  drawWrappedText(
    doc,
    'Siège Tunis ---> [ Paquet IP en clair : USER=admin / ERP lisible ] ---> Internet Public ---> Agence Paris. Risque critique d\'interception (sniffing) et d\'altération Man-in-the-Middle.',
    MARGIN + 5,
    56,
    118,
    4.4
  );

  drawBox(doc, MARGIN + 133, 40, 128, 52, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...ELECTRIC);
  doc.text('Flux Sécurisé (Tunnel IPsec IKEv2 + NGFW)', MARGIN + 138, 48);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...NAVY);
  drawWrappedText(
    doc,
    'Siège Tunis (NGFW) ===[ Tunnel ESP AES-256-GCM + SHA-256 ]===> Agence Paris (NGFW). Confidentialité, intégrité cryptographique et authentification mutuelle garanties.',
    MARGIN + 138,
    56,
    118,
    4.4
  );

  const secPillars = [
    {
      title: '1. Chiffrement (AES-256-GCM)',
      text: 'Rend les paquets illisibles lors du transit sur les infrastructures publiques ou mutualisées.'
    },
    {
      title: '2. Authentification (IKEv2 / X.509)',
      text: 'Vérifie l\'identité cryptographique des routeurs et succursales avant d\'ouvrir un tunnel.'
    },
    {
      title: '3. Pare-feux NGFW & ACL Zero-Trust',
      text: 'Filtrent les ports, inspectent les applications (DPI) et appliquent les politiques de moindre privilège.'
    },
    {
      title: '4. Protection Anti-DDoS',
      text: 'Absorbe les attaques volumétriques via Anycast BGP et centres de nettoyage (scrubbing) en amont.'
    }
  ];
  secPillars.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = MARGIN + col * 133;
    const by = 99 + row * 44;
    drawBox(doc, bx, by, 128, 39, WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(p.title), bx + 5, by + 9);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...SLATE);
    drawWrappedText(doc, p.text, bx + 5, by + 16, 118, 4.4);
  });

  // =========================================================
  // PAGE 11: CHAPTER 8 - ADVANTAGES, LIMITATIONS & CHALLENGES
  // =========================================================
  doc.addPage();
  const ch8 = CHAPTERS_META[7];
  drawPageChrome(doc, `Chapitre ${ch8.number} - ${ch8.title}`);
  drawSlideTitle(doc, ch8.title, ch8.subtitle);

  drawBox(doc, MARGIN, 39, 128, 92, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...ELECTRIC);
  doc.text('Apports Stratégiques du WAN', MARGIN + 6, 47);
  const advList = [
    'Connectivité globale unifiée entre filiales et continents.',
    'Partage centralisé des serveurs ERP, bases de données et sauvegardes.',
    'Scalabilité & élasticité rapide vers les services Cloud (SaaS / IaaS).',
    'Continuité d\'activité (PRA) par réplication inter-datacenters.'
  ];
  yPos = 55;
  advList.forEach((a) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    doc.setTextColor(...NAVY);
    yPos = drawWrappedText(doc, `+ ${a}`, MARGIN + 6, yPos, 116, 4.4) + 3.5;
  });

  drawBox(doc, MARGIN + 133, 39, 128, 92, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...NAVY);
  doc.text('Limites & Défis Techniques', MARGIN + 139, 47);
  const limList = [
    'Latence physique incompressible (~200 000 km/s dans la fibre) et gigue.',
    'Saturation de bande passante (beaucoup plus coûteuse qu\'en LAN).',
    'Coûts OPEX récurrents importants sur liaisons MPLS/FTTO dédiées.',
    'Risques cyber accrus (interception, DDoS) et coupures physiques de câbles.'
  ];
  yPos = 55;
  limList.forEach((l) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    doc.setTextColor(...SLATE);
    yPos = drawWrappedText(doc, `- ${l}`, MARGIN + 139, yPos, 116, 4.4) + 3.5;
  });

  // 4 technology trade-off comparison cards matching site Chapter 8
  const tradeoffs = [
    { name: 'Fibre Dédiée (FTTO)', stats: 'Débit 98/100 | OPEX 78/100 | SLA 99,99%' },
    { name: 'Backbone MPLS', stats: 'Débit 76/100 | OPEX 86/100 | Latence 15-75 ms' },
    { name: 'SD-WAN Hybride', stats: 'Débit 90/100 | OPEX 48/100 | Bascule < 1s' },
    { name: 'Satellite GEO', stats: 'Débit 34/100 | OPEX 68/100 | Latence ~600 ms' }
  ];
  tradeoffs.forEach((t, i) => {
    const tx = MARGIN + i * 66;
    drawBox(doc, tx, 138, 63, 46, i === 2 ? ICE_BG : WHITE, i === 2 ? ELECTRIC : BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...NAVY);
    doc.text(cleanText(t.name), tx + 4, 146);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...(i === 2 ? ELECTRIC : SLATE));
    drawWrappedText(doc, t.stats, tx + 4, 154, 55, 4.2);
  });

  // =========================================================
  // PAGE 12: CHAPTER 9 - REAL-WORLD CASE STUDY
  // =========================================================
  doc.addPage();
  const ch9 = CHAPTERS_META[8];
  drawPageChrome(doc, `Chapitre ${ch9.number} - ${ch9.title}`);
  drawSlideTitle(doc, ch9.title, ch9.subtitle);

  drawBox(doc, MARGIN, 38, CONTENT_W, 64, WHITE, BORDER);
  doc.setDrawColor(...ELECTRIC);
  doc.setLineWidth(0.7);
  doc.line(MARGIN + 52, 70, MARGIN + 115, 55);
  doc.line(MARGIN + 52, 70, MARGIN + 115, 86);
  doc.line(MARGIN + 160, 55, MARGIN + 205, 70);
  doc.line(MARGIN + 160, 86, MARGIN + 205, 70);

  drawNodeBox(doc, MARGIN + 10, 58, 44, 24, 'Siège Tunis', '10.10.0.0/16', ELECTRIC);
  drawNodeBox(doc, MARGIN + 112, 44, 48, 22, 'Agence Paris', '10.20.0.0/16', ELECTRIC);
  drawNodeBox(doc, MARGIN + 112, 75, 48, 22, 'Agence Dubaï', '10.30.0.0/16', ELECTRIC);
  drawNodeBox(doc, MARGIN + 202, 58, 48, 24, 'Cloud DC Europe', '172.31.100.0/24', CYAN);

  const scenarios = [
    {
      title: 'Scénario 1 : ERP Cloud depuis Paris (11 ms)',
      desc: 'Local Breakout IPsec IKEv2 direct de Paris vers le Cloud DC sans remonter par le siège de Tunis.'
    },
    {
      title: 'Scénario 2 : VoIP & AD Tunis <-> Dubaï (50 ms)',
      desc: 'Trafic UDP marqué DSCP EF acheminé sur la fibre primaire MPLS avec gigue minimale.'
    },
    {
      title: 'Scénario 3 : Coupure Fibre & Failover SD-WAN (74 ms)',
      desc: 'Basculement automatique en 380 ms via le transit Europe + secours 5G sans perte de session IPsec.'
    }
  ];
  scenarios.forEach((sc, idx) => {
    const sx = MARGIN + idx * 88;
    drawBox(doc, sx, 108, 84, 78, idx === 0 ? ICE_BG : WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...ELECTRIC);
    drawWrappedText(doc, sc.title, sx + 4, 116, 76, 4.1);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...NAVY);
    drawWrappedText(doc, sc.desc, sx + 4, 130, 76, 4.3);
  });

  // =========================================================
  // PAGE 13: LAB - INTERACTIVE WAN SIMULATOR
  // =========================================================
  doc.addPage();
  drawPageChrome(doc, 'Laboratoire Interactif - Simulateur WAN');
  drawSlideTitle(
    doc,
    'Simulateur de Topologie & Routage Dynamique',
    'Calcul de chemin optimal (Dijkstra) et tolérance aux pannes (mesures pédagogiques simulées)'
  );

  // Left: Vector copy of the 7-node simulator topology
  drawBox(doc, MARGIN, 38, 166, 130, WHITE, BORDER);
  const scaleX = (x: number) => MARGIN + 6 + (x / 880) * 154;
  const scaleY = (y: number) => 42 + (y / 420) * 120;

  const optimal = findOptimalRoute('tunis-hq', 'cloud-dc');
  const optimalHopIds = new Set(optimal.hops.map((h) => h.id));

  SIM_LINKS.forEach((link) => {
    const n1 = SIM_NODES.find((n) => n.id === link.from);
    const n2 = SIM_NODES.find((n) => n.id === link.to);
    if (!n1 || !n2) return;
    const isOpt = optimalHopIds.has(link.id);
    doc.setDrawColor(...(isOpt ? ELECTRIC : BORDER));
    doc.setLineWidth(isOpt ? 0.9 : 0.4);
    doc.line(scaleX(n1.x), scaleY(n1.y), scaleX(n2.x), scaleY(n2.y));
  });

  SIM_NODES.forEach((n) => {
    const nx = scaleX(n.x) - 13;
    const ny = scaleY(n.y) - 6.5;
    drawNodeBox(
      doc,
      nx,
      ny,
      26,
      13,
      n.shortLabel,
      n.ip,
      n.id === 'tunis-hq' ? ELECTRIC : n.id === 'cloud-dc' ? CYAN : NAVY
    );
  });

  // Right: Simulation Results & Educational Note
  const failover = findOptimalRoute('tunis-hq', 'cloud-dc', new Set(['l2']));

  drawBox(doc, MARGIN + 172, 38, 89, 58, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...ELECTRIC);
  doc.text('Chemin Nominal (Tunis -> Cloud)', MARGIN + 177, 46);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...NAVY);
  drawWrappedText(
    doc,
    `Route : ${optimal.pathNodes.map((n) => n.shortLabel).join(' -> ')}\nSauts : ${optimal.hops.length} | Latence simulée : ${optimal.totalLatencyMs} ms\nChiffrement IPsec : Actif bout-en-bout`,
    MARGIN + 177,
    54,
    79,
    4.5
  );

  drawBox(doc, MARGIN + 172, 102, 89, 66, WHITE, BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...NAVY);
  doc.text('Repli en cas de Coupure Fibre', MARGIN + 177, 110);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...SLATE);
  drawWrappedText(
    doc,
    `Si le câble sous-marin direct (PE-TUN-01 <-> P-MED-CORE) est coupé, le routage bascule automatiquement :\n${failover.pathNodes.map((n) => n.shortLabel).join(' -> ')}\nLatence simulée de secours : ${failover.totalLatencyMs} ms`,
    MARGIN + 177,
    118,
    79,
    4.4
  );

  drawBox(doc, MARGIN, 173, CONTENT_W, 14, [255, 251, 235], [245, 158, 11]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(146, 64, 14);
  doc.text(
    'Note pédagogique : les adresses IP, débits et latences affichés dans le simulateur sont des exemples éducatifs illustratifs.',
    PAGE_W / 2,
    181.5,
    { align: 'center' }
  );

  // =========================================================
  // PAGE 14: CHAPTER 10 - CONCLUSION
  // =========================================================
  doc.addPage();
  const ch10 = CHAPTERS_META[9];
  drawPageChrome(doc, `Chapitre ${ch10.number} - ${ch10.title}`);
  drawSlideTitle(doc, ch10.title, ch10.subtitle);

  // 4-era historical timeline matching ConclusionChapter.tsx
  const eras = [
    { era: '1980 - 1995', title: 'Circuits Dédiés', detail: 'RTC, RNIS, X.25 et lignes louées T1/E1.' },
    { era: '1995 - 2010', title: 'Paquets & Cellules', detail: 'Frame Relay, ATM (53 octets) et IP/MPLS.' },
    { era: '2010 - 2022', title: 'Fibre & SD-WAN', detail: 'Fibre FTTO/DWDM, IPsec automatisé et pilotage applicatif.' },
    { era: 'Aujourd\'hui', title: 'SASE & LEO', detail: 'Convergence Zero-Trust Cloud et satellites orbite basse.' }
  ];
  eras.forEach((e, i) => {
    const ex = MARGIN + i * 66;
    drawBox(doc, ex, 39, 63, 36, WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...ELECTRIC);
    doc.text(cleanText(e.era), ex + 4, 46.5);
    doc.setFontSize(9);
    doc.setTextColor(...NAVY);
    doc.text(cleanText(e.title), ex + 4, 53);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...SLATE);
    drawWrappedText(doc, e.detail, ex + 4, 59, 55, 3.6);
  });

  drawBox(doc, MARGIN, 81, CONTENT_W, 28, ICE_BG, ELECTRIC);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...NAVY);
  doc.text('Synthèse Académique', MARGIN + 6, 89);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...SLATE);
  drawWrappedText(doc, ch10.summary, MARGIN + 6, 95.5, CONTENT_W - 12, 4.4);

  ch10.keyTakeaways.forEach((pt, idx) => {
    const by = 114 + idx * 21;
    drawBox(doc, MARGIN, by, CONTENT_W, 18, WHITE, BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...ELECTRIC);
    doc.text(`Point Clé 0${idx + 1}`, MARGIN + 6, by + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...NAVY);
    drawWrappedText(doc, pt, MARGIN + 35, by + 8, CONTENT_W - 42, 4.2);
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...ELECTRIC);
  doc.text(
    'Fin du support de présentation - Présenté par Ala Aydi | WAN EXPERIENCE 3D',
    PAGE_W / 2,
    185,
    { align: 'center' }
  );

  // =========================================================
  // PAGE NUMBERS ON ALL CONTENT PAGES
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
        'Support autonome de cours universitaire - Présenté par Ala Aydi (WAN)',
        MARGIN,
        PAGE_H - 8.5
      );
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...NAVY);
      doc.text(`Page ${p} / ${totalPages}`, PAGE_W - MARGIN, PAGE_H - 8.5, { align: 'right' });
    }
  }

  if (triggerDownload) {
    doc.save('WAN-Experience-3D-Ala-Aydi.pdf');
  }
  return doc;
}
