import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft, Info, Layers, MapPin } from 'lucide-react';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';
import { ARCHITECTURE_COMPONENTS, ArchitectureComponentInfo } from '../../data/networkData';

export const WanArchitectureChapter: React.FC = () => {
  const meta = CHAPTERS_META[2];
  const [selected, setSelected] = useState<ArchitectureComponentInfo>(ARCHITECTURE_COMPONENTS[2]);
  const [packetFlow, setPacketFlow] = useState<'branch-to-hq' | 'branch-to-cloud'>('branch-to-hq');

  const selectById = (id: string) => {
    const found = ARCHITECTURE_COMPONENTS.find((c) => c.id === id);
    if (found) setSelected(found);
  };

  return (
    <ChapterSection meta={meta}>
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Topology Canvas */}
        <div className="lg:col-span-8 rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-card-subtle overflow-hidden">
          <div className="px-5 py-4 bg-[#FAFBFD] border-b border-[#0B1D3F]/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066FF]">
                Topologie Interactive • Cliquer sur un composant
              </span>
              <h3 className="font-display font-bold text-base text-[#0B1D3F]">
                De l’Équipement Abonné (CPE) au Cœur Opérateur &amp; Cloud
              </h3>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-white p-1 rounded-lg border border-[#0B1D3F]/10">
              <button
                type="button"
                onClick={() => setPacketFlow('branch-to-hq')}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                  packetFlow === 'branch-to-hq'
                    ? 'bg-[#0066FF] text-white'
                    : 'text-[#334E7B] hover:text-[#0B1D3F]'
                }`}
              >
                Succursale → Siège
              </button>
              <button
                type="button"
                onClick={() => setPacketFlow('branch-to-cloud')}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                  packetFlow === 'branch-to-cloud'
                    ? 'bg-[#06B6D4] text-white'
                    : 'text-[#334E7B] hover:text-[#0B1D3F]'
                }`}
              >
                Succursale → Cloud
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 bg-gradient-to-b from-white to-[#F4F8FD]">
            <svg viewBox="0 0 820 340" className="w-full h-auto select-none">
              {/* Responsibility Zone Backgrounds */}
              <rect x="14" y="18" width="338" height="304" rx="14" fill="#FAFBFD" stroke="#CBD5E1" strokeDasharray="4 4" />
              <text x="28" y="40" fill="#334E7B" fontSize="11" fontWeight="700">
                DOMAINE CLIENT (CPE — Responsabilité Entreprise)
              </text>

              <rect x="368" y="18" width="438" height="304" rx="14" fill="#EFF6FF" fillOpacity="0.45" stroke="#93C5FD" strokeDasharray="4 4" />
              <text x="382" y="40" fill="#0066FF" fontSize="11" fontWeight="700">
                DOMAINE OPÉRATEUR (FAI / ISP) &amp; SITES DISTANTS
              </text>

              {/* Demarcation Line */}
              <line x1="360" y1="54" x2="360" y2="306" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 4" />
              <rect x="295" y="294" width="130" height="22" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
              <text x="360" y="309" textAnchor="middle" fill="#B91C1C" fontSize="9.5" fontWeight="700">
                Point de Démarcation
              </text>

              {/* Communication Links */}
              {/* HQ -> Switch -> Router -> DCE -> ISP -> Branch / Cloud */}
              <line x1="100" y1="155" x2="155" y2="155" stroke="#94A3B8" strokeWidth="2.5" />
              <line x1="215" y1="155" x2="265" y2="155" stroke="#0066FF" strokeWidth="2.5" />
              <line x1="315" y1="155" x2="375" y2="155" stroke="#0066FF" strokeWidth="2.5" strokeDasharray="4 3" />
              {/* Local Loop */}
              <line x1="425" y1="155" x2="500" y2="155" stroke="#06B6D4" strokeWidth="3.5" />
              <text x="462" y="143" textAnchor="middle" fill="#0891B2" fontSize="9.5" fontWeight="700">
                Boucle Locale
              </text>

              {/* ISP to Cloud & Branch */}
              <path d="M 595 135 Q 645 90 690 85" fill="none" stroke="#0066FF" strokeWidth="2.5" />
              <path d="M 595 175 Q 645 220 690 230" fill="none" stroke="#0066FF" strokeWidth="2.5" />

              {/* Animated Packet Traveling Across Topology */}
              {packetFlow === 'branch-to-hq' ? (
                <motion.circle
                  r="6"
                  fill="#0066FF"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  animate={{
                    cx: [735, 650, 550, 400, 290, 185, 70],
                    cy: [230, 200, 155, 155, 155, 155, 155]
                  }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              ) : (
                <motion.circle
                  r="6"
                  fill="#06B6D4"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  animate={{
                    cx: [735, 640, 550, 640, 735],
                    cy: [230, 205, 155, 105, 85]
                  }}
                  transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              {/* Node: HQ */}
              <g onClick={() => selectById('hq')} className="cursor-pointer">
                <rect
                  x="26"
                  y="118"
                  width="76"
                  height="74"
                  rx="10"
                  fill={selected.id === 'hq' ? '#DBEAFE' : '#FFFFFF'}
                  stroke={selected.id === 'hq' ? '#0066FF' : '#94A3B8'}
                  strokeWidth={selected.id === 'hq' ? 2.5 : 1.5}
                />
                <text x="64" y="150" textAnchor="middle" fill="#0B1D3F" fontSize="11" fontWeight="700">Siège</text>
                <text x="64" y="166" textAnchor="middle" fill="#334E7B" fontSize="9.5">LAN Tunis</text>
              </g>

              {/* Node: Switch */}
              <g onClick={() => selectById('switch')} className="cursor-pointer">
                <rect
                  x="150"
                  y="124"
                  width="68"
                  height="62"
                  rx="9"
                  fill={selected.id === 'switch' ? '#DBEAFE' : '#FFFFFF'}
                  stroke={selected.id === 'switch' ? '#0066FF' : '#94A3B8'}
                  strokeWidth={selected.id === 'switch' ? 2.5 : 1.5}
                />
                <text x="184" y="152" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">Switch</text>
                <text x="184" y="167" textAnchor="middle" fill="#334E7B" fontSize="9">L2 / L3</text>
              </g>

              {/* Node: Router DTE */}
              <g onClick={() => selectById('router')} className="cursor-pointer">
                <rect
                  x="260"
                  y="120"
                  width="68"
                  height="70"
                  rx="9"
                  fill={selected.id === 'router' ? '#DBEAFE' : '#FFFFFF'}
                  stroke={selected.id === 'router' ? '#0066FF' : '#0066FF'}
                  strokeWidth={selected.id === 'router' ? 2.5 : 1.5}
                />
                <text x="294" y="148" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">Routeur</text>
                <text x="294" y="163" textAnchor="middle" fill="#0066FF" fontSize="9" fontWeight="600">DTE / ETTD</text>
              </g>

              {/* Node: DCE / ONT */}
              <g onClick={() => selectById('dce')} className="cursor-pointer">
                <rect
                  x="375"
                  y="124"
                  width="62"
                  height="62"
                  rx="9"
                  fill={selected.id === 'dce' ? '#CFFAFE' : '#FFFFFF'}
                  stroke={selected.id === 'dce' ? '#06B6D4' : '#0891B2'}
                  strokeWidth={selected.id === 'dce' ? 2.5 : 1.5}
                />
                <text x="406" y="151" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">DCE</text>
                <text x="406" y="166" textAnchor="middle" fill="#0891B2" fontSize="8.5" fontWeight="600">ONT/Modem</text>
              </g>

              {/* Node: ISP Core / POP */}
              <g onClick={() => selectById('isp')} className="cursor-pointer">
                <ellipse
                  cx="550"
                  cy="155"
                  rx="56"
                  ry="42"
                  fill={selected.id === 'isp' ? '#DBEAFE' : '#FFFFFF'}
                  stroke="#0066FF"
                  strokeWidth={selected.id === 'isp' ? 3 : 2}
                />
                <text x="550" y="149" textAnchor="middle" fill="#0B1D3F" fontSize="11" fontWeight="700">POP &amp; ISP</text>
                <text x="550" y="165" textAnchor="middle" fill="#0066FF" fontSize="9">Backbone MPLS</text>
              </g>

              {/* Node: Cloud & Datacenter */}
              <g onClick={() => selectById('datacenter')} className="cursor-pointer">
                <rect
                  x="688"
                  y="54"
                  width="104"
                  height="64"
                  rx="10"
                  fill={selected.id === 'datacenter' ? '#CFFAFE' : '#FFFFFF'}
                  stroke={selected.id === 'datacenter' ? '#06B6D4' : '#0891B2'}
                  strokeWidth={selected.id === 'datacenter' ? 2.5 : 1.5}
                />
                <text x="740" y="83" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">Cloud &amp; DC</text>
                <text x="740" y="99" textAnchor="middle" fill="#334E7B" fontSize="9">ERP / SaaS 100G</text>
              </g>

              {/* Node: Branch Office */}
              <g onClick={() => selectById('branch')} className="cursor-pointer">
                <rect
                  x="688"
                  y="198"
                  width="104"
                  height="68"
                  rx="10"
                  fill={selected.id === 'branch' ? '#DBEAFE' : '#FFFFFF'}
                  stroke={selected.id === 'branch' ? '#0066FF' : '#0066FF'}
                  strokeWidth={selected.id === 'branch' ? 2.5 : 1.5}
                />
                <text x="740" y="228" textAnchor="middle" fill="#0B1D3F" fontSize="10.5" fontWeight="700">Succursale</text>
                <text x="740" y="244" textAnchor="middle" fill="#334E7B" fontSize="9">Agence Paris/Dubaï</text>
              </g>
            </svg>

            {/* Quick Component Selector Chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              {ARCHITECTURE_COMPONENTS.map((comp) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelected(comp)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    selected.id === comp.id
                      ? 'bg-[#0066FF] text-white border-[#0066FF]'
                      : 'bg-white text-[#334E7B] border-[#0B1D3F]/10 hover:border-[#0066FF]/40'
                  }`}
                >
                  {comp.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Technical Inspector Panel */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-[#0066FF]/20 shadow-glass p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#0066FF]/10 text-[#0066FF]">
                {selected.category}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0B1D3F]">
                {selected.name}
              </h3>
            </div>
            <div className="w-9 h-9 rounded-lg bg-[#F1F6FC] text-[#0066FF] flex items-center justify-center shrink-0">
              <Info className="w-5 h-5" />
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#FAFBFD] border border-[#0B1D3F]/8 flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-[#06B6D4] shrink-0" />
            <div className="text-xs">
              <span className="text-[#5B7093]">Couche OSI : </span>
              <strong className="text-[#0B1D3F]">{selected.osiLayer}</strong>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B7093] mb-1.5">
              Rôle dans l’infrastructure
            </h4>
            <p className="text-sm text-[#0B1D3F] font-medium leading-relaxed">
              {selected.role}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B7093] mb-1.5">
              Fonctionnement technique détaillé
            </h4>
            <p className="text-xs sm:text-sm text-[#334E7B] leading-relaxed">
              {selected.technicalDetails}
            </p>
          </div>

          <div className="pt-4 border-t border-[#0B1D3F]/10 flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
            <div className="text-xs text-[#334E7B]">
              <strong className="text-[#0B1D3F]">Exemple terrain : </strong>
              {selected.example}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#F1F6FC] text-[11px] text-[#1E3F7D] flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-[#0066FF] shrink-0" />
            <span>
              Flux actif illustré : <strong>{packetFlow === 'branch-to-hq' ? 'Succursale → Cœur ISP → Siège' : 'Succursale → Cœur ISP → Cloud'}</strong>
            </span>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
