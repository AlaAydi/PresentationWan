import React, { useState } from 'react';
import { Activity, DollarSign, Globe2, Scale, Server, ShieldAlert, TrendingUp, Wifi } from 'lucide-react';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';

const SCENARIO_PROFILES = [
  {
    id: 'fiber',
    label: 'Fibre Optique Dédiée (FTTO / DWDM)',
    latencyLabel: '5 à 40 ms (selon distance)',
    bandwidthScore: 98,
    costScore: 78,
    availability: '99,99 % (GTR < 4h)',
    note: 'Débit maximal et gigue quasi nulle, mais investissement OPEX élevé sur très longues distances.'
  },
  {
    id: 'mpls',
    label: 'Backbone Opérateur MPLS',
    latencyLabel: '15 à 75 ms (SLA garanti)',
    bandwidthScore: 76,
    costScore: 86,
    availability: '99,95 % à 99,99 %',
    note: 'Qualité de service stricte pour la VoIP/ERP mais coût au Mbps élevé et dépendance mono-opérateur.'
  },
  {
    id: 'sdwan',
    label: 'SD-WAN Hybride (Fibre + 5G)',
    latencyLabel: '20 à 60 ms (routage adaptatif)',
    bandwidthScore: 90,
    costScore: 48,
    availability: '99,99 % (agrégation active)',
    note: 'Meilleur ratio performance/coût : combine bande passante Internet fibre abordable et basculement 5G instantané.'
  },
  {
    id: 'geo',
    label: 'Satellite Géostationnaire (GEO)',
    latencyLabel: '~600 ms (35 786 km)',
    bandwidthScore: 34,
    costScore: 68,
    availability: '99,5 % (sensible météo)',
    note: 'Couverture universelle sans câble terrestre, mais latence physique rédhibitoire pour la VoIP interactive.'
  }
];

export const ChallengesChapter: React.FC = () => {
  const meta = CHAPTERS_META[7];
  const [selectedProfile, setSelectedProfile] = useState(SCENARIO_PROFILES[2]);

  const advantages = [
    {
      icon: Globe2,
      title: 'Connectivité Globale Unifiée',
      text: 'Relie collaborateurs, usines et partenaires sur tous les continents au sein d’un plan d’adressage cohérent.'
    },
    {
      icon: Server,
      title: 'Partage Centralisé des Ressources',
      text: 'Évite la duplication des serveurs ERP, bases de données et sauvegardes sur chaque agence.'
    },
    {
      icon: TrendingUp,
      title: 'Scalabilité & Élasticité Cloud',
      text: 'Permet d’intégrer rapidement de nouveaux sites distants et des services SaaS/IaaS mondiaux.'
    },
    {
      icon: Wifi,
      title: 'Continuité d’Activité (PRA)',
      text: 'Réplication inter-datacenters à longue distance pour survivre à une panne régionale majeure.'
    }
  ];

  const challenges = [
    {
      icon: Activity,
      title: 'Latence & Gigue Physiques',
      text: 'La vitesse de la lumière dans la fibre (~200 000 km/s) impose un délai incompressible entre continents.'
    },
    {
      icon: Scale,
      title: 'Saturation de Bande Passante',
      text: 'Les débits WAN (Mbps-Gbps) restent inférieurs et beaucoup plus coûteux que les liens LAN (10-100 Gbps).'
    },
    {
      icon: DollarSign,
      title: 'Coûts d’Infrastructure (OPEX)',
      text: 'La location mensuelle de circuits MPLS ou FTTO internationaux pèse lourdement sur le budget IT.'
    },
    {
      icon: ShieldAlert,
      title: 'Risques de Sécurité & Disponibilité',
      text: 'Surface d’exposition accrue (interception, DDoS) et vulnérabilité aux ruptures physiques de câbles.'
    }
  ];

  return (
    <ChapterSection meta={meta} alternateBg>
      <div className="grid lg:grid-cols-2 gap-8 mb-10">
        {/* Advantages */}
        <div className="p-6 rounded-2xl bg-white border border-[#0066FF]/15 shadow-card-subtle">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0066FF] mb-4">
            Apports Stratégiques du WAN
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {advantages.map((item) => (
              <div key={item.title} className="p-4 rounded-xl bg-[#F4F8FD] border border-[#0066FF]/10">
                <item.icon className="w-5 h-5 text-[#0066FF] mb-2" />
                <h4 className="font-display font-bold text-sm text-[#0B1D3F]">{item.title}</h4>
                <p className="mt-1 text-xs text-[#334E7B] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Limitations & Challenges */}
        <div className="p-6 rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-card-subtle">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0891B2] mb-4">
            Limites &amp; Défis Techniques
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {challenges.map((item) => (
              <div key={item.title} className="p-4 rounded-xl bg-[#FAFBFD] border border-[#0B1D3F]/10">
                <item.icon className="w-5 h-5 text-[#0891B2] mb-2" />
                <h4 className="font-display font-bold text-sm text-[#0B1D3F]">{item.title}</h4>
                <p className="mt-1 text-xs text-[#334E7B] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Engineering Trade-off Explorer */}
      <div className="rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-card-subtle p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066FF]">
              Analyse Comparative Interactive
            </span>
            <h3 className="font-display font-bold text-lg text-[#0B1D3F]">
              Arbitrage Débit / Coût OPEX / Disponibilité selon la Technologie
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {SCENARIO_PROFILES.map((prof) => (
              <button
                key={prof.id}
                type="button"
                onClick={() => setSelectedProfile(prof)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  selectedProfile.id === prof.id
                    ? 'bg-[#0066FF] text-white border-[#0066FF]'
                    : 'bg-[#FAFBFD] text-[#334E7B] border-[#0B1D3F]/10 hover:bg-[#F1F6FC]'
                }`}
              >
                {prof.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#0B1D3F] mb-1.5">
                <span>Capacité de Bande Passante Relative</span>
                <span className="font-mono text-[#0066FF]">{selectedProfile.bandwidthScore} / 100</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#0066FF] to-[#06B6D4] transition-all duration-500"
                  style={{ width: `${selectedProfile.bandwidthScore}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#0B1D3F] mb-1.5">
                <span>Coût OPEX Relatif par Mbps</span>
                <span className="font-mono text-[#0891B2]">{selectedProfile.costScore} / 100</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                <div
                  className="h-full bg-[#1E3F7D] transition-all duration-500"
                  style={{ width: `${selectedProfile.costScore}%` }}
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-5 p-4 rounded-xl bg-[#F1F6FC] border border-[#0066FF]/15 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#5B7093]">Latence typique :</span>
              <span className="font-mono font-semibold text-[#0B1D3F]">{selectedProfile.latencyLabel}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#5B7093]">Disponibilité SLA :</span>
              <span className="font-mono font-semibold text-[#0066FF]">{selectedProfile.availability}</span>
            </div>
            <p className="pt-2 border-t border-[#0B1D3F]/10 text-xs text-[#334E7B] leading-relaxed">
              {selectedProfile.note}
            </p>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
