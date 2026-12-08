import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  FileDown,
  Layers,
  List,
  Minimize2
} from 'lucide-react';
import { PRESENTATION_SLIDES, PresentationSlide } from '../../data/slides';
import { LAN_MAN_WAN_TABLE } from '../../data/networkData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PresentationModeProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
}

const SlideDiagram: React.FC<{ type?: PresentationSlide['diagramType'] }> = ({ type }) => {
  if (!type) return null;

  return (
    <div className="h-full rounded-2xl bg-gradient-to-br from-[#F1F6FC] to-white border border-[#0066FF]/15 p-5 flex flex-col justify-center">
      {type === 'global-wan' && (
        <svg viewBox="0 0 380 230" className="w-full h-auto">
          <path d="M 75 115 Q 190 30 305 115" fill="none" stroke="#0066FF" strokeWidth="2.5" strokeDasharray="5 4" />
          <path d="M 75 115 Q 190 200 305 115" fill="none" stroke="#06B6D4" strokeWidth="2.5" />
          <motion.circle
            r="5.5"
            fill="#0066FF"
            animate={{ cx: [75, 190, 305], cy: [115, 72, 115] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <rect x="20" y="85" width="75" height="60" rx="10" fill="#FFFFFF" stroke="#0066FF" strokeWidth="2" />
          <text x="57.5" y="112" textAnchor="middle" fill="#0B1D3F" fontSize="11" fontWeight="700">LAN A</text>
          <text x="57.5" y="128" textAnchor="middle" fill="#0066FF" fontSize="9">Siège</text>

          <ellipse cx="190" cy="115" rx="54" ry="34" fill="#EFF6FF" stroke="#0066FF" strokeWidth="2" />
          <text x="190" y="112" textAnchor="middle" fill="#0B1D3F" fontSize="11.5" fontWeight="700">WAN</text>
          <text x="190" y="127" textAnchor="middle" fill="#334E7B" fontSize="9">Opérateurs FAI</text>

          <rect x="285" y="85" width="75" height="60" rx="10" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="2" />
          <text x="322.5" y="112" textAnchor="middle" fill="#0B1D3F" fontSize="11" fontWeight="700">LAN B</text>
          <text x="322.5" y="128" textAnchor="middle" fill="#0891B2" fontSize="9">Agence / Cloud</text>
        </svg>
      )}

      {type === 'cpe-pop' && (
        <svg viewBox="0 0 380 230" className="w-full h-auto">
          <line x1="168" y1="25" x2="168" y2="205" stroke="#EF4444" strokeWidth="2" strokeDasharray="4 4" />
          <text x="168" y="218" textAnchor="middle" fill="#DC2626" fontSize="9" fontWeight="700">Point de Démarcation</text>
          <line x1="65" y1="115" x2="315" y2="115" stroke="#0066FF" strokeWidth="2.5" />
          <motion.circle
            r="5"
            fill="#06B6D4"
            animate={{ cx: [65, 315] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
            cy="115"
          />
          <rect x="18" y="88" width="66" height="54" rx="8" fill="#FFFFFF" stroke="#0066FF" strokeWidth="1.8" />
          <text x="51" y="112" textAnchor="middle" fill="#0B1D3F" fontSize="10" fontWeight="700">DTE</text>
          <text x="51" y="126" textAnchor="middle" fill="#334E7B" fontSize="8.5">Routeur CPE</text>

          <rect x="100" y="88" width="58" height="54" rx="8" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="1.8" />
          <text x="129" y="112" textAnchor="middle" fill="#0B1D3F" fontSize="10" fontWeight="700">DCE</text>
          <text x="129" y="126" textAnchor="middle" fill="#0891B2" fontSize="8.5">ONT/Modem</text>

          <ellipse cx="240" cy="115" rx="46" ry="30" fill="#EFF6FF" stroke="#0066FF" strokeWidth="1.8" />
          <text x="240" y="113" textAnchor="middle" fill="#0B1D3F" fontSize="10" fontWeight="700">POP / CO</text>
          <text x="240" y="126" textAnchor="middle" fill="#0066FF" fontSize="8.5">Cœur ISP</text>

          <rect x="304" y="88" width="62" height="54" rx="8" fill="#FFFFFF" stroke="#1E3F7D" strokeWidth="1.8" />
          <text x="335" y="112" textAnchor="middle" fill="#0B1D3F" fontSize="10" fontWeight="700">Distants</text>
          <text x="335" y="126" textAnchor="middle" fill="#334E7B" fontSize="8.5">Cloud / Sites</text>
        </svg>
      )}

      {(type === 'switching' || type === 'protocols' || type === 'devices' || type === 'security' || type === 'lan-man-wan') && (
        <div className="space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#0066FF]">
            {type === 'switching' && 'Pipeline de Commutation & Transport'}
            {type === 'protocols' && 'Pile Protocolaire WAN'}
            {type === 'devices' && 'Chaîne Matérielle Bout-en-Bout'}
            {type === 'security' && 'Encapsulation Chiffrée IPsec'}
            {type === 'lan-man-wan' && 'Échelles Géographiques'}
          </div>
          {[
            type === 'protocols'
              ? ['L4 Transport : TCP (fiable) / UDP (temps réel)', 'L3 Routage : OSPF (IGP) • BGP-4 (Inter-AS)', 'L2,5 & L3 : MPLS (Labels) • IPsec (ESP)', 'L2 Liaison : PPP (LCP/CHAP) • HDLC • PPPoE']
              : type === 'security'
              ? ['1. Authentification IKEv2 (Certificats X.509)', '2. Chiffrement IPsec ESP (AES-256-GCM)', '3. Filtrage Pare-feu NGFW & ACL Zero-Trust', '4. Scrubbing Anti-DDoS Anycast BGP']
              : type === 'devices'
              ? ['Switch Couche 3 (Agrégation LAN)', 'Pare-feu NGFW (Inspection & VPN)', 'Routeur CPE & Transceiver SFP+ Optique', 'DCE (ONT / CSU-DSU) & Terminal Satellite']
              : ['Circuits Dédiés : E1 (2,048 Mbps) / T1 (1,544 Mbps)', 'Commutation Paquets : Frame Relay & IP/MPLS', 'Fibre Optique DWDM & Metro Ethernet (10-400G)', 'SD-WAN Hybride (Fibre + 5G) & Satellite LEO']
          ][0].map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="px-4 py-3 rounded-xl bg-white border border-[#0066FF]/15 text-xs font-semibold text-[#0B1D3F] shadow-2xs flex items-center gap-3"
            >
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#0066FF]/10 text-[#0066FF]">
                0{idx + 1}
              </span>
              <span>{item}</span>
            </motion.div>
          ))}
        </div>
      )}

      {type === 'case-study' && (
        <svg viewBox="0 0 380 230" className="w-full h-auto">
          <line x1="80" y1="115" x2="220" y2="55" stroke="#0066FF" strokeWidth="2.2" />
          <line x1="80" y1="115" x2="220" y2="175" stroke="#0066FF" strokeWidth="2.2" />
          <line x1="220" y1="55" x2="315" y2="115" stroke="#06B6D4" strokeWidth="2.2" />
          <line x1="220" y1="175" x2="315" y2="115" stroke="#06B6D4" strokeWidth="2.2" />
          <motion.circle
            r="5.5"
            fill="#0066FF"
            animate={{ cx: [80, 220, 315], cy: [115, 55, 115] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <rect x="20" y="90" width="84" height="50" rx="8" fill="#FFFFFF" stroke="#0066FF" strokeWidth="2" />
          <text x="62" y="114" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">Tunis HQ</text>
          <text x="62" y="128" textAnchor="middle" fill="#0066FF" fontSize="8.5">10.10.0.0/16</text>

          <rect x="176" y="30" width="84" height="48" rx="8" fill="#FFFFFF" stroke="#0066FF" strokeWidth="1.8" />
          <text x="218" y="53" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">Paris</text>
          <text x="218" y="67" textAnchor="middle" fill="#0066FF" fontSize="8.5">10.20.0.0/16</text>

          <rect x="176" y="152" width="84" height="48" rx="8" fill="#FFFFFF" stroke="#0066FF" strokeWidth="1.8" />
          <text x="218" y="175" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">Dubaï</text>
          <text x="218" y="189" textAnchor="middle" fill="#0066FF" fontSize="8.5">10.30.0.0/16</text>

          <rect x="282" y="90" width="84" height="50" rx="8" fill="#ECFEFF" stroke="#06B6D4" strokeWidth="2" />
          <text x="324" y="114" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">Cloud DC</text>
          <text x="324" y="128" textAnchor="middle" fill="#0891B2" fontSize="8.5">ERP / SaaS</text>
        </svg>
      )}
    </div>
  );
};

export const PresentationMode: React.FC<PresentationModeProps> = ({
  isOpen,
  onClose,
  onDownloadPdf
}) => {
  const [index, setIndex] = useState(0);
  const [chapterMenuOpen, setChapterMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const total = PRESENTATION_SLIDES.length;
  const slide = PRESENTATION_SLIDES[index];

  const nextSlide = useCallback(() => {
    setIndex((i) => Math.min(total - 1, i + 1));
  }, [total]);

  const prevSlide = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, nextSlide, prevSlide, onClose]);

  if (!isOpen) return null;

  const progressPct = ((index + 1) / total) * 100;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#FAFBFD] flex flex-col select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Mode Présentation WAN"
    >
      {/* Minimal Presenter Header */}
      <div className="h-14 px-5 sm:px-8 border-b border-[#0B1D3F]/10 bg-white flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#0066FF]/10 text-[#0066FF]">
            {slide.chapterNumber === '00'
              ? 'INTRO'
              : slide.chapterNumber === 'LAB'
              ? 'LAB'
              : `CH. ${slide.chapterNumber}`}
          </span>
          <span className="font-display font-semibold text-sm text-[#0B1D3F] truncate">
            {slide.chapterTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setChapterMenuOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0B1D3F]/12 text-xs font-semibold text-[#334E7B] hover:bg-[#F1F6FC]"
          >
            <List className="w-3.5 h-3.5 text-[#0066FF]" />
            <span className="hidden sm:inline">Diapositives</span>
          </button>

          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0066FF]/25 bg-[#F1F6FC] text-xs font-semibold text-[#0066FF] hover:bg-[#E2EEFD]"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">PDF</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1D3F] text-white text-xs font-semibold hover:bg-[#132C5E]"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Quitter (Échap)</span>
          </button>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="h-1 w-full bg-[#E2E8F0]">
        <div
          className="h-full bg-gradient-to-r from-[#0066FF] to-[#06B6D4] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Slide Stage */}
      <div className="relative flex-1 overflow-y-auto flex items-center justify-center p-5 sm:p-10 blueprint-grid">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-6xl bg-white rounded-3xl border border-[#0B1D3F]/12 shadow-xl p-7 sm:p-12"
          >
            {/* Cover Slide Layout */}
            {slide.layout === 'cover' ? (
              <div className="py-8 sm:py-12 space-y-6">
                <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1F6FC] border border-[#0066FF]/20 text-xs font-semibold text-[#0066FF]">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Wide Area Network • Exposé Universitaire</span>
                  <span className="text-[#0B1D3F]/25">|</span>
                  <span className="text-[#0B1D3F]">Ala Aydi</span>
                </div>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0B1D3F] leading-tight">
                  {slide.slideTitle}
                </h1>
                <p className="text-lg sm:text-xl text-[#334E7B] max-w-3xl leading-relaxed">
                  {slide.subtitle}
                </p>
                <div className="pt-6 border-t border-[#0B1D3F]/10 grid sm:grid-cols-3 gap-4">
                  {slide.bullets.map((b) => (
                    <div
                      key={b}
                      className="p-4 rounded-xl bg-[#FAFBFD] border border-[#0B1D3F]/8 text-xs sm:text-sm text-[#1E3F7D] font-medium"
                    >
                      {b}
                    </div>
                  ))}
                </div>
              </div>
            ) : slide.layout === 'toc' ? (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#0B1D3F]">
                    {slide.slideTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5B7093] mt-1">{slide.subtitle}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {slide.bullets.map((item, i) => (
                    <div
                      key={item}
                      className="px-4 py-3 rounded-xl bg-[#FAFBFD] border border-[#0B1D3F]/10 text-sm font-medium text-[#0B1D3F] flex items-center gap-3"
                    >
                      <span className="font-mono text-xs font-bold text-[#0066FF]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item.replace(/^\d+\s*—\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : slide.layout === 'table' ? (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D3F]">
                    {slide.slideTitle}
                  </h2>
                  <p className="text-sm text-[#5B7093] mt-1">{slide.subtitle}</p>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#0B1D3F]/12">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#0B1D3F] text-white">
                        <th className="py-3 px-4">Critère</th>
                        <th className="py-3 px-4">LAN</th>
                        <th className="py-3 px-4">MAN</th>
                        <th className="py-3 px-4 bg-[#0066FF]">WAN</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0B1D3F]/10">
                      {LAN_MAN_WAN_TABLE.map((row) => (
                        <tr key={row.criterion}>
                          <td className="py-2.5 px-4 font-semibold text-[#0B1D3F]">{row.criterion}</td>
                          <td className="py-2.5 px-4 text-[#334E7B]">{row.lan}</td>
                          <td className="py-2.5 px-4 text-[#334E7B]">{row.man}</td>
                          <td className="py-2.5 px-4 font-medium text-[#0B1D3F] bg-[#F1F6FC]/60">
                            {row.wan}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className={slide.diagramType ? 'lg:col-span-7 space-y-5' : 'lg:col-span-12 space-y-5'}>
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1D3F] leading-tight">
                      {slide.slideTitle}
                    </h2>
                    <p className="mt-1.5 text-sm sm:text-base text-[#0066FF] font-medium">
                      {slide.subtitle}
                    </p>
                  </div>

                  <ul className="space-y-3.5">
                    {slide.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#1E3F7D] leading-relaxed"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#0066FF] shrink-0 mt-2.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {slide.highlightBox && (
                    <div className="p-4 rounded-xl bg-[#F1F6FC] border-l-4 border-[#0066FF]">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                        {slide.highlightBox.label}
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[#0B1D3F] leading-relaxed">
                        {slide.highlightBox.content}
                      </p>
                    </div>
                  )}

                  {slide.metrics && (
                    <div className="grid grid-cols-3 gap-3 pt-2">
                      {slide.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#0B1D3F]/10"
                        >
                          <div className="text-[11px] text-[#5B7093]">{m.label}</div>
                          <div className="font-display font-bold text-base sm:text-lg text-[#0066FF] mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {slide.diagramType && (
                  <div className="lg:col-span-5">
                    <SlideDiagram type={slide.diagramType} />
                  </div>
                )}
              </div>
            )}

            {/* Slide Footer */}
            <div className="mt-8 pt-4 border-t border-[#0B1D3F]/8 flex items-center justify-between text-xs text-[#5B7093]">
              <span>{slide.footerNote} • Présenté par Ala Aydi</span>
              <span className="font-mono font-semibold text-[#0B1D3F]">
                Slide {index + 1} / {total}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Index Popover */}
        {chapterMenuOpen && (
          <div className="absolute top-4 right-5 w-80 max-h-[75vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#0B1D3F]/12 p-3 space-y-1 z-20">
            <div className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5B7093]">
              Accès rapide aux diapositives
            </div>
            {PRESENTATION_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setIndex(i);
                  setChapterMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center gap-2.5 ${
                  i === index
                    ? 'bg-[#0066FF] text-white font-semibold'
                    : 'text-[#0B1D3F] hover:bg-[#F1F6FC]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-80">{i + 1}.</span>
                <span className="truncate">{s.slideTitle}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Controls Bar */}
      <div className="h-16 px-5 sm:px-8 bg-white border-t border-[#0B1D3F]/10 flex items-center justify-between">
        <div className="hidden sm:flex items-center gap-3 text-xs text-[#5B7093]">
          <span>Raccourcis :</span>
          <kbd className="px-2 py-0.5 rounded bg-[#F1F6FC] border border-[#0B1D3F]/10 font-mono text-[11px] text-[#0B1D3F]">
            ←
          </kbd>
          <kbd className="px-2 py-0.5 rounded bg-[#F1F6FC] border border-[#0B1D3F]/10 font-mono text-[11px] text-[#0B1D3F]">
            → / Espace
          </kbd>
          <kbd className="px-2 py-0.5 rounded bg-[#F1F6FC] border border-[#0B1D3F]/10 font-mono text-[11px] text-[#0B1D3F]">
            Échap
          </kbd>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <button
            type="button"
            onClick={prevSlide}
            disabled={index === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#0B1D3F]/15 text-xs font-semibold text-[#0B1D3F] hover:bg-[#F1F6FC] disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
            Précédent
          </button>

          <span className="font-mono text-xs font-bold text-[#0B1D3F] px-2">
            {index + 1} / {total}
          </span>

          <button
            type="button"
            onClick={nextSlide}
            disabled={index === total - 1}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-semibold disabled:opacity-40"
          >
            Suivant
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
