import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight, FileDown, Network, Presentation } from 'lucide-react';
import { Earth3D } from '../Earth3D/Earth3D';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onStartExperience: () => void;
  onExploreArchitecture: () => void;
  onOpenPresentation: () => void;
  onDownloadPdf: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onStartExperience,
  onExploreArchitecture,
  onOpenPresentation,
  onDownloadPdf
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const globeWrapRef = useRef<HTMLDivElement>(null);
  const copyWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out'
      });

      if (globeWrapRef.current && copyWrapRef.current) {
        gsap.to(globeWrapRef.current, {
          y: -45,
          scale: 0.94,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });

        gsap.to(copyWrapRef.current, {
          y: -25,
          opacity: 0.45,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'center top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden bg-gradient-to-b from-white via-[#FAFBFD] to-[#EFF5FD] blueprint-grid"
    >
      {/* Subtle Light-Mode Ambient Illumination */}
      <div
        className="absolute -top-32 right-0 w-[680px] h-[680px] rounded-full bg-gradient-to-br from-[#0066FF]/10 via-[#06B6D4]/8 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 -left-24 w-[460px] h-[460px] rounded-full bg-gradient-to-tr from-[#06B6D4]/8 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Editorial Hero Copy */}
          <div ref={copyWrapRef} className="lg:col-span-6 space-y-6">
            <div className="hero-stagger inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#0066FF]/20 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#0066FF] animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0066FF]">
                Wide Area Network • Cours Interactif 3D
              </span>
              <span className="text-[#0B1D3F]/20">|</span>
              <span className="text-xs font-semibold text-[#0B1D3F]">
                Présenté par Ala Aydi
              </span>
            </div>

            <h1 className="hero-stagger font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#0B1D3F] leading-[1.06] tracking-tight">
              WAN —{' '}
              <span className="bg-gradient-to-r from-[#0066FF] to-[#06B6D4] bg-clip-text text-transparent">
                Connecter le Monde
              </span>
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-[#334E7B] leading-relaxed max-w-xl">
              Découvrez comment les réseaux étendus (<strong className="font-semibold text-[#0B1D3F]">Wide Area Networks</strong>) relient les villes, les pays et les continents à travers une infrastructure globale de communication optique, IP/MPLS et logicielle.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onStartExperience}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold shadow-electric transition-all"
              >
                Démarrer l’Expérience
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreArchitecture}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-[#F1F6FC] text-[#0B1D3F] border border-[#0B1D3F]/14 text-sm font-semibold transition-all"
              >
                <Network className="w-4 h-4 text-[#0066FF]" />
                Explorer l’Architecture Réseau
              </button>
            </div>

            {/* Direct Presentation & Academic PDF Actions */}
            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenPresentation}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3F7D] hover:text-[#0066FF] transition-colors"
              >
                <Presentation className="w-4 h-4 text-[#0066FF]" />
                Ouvrir le Mode Présentation (Slides)
              </button>
              <span className="text-[#0B1D3F]/20">|</span>
              <button
                type="button"
                onClick={onDownloadPdf}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3F7D] hover:text-[#0066FF] transition-colors"
              >
                <FileDown className="w-4 h-4 text-[#06B6D4]" />
                Download Presentation PDF
              </button>
            </div>

            {/* Structured Academic Overview Strip */}
            <div className="hero-stagger grid grid-cols-3 gap-4 pt-6 border-t border-[#0B1D3F]/10 max-w-lg">
              <div>
                <div className="font-display text-2xl font-bold text-[#0B1D3F]">10</div>
                <div className="text-xs text-[#5B7093]">Chapitres structurés</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#0066FF]">3D + Lab</div>
                <div className="text-xs text-[#5B7093]">Simulateur de routage</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#0891B2]">PDF A4</div>
                <div className="text-xs text-[#5B7093]">Support de cours complet</div>
              </div>
            </div>
          </div>

          {/* Interactive 3D Earth Canvas */}
          <div ref={globeWrapRef} className="lg:col-span-6">
            <Earth3D />
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onStartExperience}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5B7093] hover:text-[#0066FF] transition-colors"
          >
            <span>Faire défiler pour explorer le cours complet</span>
            <ArrowDownRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
