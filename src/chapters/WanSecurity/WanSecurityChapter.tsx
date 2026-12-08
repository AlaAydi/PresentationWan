import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, KeyRound, Lock, Shield, ShieldAlert, ShieldCheck, Unlock } from 'lucide-react';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';

export const WanSecurityChapter: React.FC = () => {
  const meta = CHAPTERS_META[6];
  const [secureMode, setSecureMode] = useState<'insecure' | 'secure'>('secure');

  const pillars = [
    {
      icon: Lock,
      title: 'Chiffrement (AES-256-GCM)',
      desc: 'Rend les paquets illisibles lors du transit sur les infrastructures publiques ou mutualisées.'
    },
    {
      icon: KeyRound,
      title: 'Authentification (IKEv2 / X.509)',
      desc: 'Vérifie l’identité cryptographique des routeurs et succursales avant d’ouvrir un tunnel.'
    },
    {
      icon: Shield,
      title: 'Pare-feux NGFW & ACL',
      desc: 'Filtrent les ports, inspectent les applications (DPI) et appliquent les politiques Zero-Trust.'
    },
    {
      icon: ShieldAlert,
      title: 'Protection Anti-DDoS',
      desc: 'Absorbe les attaques volumétriques via Anycast BGP et centres de nettoyage en amont du CPE.'
    }
  ];

  return (
    <ChapterSection meta={meta}>
      {/* Animated Secure vs Insecure WAN Communication Demonstration */}
      <div className="rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-card-subtle overflow-hidden mb-10">
        <div className="px-6 py-4 bg-[#FAFBFD] border-b border-[#0B1D3F]/10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066FF]">
              Démonstration Animée
            </span>
            <h3 className="font-display font-bold text-lg text-[#0B1D3F]">
              Communication WAN Non Sécurisée vs Tunnel VPN IPsec Chiffré
            </h3>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-white border border-[#0B1D3F]/12">
            <button
              type="button"
              onClick={() => setSecureMode('insecure')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                secureMode === 'insecure'
                  ? 'bg-red-600 text-white'
                  : 'text-[#334E7B] hover:text-[#0B1D3F]'
              }`}
            >
              <Unlock className="w-3.5 h-3.5" />
              Flux en Clair (Non sécurisé)
            </button>
            <button
              type="button"
              onClick={() => setSecureMode('secure')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                secureMode === 'secure'
                  ? 'bg-[#0066FF] text-white'
                  : 'text-[#334E7B] hover:text-[#0B1D3F]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Tunnel IPsec + NGFW (Sécurisé)
            </button>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-b from-white to-[#F4F8FD]">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <svg viewBox="0 0 760 240" className="w-full h-auto">
                {/* Tunnel Envelope when secure */}
                {secureMode === 'secure' && (
                  <rect
                    x="155"
                    y="75"
                    width="450"
                    height="70"
                    rx="35"
                    fill="#DBEAFE"
                    fillOpacity="0.65"
                    stroke="#0066FF"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                )}

                {/* Link Line */}
                <line
                  x1="120"
                  y1="110"
                  x2="640"
                  y2="110"
                  stroke={secureMode === 'secure' ? '#0066FF' : '#EF4444'}
                  strokeWidth="3"
                />

                {/* Sniffing / Interception Branch */}
                <line
                  x1="380"
                  y1="110"
                  x2="380"
                  y2="180"
                  stroke={secureMode === 'secure' ? '#94A3B8' : '#EF4444'}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Moving Packet */}
                <motion.g
                  animate={{ x: [0, 420, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'linear' }}
                >
                  <rect
                    x="145"
                    y="93"
                    width="90"
                    height="34"
                    rx="7"
                    fill={secureMode === 'secure' ? '#0066FF' : '#FEF2F2'}
                    stroke={secureMode === 'secure' ? '#0B1D3F' : '#DC2626'}
                    strokeWidth="1.5"
                  />
                  <text
                    x="190"
                    y="114"
                    textAnchor="middle"
                    fill={secureMode === 'secure' ? '#FFFFFF' : '#991B1B'}
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    {secureMode === 'secure' ? 'ESP: 8F#A9...' : 'USER=admin'}
                  </text>
                </motion.g>

                {/* Branch Tunis */}
                <rect x="20" y="72" width="110" height="76" rx="10" fill="#FFFFFF" stroke="#0066FF" strokeWidth="2" />
                <text x="75" y="106" textAnchor="middle" fill="#0B1D3F" fontSize="11" fontWeight="700">Siège Tunis</text>
                <text x="75" y="124" textAnchor="middle" fill="#0066FF" fontSize="9.5">
                  {secureMode === 'secure' ? 'NGFW + IPsec' : 'Routeur sans VPN'}
                </text>

                {/* Branch Paris */}
                <rect x="630" y="72" width="110" height="76" rx="10" fill="#FFFFFF" stroke="#0066FF" strokeWidth="2" />
                <text x="685" y="106" textAnchor="middle" fill="#0B1D3F" fontSize="11" fontWeight="700">Agence Paris</text>
                <text x="685" y="124" textAnchor="middle" fill="#0066FF" fontSize="9.5">
                  {secureMode === 'secure' ? 'NGFW + IPsec' : 'Routeur sans VPN'}
                </text>

                {/* Interceptor / ISP Sniffer */}
                <rect
                  x="275"
                  y="175"
                  width="210"
                  height="52"
                  rx="8"
                  fill={secureMode === 'secure' ? '#F8FAFC' : '#FEF2F2'}
                  stroke={secureMode === 'secure' ? '#CBD5E1' : '#EF4444'}
                  strokeWidth="1.5"
                />
                <text
                  x="380"
                  y="198"
                  textAnchor="middle"
                  fill={secureMode === 'secure' ? '#334E7B' : '#B91C1C'}
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {secureMode === 'secure'
                    ? 'Observateur externe : Flux illisible'
                    : 'Écoute passive : Données interceptées !'}
                </text>
                <text
                  x="380"
                  y="214"
                  textAnchor="middle"
                  fill={secureMode === 'secure' ? '#5B7093' : '#DC2626'}
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {secureMode === 'secure'
                    ? 'AES-256-GCM + SHA-256 (Intégrité OK)'
                    : 'Texte clair : identifiants & fichiers ERP exposés'}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-4">
              {secureMode === 'insecure' ? (
                <div className="p-5 rounded-xl bg-red-50 border border-red-200 space-y-2.5">
                  <div className="flex items-center gap-2 text-red-700 font-display font-bold text-sm">
                    <AlertTriangle className="w-5 h-5" />
                    Risque Critique sur WAN Public
                  </div>
                  <p className="text-xs text-red-900 leading-relaxed">
                    Sans encapsulation chiffrée, tout équipement intermédiaire compromis sur le réseau opérateur ou Internet peut capturer les paquets (sniffing), lire les identifiants internes ou modifier les données en vol (Man-in-the-Middle).
                  </p>
                </div>
              ) : (
                <div className="p-5 rounded-xl bg-[#F1F6FC] border border-[#0066FF]/25 space-y-2.5">
                  <div className="flex items-center gap-2 text-[#0066FF] font-display font-bold text-sm">
                    <ShieldCheck className="w-5 h-5" />
                    Tunnel IPsec Bout-en-Bout Actif
                  </div>
                  <p className="text-xs text-[#1E3F7D] leading-relaxed">
                    L’intégralité du paquet IP interne est encapsulée et chiffrée par ESP (AES-256-GCM). Un observateur tiers ne voit que les adresses publiques des deux pare-feux NGFW et un flux binaire aléatoire.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pillars.map((p) => (
          <div
            key={p.title}
            className="p-5 rounded-xl bg-white border border-[#0B1D3F]/10 shadow-card-subtle"
          >
            <div className="w-9 h-9 rounded-lg bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center mb-3">
              <p.icon className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-sm text-[#0B1D3F]">{p.title}</h4>
            <p className="mt-1.5 text-xs text-[#334E7B] leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </ChapterSection>
  );
};
