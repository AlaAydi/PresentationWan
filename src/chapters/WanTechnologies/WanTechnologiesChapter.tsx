import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Cpu, MinusCircle, RadioTower } from 'lucide-react';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';
import { WAN_TECHNOLOGIES, WanTechnology } from '../../data/networkData';

export const WanTechnologiesChapter: React.FC = () => {
  const meta = CHAPTERS_META[3];
  const [selectedTech, setSelectedTech] = useState<WanTechnology>(WAN_TECHNOLOGIES[1]); // Default MPLS

  return (
    <ChapterSection meta={meta} alternateBg>
      {/* Switching Modes Foundation Strip */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {[
          {
            mode: 'Commutation de Circuits',
            badge: 'RTC / RNIS / Ligne Dédiée',
            desc: 'Chemin physique dédié pendant toute la session. Latence fixe mais bande passante inutilisée durant les silences.'
          },
          {
            mode: 'Commutation de Paquets',
            badge: 'IP / MPLS / Frame Relay',
            desc: 'Découpage en paquets partageant dynamiquement le cœur opérateur (circuits virtuels PVC/SVC ou routage IP). Standard dominant.'
          },
          {
            mode: 'Commutation de Cellules',
            badge: 'ATM (53 octets)',
            desc: 'Cellules fixes de 53 octets (5 d’en-tête + 48 de données) permettant un traitement matériel ultra-prévisible pour la voix/vidéo.'
          }
        ].map((item) => (
          <div
            key={item.mode}
            className="p-5 rounded-xl bg-white border border-[#0B1D3F]/10 shadow-card-subtle"
          >
            <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#0066FF]/10 text-[#0066FF]">
              {item.badge}
            </span>
            <h3 className="mt-2 font-display font-bold text-base text-[#0B1D3F]">{item.mode}</h3>
            <p className="mt-1.5 text-xs text-[#334E7B] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Interactive 8-Technology Explorer */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Navigation List */}
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#5B7093] mb-3">
            Sélectionnez une technologie ({WAN_TECHNOLOGIES.length})
          </div>
          {WAN_TECHNOLOGIES.map((tech) => {
            const active = selectedTech.id === tech.id;
            return (
              <button
                key={tech.id}
                type="button"
                onClick={() => setSelectedTech(tech)}
                className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                  active
                    ? 'bg-white border-[#0066FF] shadow-card-subtle'
                    : 'bg-white/60 border-[#0B1D3F]/10 hover:bg-white'
                }`}
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#0066FF]">
                    {tech.category}
                  </div>
                  <div className="font-display font-bold text-sm text-[#0B1D3F]">
                    {tech.name}
                  </div>
                </div>
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    active ? 'bg-[#0066FF]' : 'bg-[#CBD5E1]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Detailed Technology Sheet + Animated Diagram */}
        <div className="lg:col-span-8 rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-card-subtle p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#0B1D3F]/10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0066FF]">
                <RadioTower className="w-3.5 h-3.5" />
                {selectedTech.category}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1D3F]">
                {selectedTech.name}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#F1F6FC] text-[#0B1D3F] border border-[#0066FF]/15">
                Débit : {selectedTech.throughput}
              </span>
              <span className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#ECFEFF] text-[#0891B2] border border-[#06B6D4]/20">
                Latence : {selectedTech.latency}
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#0B1D3F]/8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B7093] mb-1.5">
                Définition
              </h4>
              <p className="text-sm text-[#0B1D3F] leading-relaxed">{selectedTech.definition}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#0B1D3F]/8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B7093] mb-1.5">
                Principe de fonctionnement
              </h4>
              <p className="text-sm text-[#334E7B] leading-relaxed">{selectedTech.principle}</p>
            </div>
          </div>

          {/* Animated Network Pipeline Diagram */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-[#F1F6FC] via-white to-[#ECFEFF]/60 border border-[#0066FF]/15">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0066FF] flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                Chaîne de Transmission Animée — {selectedTech.name}
              </span>
              <span className="text-[11px] text-[#5B7093]">Flux bout-en-bout</span>
            </div>

            <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              {selectedTech.diagramSteps.map((step, idx) => (
                <React.Fragment key={step}>
                  <motion.div
                    initial={{ opacity: 0.7, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                    className="flex-1 px-3 py-3 rounded-lg bg-white border border-[#0066FF]/20 text-center shadow-2xs"
                  >
                    <div className="font-mono text-[10px] text-[#0066FF] font-semibold">
                      Étape {idx + 1}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[#0B1D3F] leading-snug">
                      {step}
                    </div>
                  </motion.div>

                  {idx < selectedTech.diagramSteps.length - 1 && (
                    <div className="hidden sm:flex items-center justify-center w-6 shrink-0">
                      <motion.div
                        className="w-2.5 h-2.5 rounded-full bg-[#0066FF]"
                        animate={{ x: [-4, 4, -4], opacity: [0.4, 1, 0.4] }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          delay: idx * 0.25
                        }}
                      />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Advantages / Disadvantages / Use Cases */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2.5">
                Avantages
              </h4>
              <ul className="space-y-2">
                {selectedTech.advantages.map((adv) => (
                  <li key={adv} className="flex items-start gap-2 text-xs text-[#1E3F7D]">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/80">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-2.5">
                Limites / Inconvénients
              </h4>
              <ul className="space-y-2">
                {selectedTech.disadvantages.map((dis) => (
                  <li key={dis} className="flex items-start gap-2 text-xs text-[#1E3F7D]">
                    <MinusCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{dis}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#F1F6FC] border border-[#0066FF]/15">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0066FF] mb-2.5">
                Cas d’usage typiques
              </h4>
              <ul className="space-y-2">
                {selectedTech.useCases.map((uc) => (
                  <li key={uc} className="text-xs text-[#1E3F7D] leading-relaxed">
                    • {uc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
