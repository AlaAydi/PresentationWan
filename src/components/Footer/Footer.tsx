import React from 'react';
import { FileDown, Globe2, Presentation, Printer } from 'lucide-react';

interface FooterProps {
  onOpenPresentation: () => void;
  onDownloadPdf: () => void;
  onPrintView: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPresentation,
  onDownloadPdf,
  onPrintView
}) => {
  return (
    <footer className="no-print bg-[#F1F6FC] border-t border-[#0B1D3F]/10 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0066FF] to-[#06B6D4] flex items-center justify-center text-white">
                <Globe2 className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-base text-[#0B1D3F]">
                WAN EXPERIENCE 3D — Cours Universitaire Réseaux
              </span>
            </div>
            <p className="mt-3 text-sm text-[#334E7B] leading-relaxed">
              Plateforme pédagogique interactive dédiée à l’étude des réseaux étendus (Wide Area Networks) : architecture physique, protocoles de routage et de liaison, sécurité cryptographique, simulation multi-sites et support PDF autonome.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenPresentation}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#0B1D3F]/14 hover:bg-[#FAFBFD] text-xs font-semibold text-[#0B1D3F] transition-all"
            >
              <Presentation className="w-4 h-4 text-[#0066FF]" />
              Lancer les Slides
            </button>
            <button
              type="button"
              onClick={onPrintView}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#0B1D3F]/14 hover:bg-[#FAFBFD] text-xs font-semibold text-[#0B1D3F] transition-all"
            >
              <Printer className="w-4 h-4 text-[#06B6D4]" />
              Version Imprimable
            </button>
            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-xs font-semibold text-white shadow-electric transition-all"
            >
              <FileDown className="w-4 h-4" />
              Download Presentation PDF
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#0B1D3F]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5B7093]">
          <span>
            Présenté par <strong className="text-[#0B1D3F]">Ala Aydi</strong> • Module Réseaux &amp; Télécommunications
          </span>
          <span>Les mesures affichées dans le simulateur sont des valeurs pédagogiques illustratives.</span>
        </div>
      </div>
    </footer>
  );
};
