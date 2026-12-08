import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Globe, Network, Radio, ShieldCheck } from 'lucide-react';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';

export const IntroductionChapter: React.FC = () => {
  const [wanMode, setWanMode] = useState<'public' | 'private'>('private');
  const meta = CHAPTERS_META[0];

  return (
    <ChapterSection meta={meta}>
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Core Academic Explanation */}
        <div className="lg:col-span-6 space-y-5">
          <div className="p-6 rounded-xl bg-[#FAFBFD] border border-[#0B1D3F]/10">
            <h3 className="font-display text-lg font-bold text-[#0B1D3F]">
              Pourquoi les réseaux WAN existent-ils ?
            </h3>
            <p className="mt-2.5 text-sm text-[#334E7B] leading-relaxed">
              Un réseau local (<strong className="text-[#0B1D3F]">LAN</strong>) connecte efficacement les postes et serveurs au sein d’un même bâtiment ou campus, mais ses supports physiques (câbles Ethernet cuivre, Wi-Fi) sont limités à quelques centaines de mètres. Dès qu’une organisation doit relier un siège social à ses agences régionales, à des datacenters distants ou à des télétravailleurs situés dans d’autres villes ou pays, elle doit recourir à un <strong className="text-[#0066FF]">réseau étendu (WAN)</strong>.
            </p>
            <p className="mt-3 text-sm text-[#334E7B] leading-relaxed">
              Contrairement au LAN qui appartient à l’entreprise, le WAN repose sur des liaisons louées ou des services de transport opérés par des <strong className="text-[#0B1D3F]">fournisseurs de services (FAI / Opérateurs télécoms)</strong>. L’entreprise paie un abonnement pour acheminer ses données, sa voix (VoIP) et ses flux vidéo sur de grandes distances.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white border border-[#0B1D3F]/10 shadow-card-subtle">
              <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center mb-3">
                <Network className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-sm text-[#0B1D3F]">
                Objectifs Principaux
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-[#334E7B]">
                <li>• Interconnecter des LAN géographiquement distants</li>
                <li>• Centraliser les ERP, bases de données et services Cloud</li>
                <li>• Transporter données, voix et vidéo avec QoS</li>
                <li>• Offrir un accès sécurisé aux collaborateurs nomades</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#0B1D3F]/10 shadow-card-subtle">
              <div className="w-9 h-9 rounded-lg bg-[#06B6D4]/12 text-[#0891B2] flex items-center justify-center mb-3">
                <Globe className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-sm text-[#0B1D3F]">
                Internet : Le WAN Mondial
              </h4>
              <p className="mt-2 text-xs text-[#334E7B] leading-relaxed">
                Internet est l’exemple le plus vaste de WAN : un « réseau de réseaux » reliant des dizaines de milliers de Systèmes Autonomes (AS) opérateurs à travers câbles sous-marins, dorsales optiques terrestres et satellites.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Interactive Animated Diagram (Public vs Private WAN + OSI) */}
        <div className="lg:col-span-6 flex flex-col justify-between p-6 rounded-xl bg-gradient-to-br from-[#F1F6FC] to-white border border-[#0066FF]/15 shadow-card-subtle">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066FF]">
                  Illustration Interactive
                </span>
                <h3 className="font-display font-bold text-base text-[#0B1D3F]">
                  Interconnexion de LAN distants via un WAN
                </h3>
              </div>

              <div className="inline-flex rounded-lg bg-white p-1 border border-[#0B1D3F]/10">
                <button
                  type="button"
                  onClick={() => setWanMode('private')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                    wanMode === 'private'
                      ? 'bg-[#0066FF] text-white'
                      : 'text-[#334E7B] hover:text-[#0B1D3F]'
                  }`}
                >
                  WAN Privé (MPLS / VPN)
                </button>
                <button
                  type="button"
                  onClick={() => setWanMode('public')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                    wanMode === 'public'
                      ? 'bg-[#06B6D4] text-white'
                      : 'text-[#334E7B] hover:text-[#0B1D3F]'
                  }`}
                >
                  WAN Public (Internet)
                </button>
              </div>
            </div>

            {/* Animated SVG Network Flow */}
            <div className="relative rounded-xl bg-white border border-[#0B1D3F]/8 p-4 overflow-hidden">
              <svg viewBox="0 0 600 230" className="w-full h-auto" role="img" aria-label="Schéma interconnexion LAN via WAN">
                {/* Link paths */}
                <path
                  d="M 105 115 C 180 115, 195 115, 250 115"
                  fill="none"
                  stroke={wanMode === 'private' ? '#0066FF' : '#06B6D4'}
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <path
                  d="M 350 115 C 405 115, 420 115, 495 115"
                  fill="none"
                  stroke={wanMode === 'private' ? '#0066FF' : '#06B6D4'}
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <path
                  d="M 300 72 L 300 42"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Animated Packet Dots */}
                <motion.circle
                  r="5"
                  fill={wanMode === 'private' ? '#0066FF' : '#0891B2'}
                  animate={{ cx: [105, 250, 350, 495], opacity: [0.3, 1, 1, 0.3] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                  cy="115"
                />
                <motion.circle
                  r="4"
                  fill="#06B6D4"
                  animate={{ cx: [495, 350, 250, 105], opacity: [0.3, 1, 1, 0.3] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'linear', delay: 1.1 }}
                  cy="115"
                />

                {/* Site A LAN */}
                <rect x="20" y="75" width="90" height="80" rx="10" fill="#F1F6FC" stroke="#0066FF" strokeWidth="1.5" />
                <text x="65" y="108" textAnchor="middle" fill="#0B1D3F" fontSize="11" fontWeight="700">LAN Site A</text>
                <text x="65" y="125" textAnchor="middle" fill="#334E7B" fontSize="9.5">Siège Social</text>
                <text x="65" y="140" textAnchor="middle" fill="#0066FF" fontSize="9" fontFamily="monospace">10.10.0.0/16</text>

                {/* WAN Cloud */}
                <ellipse
                  cx="300"
                  cy="115"
                  rx="62"
                  ry="44"
                  fill={wanMode === 'private' ? '#EFF6FF' : '#ECFEFF'}
                  stroke={wanMode === 'private' ? '#0066FF' : '#06B6D4'}
                  strokeWidth="2"
                />
                <text x="300" y="110" textAnchor="middle" fill="#0B1D3F" fontSize="12" fontWeight="700">
                  {wanMode === 'private' ? 'WAN Privé' : 'WAN Public'}
                </text>
                <text x="300" y="127" textAnchor="middle" fill="#334E7B" fontSize="9.5">
                  {wanMode === 'private' ? 'MPLS / Ligne Louée' : 'Internet / Opérateurs'}
                </text>

                {/* Satellite / Mobile backup top */}
                <rect x="235" y="8" width="130" height="32" rx="8" fill="#FAFBFD" stroke="#CBD5E1" strokeWidth="1" />
                <text x="300" y="28" textAnchor="middle" fill="#334E7B" fontSize="9.5" fontWeight="600">
                  Fibre / 5G / Satellite
                </text>

                {/* Site B LAN */}
                <rect x="490" y="75" width="90" height="80" rx="10" fill="#F1F6FC" stroke="#0066FF" strokeWidth="1.5" />
                <text x="535" y="108" textAnchor="middle" fill="#0B1D3F" fontSize="11" fontWeight="700">LAN Site B</text>
                <text x="535" y="125" textAnchor="middle" fill="#334E7B" fontSize="9.5">Succursale</text>
                <text x="535" y="140" textAnchor="middle" fill="#0066FF" fontSize="9" fontFamily="monospace">10.20.0.0/16</text>

                {/* Bottom OSI Legend */}
                <rect x="65" y="182" width="470" height="34" rx="6" fill="#FAFBFD" stroke="#E2E8F0" strokeWidth="1" />
                <text x="300" y="203" textAnchor="middle" fill="#1E3F7D" fontSize="10" fontWeight="600">
                  Modèle OSI : Couche 1 (Supports optiques/radio) • Couche 2 (PPP/HDLC/MPLS) • Couche 3 (IP/BGP)
                </text>
              </svg>
            </div>
          </div>

          <div className="mt-4 p-4 rounded-lg bg-white border border-[#0B1D3F]/10 flex items-start gap-3">
            {wanMode === 'private' ? (
              <ShieldCheck className="w-5 h-5 text-[#0066FF] shrink-0 mt-0.5" />
            ) : (
              <Radio className="w-5 h-5 text-[#06B6D4] shrink-0 mt-0.5" />
            )}
            <div className="text-xs text-[#334E7B] leading-relaxed">
              {wanMode === 'private' ? (
                <>
                  <strong className="text-[#0B1D3F]">WAN Privé (Banques, Multinationales) :</strong>{' '}
                  L’infrastructure est réservée à l’organisation (liaisons louées, MPLS VRF ou tunnels VPN IPsec). La confidentialité et les niveaux de qualité de service (SLA) sont maîtrisés.
                </>
              ) : (
                <>
                  <strong className="text-[#0B1D3F]">WAN Public (Internet, Téléphonie Mobile) :</strong>{' '}
                  Accessible à tout abonné via un FAI. Économique et universel, il exige toutefois l’ajout d’un chiffrement (VPN/TLS) pour transporter des données sensibles d’entreprise.
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Real-world Examples Strip */}
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {[
          {
            icon: Building2,
            title: 'Réseaux Bancaires Nationaux',
            text: 'Relient des centaines d’agences aux serveurs centraux de compensation en garantissant zéro perte de transaction.'
          },
          {
            icon: Globe,
            title: 'Backbone Internet Mondial',
            text: 'Plus de 550 câbles sous-marins en fibre optique interconnectent les continents et transportent plus de 98 % du trafic international.'
          },
          {
            icon: Network,
            title: 'Universités & Recherche',
            text: 'Les réseaux académiques (ex : RNU, GÉANT) relient campus, laboratoires et supercalculateurs sur des liaisons 100 Gbps.'
          }
        ].map((ex) => (
          <div
            key={ex.title}
            className="p-5 rounded-xl bg-white border border-[#0B1D3F]/9 flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#F1F6FC] text-[#0066FF] flex items-center justify-center shrink-0">
              <ex.icon className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-[#0B1D3F]">{ex.title}</h4>
              <p className="mt-1 text-xs text-[#334E7B] leading-relaxed">{ex.text}</p>
            </div>
          </div>
        ))}
      </div>
    </ChapterSection>
  );
};
