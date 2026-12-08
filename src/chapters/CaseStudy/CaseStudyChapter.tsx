import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, GitCommitHorizontal, Lock, PhoneCall, RefreshCw, Server } from 'lucide-react';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';

type CaseScenarioId = 'erp-cloud' | 'voip-hq' | 'failover-dubai';

interface CaseScenario {
  id: CaseScenarioId;
  title: string;
  badge: string;
  routeSummary: string;
  routingDecision: string;
  vpnStatus: string;
  centralService: string;
  latencyLabel: string;
  pathCoords: { cx: number[]; cy: number[] };
}

const CASE_SCENARIOS: CaseScenario[] = [
  {
    id: 'erp-cloud',
    title: 'Accès ERP Cloud depuis Paris (Local Breakout)',
    badge: 'Routage Applicatif Direct',
    routeSummary: 'Succursale Paris → Tunnel IPsec Direct → Datacenter Cloud Europe',
    routingDecision:
      'Le boîtier SD-WAN de Paris identifie le trafic HTTPS/ERP (port 443) et l’envoie directement vers le Cloud sans surcharger le siège de Tunis.',
    vpnStatus: 'Tunnel IPsec IKEv2 (AES-256-GCM) actif avec le pare-feu du Cloud DC.',
    centralService: 'Base de données ERP & stockage SaaS répliqués en haute disponibilité.',
    latencyLabel: '11 ms (illustratif)',
    pathCoords: { cx: [560, 650, 725], cy: [85, 130, 185] }
  },
  {
    id: 'voip-hq',
    title: 'Visioconférence & Annuaire : Tunis ↔ Dubaï',
    badge: 'QoS Prioritaire (DSCP EF)',
    routeSummary: 'Siège Tunis → Cœur MPLS/Fibre → Succursale Dubaï',
    routingDecision:
      'Les paquets RTP (UDP) reçoivent le marquage DSCP EF (Expedited Forwarding) et empruntent la liaison fibre primaire à gigue minimale.',
    vpnStatus: 'Chiffrement IPsec site-à-site entre le NGFW de Tunis et la passerelle de Dubaï.',
    centralService: 'Authentification Active Directory & serveur de téléphonie IP centralisés à Tunis.',
    latencyLabel: '50 ms (illustratif)',
    pathCoords: { cx: [115, 290, 440, 625], cy: [195, 235, 255, 275] }
  },
  {
    id: 'failover-dubai',
    title: 'Coupure Fibre : Basculement Automatique (Failover)',
    badge: 'Résilience SD-WAN < 1s',
    routeSummary: 'Siège Tunis → Transit Europe → Secours 5G/Cloud → Dubaï',
    routingDecision:
      'Suite à une rupture simulée sur le lien direct méditerranéen sud, BGP et le contrôleur SD-WAN basculent le trafic sur le lien de secours 5G/Transit en 380 ms.',
    vpnStatus: 'La session IPsec est maintenue de façon transparente sur l’interface de secours.',
    centralService: 'Aucune interruption des sessions utilisateurs ni perte de transactions critiques.',
    latencyLabel: '74 ms (route de secours)',
    pathCoords: { cx: [115, 310, 560, 725, 625], cy: [195, 115, 85, 185, 275] }
  }
];

export const CaseStudyChapter: React.FC = () => {
  const meta = CHAPTERS_META[8];
  const [scenario, setScenario] = useState<CaseScenario>(CASE_SCENARIOS[0]);

  return (
    <ChapterSection meta={meta}>
      {/* Scenario Selector Tabs */}
      <div className="flex flex-wrap gap-3 mb-8">
        {CASE_SCENARIOS.map((item) => {
          const active = scenario.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setScenario(item)}
              className={`px-4 py-2.5 rounded-xl border text-left transition-all ${
                active
                  ? 'bg-[#0066FF] text-white border-[#0066FF] shadow-electric'
                  : 'bg-white text-[#0B1D3F] border-[#0B1D3F]/12 hover:bg-[#F1F6FC]'
              }`}
            >
              <div className={`text-[10px] font-semibold uppercase tracking-wider ${active ? 'text-cyan-200' : 'text-[#0066FF]'}`}>
                {item.badge}
              </div>
              <div className="font-display font-bold text-xs sm:text-sm mt-0.5">{item.title}</div>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* Topology Diagram */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-card-subtle overflow-hidden">
          <div className="px-5 py-3.5 bg-[#FAFBFD] border-b border-[#0B1D3F]/10 flex items-center justify-between">
            <span className="font-display font-bold text-sm text-[#0B1D3F]">
              Topologie Multinationale : Tunis • Paris • Dubaï • Cloud DC
            </span>
            <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-[#ECFEFF] text-[#0891B2]">
              {scenario.latencyLabel}
            </span>
          </div>

          <div className="p-4 sm:p-6 bg-gradient-to-b from-white to-[#F4F8FD]">
            <svg viewBox="0 0 800 340" className="w-full h-auto">
              {/* Links */}
              {/* Tunis - Paris */}
              <line x1="115" y1="195" x2="560" y2="85" stroke="#93C5FD" strokeWidth="2.5" />
              {/* Tunis - Dubai (broken in failover scenario) */}
              <line
                x1="115"
                y1="195"
                x2="625"
                y2="275"
                stroke={scenario.id === 'failover-dubai' ? '#EF4444' : '#0066FF'}
                strokeWidth="2.5"
                strokeDasharray={scenario.id === 'failover-dubai' ? '6 5' : undefined}
              />
              {scenario.id === 'failover-dubai' && (
                <text x="370" y="254" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
                  ✕ Coupure fibre simulée — Basculement SD-WAN
                </text>
              )}

              {/* Paris - Cloud */}
              <line x1="560" y1="85" x2="725" y2="185" stroke="#06B6D4" strokeWidth="2.5" />
              {/* Dubai - Cloud */}
              <line x1="625" y1="275" x2="725" y2="185" stroke="#0066FF" strokeWidth="2.5" />
              {/* Tunis - Cloud */}
              <line x1="115" y1="195" x2="725" y2="185" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* SD-WAN Controller Top Left */}
              <rect x="260" y="16" width="170" height="44" rx="8" fill="#EFF6FF" stroke="#0066FF" strokeDasharray="4 3" />
              <text x="345" y="36" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">
                Contrôleur SD-WAN
              </text>
              <text x="345" y="50" textAnchor="middle" fill="#0066FF" fontSize="9">
                Politiques QoS &amp; IPsec Centralisées
              </text>

              {/* Animated Packet */}
              <motion.circle
                key={scenario.id}
                r="7"
                fill="#0066FF"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                animate={{
                  cx: scenario.pathCoords.cx,
                  cy: scenario.pathCoords.cy
                }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Tunis HQ */}
              <rect x="24" y="155" width="130" height="80" rx="12" fill="#FFFFFF" stroke="#0066FF" strokeWidth="2" />
              <text x="89" y="185" textAnchor="middle" fill="#0B1D3F" fontSize="12" fontWeight="700">Siège Tunis</text>
              <text x="89" y="202" textAnchor="middle" fill="#0066FF" fontSize="9.5" fontFamily="monospace">10.10.0.0/16</text>
              <text x="89" y="218" textAnchor="middle" fill="#5B7093" fontSize="9">Fibre FTTO + MPLS</text>

              {/* Paris Branch */}
              <rect x="495" y="48" width="130" height="74" rx="12" fill="#FFFFFF" stroke="#0066FF" strokeWidth="2" />
              <text x="560" y="76" textAnchor="middle" fill="#0B1D3F" fontSize="11.5" fontWeight="700">Agence Paris</text>
              <text x="560" y="93" textAnchor="middle" fill="#0066FF" fontSize="9.5" fontFamily="monospace">10.20.0.0/16</text>
              <text x="560" y="109" textAnchor="middle" fill="#5B7093" fontSize="9">Fibre + 5G Backup</text>

              {/* Dubai Branch */}
              <rect x="555" y="240" width="140" height="74" rx="12" fill="#FFFFFF" stroke="#0066FF" strokeWidth="2" />
              <text x="625" y="268" textAnchor="middle" fill="#0B1D3F" fontSize="11.5" fontWeight="700">Agence Dubaï</text>
              <text x="625" y="285" textAnchor="middle" fill="#0066FF" fontSize="9.5" fontFamily="monospace">10.30.0.0/16</text>
              <text x="625" y="301" textAnchor="middle" fill="#5B7093" fontSize="9">Fibre + 5G Actif/Actif</text>

              {/* Cloud Datacenter */}
              <rect x="665" y="145" width="120" height="78" rx="12" fill="#ECFEFF" stroke="#06B6D4" strokeWidth="2" />
              <text x="725" y="175" textAnchor="middle" fill="#0B1D3F" fontSize="11.5" fontWeight="700">Cloud DC</text>
              <text x="725" y="192" textAnchor="middle" fill="#0891B2" fontSize="9.5" fontFamily="monospace">172.31.100.0/24</text>
              <text x="725" y="208" textAnchor="middle" fill="#334E7B" fontSize="9">ERP &amp; SaaS 100G</text>
            </svg>
          </div>
        </div>

        {/* Right: Technical Breakdown */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-white border border-[#0B1D3F]/10 shadow-card-subtle">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066FF] mb-1.5">
              <GitCommitHorizontal className="w-4 h-4" />
              Trajet du Paquet
            </div>
            <div className="font-display font-bold text-sm text-[#0B1D3F]">
              {scenario.routeSummary}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white border border-[#0B1D3F]/10 shadow-card-subtle">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0066FF] mb-1.5">
              {scenario.id === 'failover-dubai' ? (
                <RefreshCw className="w-4 h-4" />
              ) : scenario.id === 'voip-hq' ? (
                <PhoneCall className="w-4 h-4" />
              ) : (
                <Cloud className="w-4 h-4" />
              )}
              Décision de Routage
            </div>
            <p className="text-xs sm:text-sm text-[#334E7B] leading-relaxed">
              {scenario.routingDecision}
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#F1F6FC] border border-[#0066FF]/15">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1D3F] mb-1.5">
              <Lock className="w-4 h-4 text-[#0066FF]" />
              Protection VPN &amp; Chiffrement
            </div>
            <p className="text-xs sm:text-sm text-[#1E3F7D] leading-relaxed">
              {scenario.vpnStatus}
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white border border-[#0B1D3F]/10 shadow-card-subtle">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0891B2] mb-1.5">
              <Server className="w-4 h-4" />
              Services Centralisés Sollicités
            </div>
            <p className="text-xs sm:text-sm text-[#334E7B] leading-relaxed">
              {scenario.centralService}
            </p>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
