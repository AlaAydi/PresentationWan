import React, { useState } from 'react';
import { BookOpen, FileDown, Globe2, ListTree, Play, Presentation, X } from 'lucide-react';
import { CHAPTERS_META } from '../../data/chapters';

interface NavbarProps {
  progress: number;
  activeId: string;
  onOpenPresentation: () => void;
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  activeId,
  onOpenPresentation,
  onDownloadPdf,
  isGeneratingPdf
}) => {
  const [tocOpen, setTocOpen] = useState(false);

  const scrollTo = (id: string) => {
    setTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="no-print fixed top-0 inset-x-0 z-40 transition-all duration-300">
        <div className="bg-white/85 backdrop-blur-md border-b border-[#0B1D3F]/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => scrollTo('hero')}
              className="flex items-center gap-3 text-left group"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0066FF] to-[#06B6D4] flex items-center justify-center text-white shadow-sm">
                <Globe2 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-sm sm:text-base text-[#0B1D3F] tracking-tight leading-none">
                  WAN EXPERIENCE 3D
                </div>
                <div className="text-[11px] font-medium text-[#5B7093] mt-0.5">
                  Présenté par Ala Aydi • Cours Réseaux Étendus
                </div>
              </div>
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollTo('chapitre-1')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeId.startsWith('chapitre-')
                    ? 'bg-[#0066FF]/10 text-[#0066FF]'
                    : 'text-[#334E7B] hover:text-[#0B1D3F] hover:bg-[#0B1D3F]/5'
                }`}
              >
                Cours (10 Chapitres)
              </button>
              <button
                type="button"
                onClick={() => scrollTo('simulateur-wan')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  activeId === 'simulateur-wan'
                    ? 'bg-[#0066FF]/10 text-[#0066FF]'
                    : 'text-[#334E7B] hover:text-[#0B1D3F] hover:bg-[#0B1D3F]/5'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                Simulateur
              </button>
              <button
                type="button"
                onClick={() => setTocOpen((v) => !v)}
                className="px-3 py-1.5 rounded-md text-xs font-medium text-[#334E7B] hover:text-[#0B1D3F] hover:bg-[#0B1D3F]/5 transition-colors flex items-center gap-1.5"
              >
                <ListTree className="w-3.5 h-3.5" />
                Sommaire
              </button>
            </nav>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => setTocOpen((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#0B1D3F]/12 text-xs font-medium text-[#0B1D3F] bg-white hover:bg-[#F1F6FC]"
                aria-label="Ouvrir le sommaire"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#0066FF]" />
                <span className="hidden sm:inline">Chapitres</span>
              </button>

              <button
                type="button"
                onClick={onOpenPresentation}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0B1D3F]/14 bg-white hover:bg-[#F1F6FC] text-[#0B1D3F] text-xs font-semibold transition-all"
              >
                <Presentation className="w-3.5 h-3.5 text-[#0066FF]" />
                <span className="hidden sm:inline">Mode Présentation</span>
                <span className="sm:hidden">Slides</span>
              </button>

              <button
                type="button"
                onClick={onDownloadPdf}
                disabled={isGeneratingPdf}
                title="Download Presentation PDF"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 text-white text-xs font-semibold shadow-electric transition-all"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span className="hidden md:inline">
                  {isGeneratingPdf ? 'Génération PDF...' : 'Télécharger le PDF'}
                </span>
                <span className="md:hidden">PDF</span>
              </button>
            </div>
          </div>

          {/* Scroll Progress Bar */}
          <div className="h-[2px] w-full bg-[#0B1D3F]/6">
            <div
              className="h-full bg-gradient-to-r from-[#0066FF] to-[#06B6D4] transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Interactive Table of Contents Drawer */}
      {tocOpen && (
        <div className="no-print fixed inset-0 z-50 flex justify-end bg-[#0B1D3F]/20 backdrop-blur-xs">
          <div
            className="fixed inset-0"
            onClick={() => setTocOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-[#0B1D3F]/10 flex flex-col">
            <div className="px-6 py-5 border-b border-[#0B1D3F]/10 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066FF]">
                  Table des Matières Interactive
                </p>
                <h2 className="font-display font-bold text-lg text-[#0B1D3F]">
                  Programme Complet WAN
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                className="p-2 rounded-lg text-[#5B7093] hover:text-[#0B1D3F] hover:bg-[#F1F6FC]"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
              {CHAPTERS_META.map((ch) => {
                const isActive = activeId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollTo(ch.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-all flex items-start gap-3 ${
                      isActive
                        ? 'bg-[#F1F6FC] border-[#0066FF]/35'
                        : 'bg-white border-transparent hover:border-[#0B1D3F]/10 hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold px-2 py-0.5 rounded ${
                        isActive
                          ? 'bg-[#0066FF] text-white'
                          : 'bg-[#0B1D3F]/6 text-[#334E7B]'
                      }`}
                    >
                      {ch.number}
                    </span>
                    <div className="min-w-0">
                      <div className="font-display font-semibold text-sm text-[#0B1D3F]">
                        {ch.title}
                      </div>
                      <div className="text-xs text-[#5B7093] truncate mt-0.5">
                        {ch.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}

              <div className="pt-2 border-t border-[#0B1D3F]/10">
                <button
                  type="button"
                  onClick={() => scrollTo('simulateur-wan')}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-all flex items-center gap-3 ${
                    activeId === 'simulateur-wan'
                      ? 'bg-[#F1F6FC] border-[#0066FF]/35'
                      : 'bg-[#F1F6FC]/50 border-[#0066FF]/15 hover:bg-[#F1F6FC]'
                  }`}
                >
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#06B6D4] text-white">
                    LAB
                  </span>
                  <div>
                    <div className="font-display font-semibold text-sm text-[#0B1D3F]">
                      Simulateur Interactif de Paquets WAN
                    </div>
                    <div className="text-xs text-[#5B7093]">
                      Routage dynamique, sauts, IP &amp; latence simulée
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
