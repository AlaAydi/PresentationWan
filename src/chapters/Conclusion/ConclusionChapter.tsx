import React from 'react';
import { FileDown, Play, Presentation } from 'lucide-react';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';

interface ConclusionChapterProps {
  onGoToSimulator: () => void;
  onOpenPresentation: () => void;
  onDownloadPdf: () => void;
}

export const ConclusionChapter: React.FC<ConclusionChapterProps> = ({
  onGoToSimulator,
  onOpenPresentation,
  onDownloadPdf
}) => {
  const meta = CHAPTERS_META[9];

  const timeline = [
    {
      era: '1980 – 1995',
      title: 'Circuits Dédiés & Commutés',
      detail: 'RTC, RNIS, X.25 et lignes louées T1/E1 point-à-point.'
    },
    {
      era: '1995 – 2010',
      title: 'Paquets & Cellules Opérateurs',
      detail: 'Frame Relay, ATM (53 octets), puis généralisation d’IP/MPLS.'
    },
    {
      era: '2010 – 2022',
      title: 'Fibre Optique & SD-WAN',
      detail: 'Fibre FTTO/DWDM, tunnels IPsec automatisés et pilotage applicatif.'
    },
    {
      era: 'Aujourd’hui',
      title: 'SASE & Constellations LEO',
      detail: 'Convergence Zero-Trust dans le Cloud et couverture spatiale faible latence.'
    }
  ];

  return (
    <ChapterSection meta={meta} alternateBg>
      {/* Historical Evolution Strip */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {timeline.map((step, idx) => (
          <div
            key={step.era}
            className="p-5 rounded-xl bg-white border border-[#0B1D3F]/10 shadow-card-subtle relative"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs font-semibold text-[#0066FF] bg-[#0066FF]/10 px-2.5 py-0.5 rounded">
                {step.era}
              </span>
              <span className="font-mono text-xs text-[#94A3B8]">0{idx + 1}</span>
            </div>
            <h3 className="font-display font-bold text-sm text-[#0B1D3F]">{step.title}</h3>
            <p className="mt-1.5 text-xs text-[#334E7B] leading-relaxed">{step.detail}</p>
          </div>
        ))}
      </div>

      {/* Executive Summary Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0B1D3F] via-[#132C5E] to-[#0052CC] text-white p-8 sm:p-10 shadow-xl">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-cyan-300">
              Synthèse Finale du Cours
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Le WAN : Système Nerveux de l’Économie Numérique Mondiale
            </h3>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Sans réseaux étendus, chaque entreprise, université et datacenter resterait un îlot isolé. Maîtriser le WAN implique de relier la physique des supports optiques/radio, l’architecture CPE/POP, les protocoles de routage mondial (OSPF, BGP, MPLS) et la sécurité cryptographique (IPsec, SASE).
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={onGoToSimulator}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#06B6D4] hover:bg-[#0891B2] text-white font-semibold text-sm transition-all"
            >
              <Play className="w-4 h-4" />
              Passer au Simulateur Interactif WAN
            </button>
            <button
              type="button"
              onClick={onOpenPresentation}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#0B1D3F] hover:bg-[#F1F6FC] font-semibold text-sm transition-all"
            >
              <Presentation className="w-4 h-4 text-[#0066FF]" />
              Lancer le Mode Présentation (Plein Écran)
            </button>
            <button
              type="button"
              onClick={onDownloadPdf}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm transition-all"
            >
              <FileDown className="w-4 h-4 text-cyan-300" />
              Download Presentation PDF
            </button>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
