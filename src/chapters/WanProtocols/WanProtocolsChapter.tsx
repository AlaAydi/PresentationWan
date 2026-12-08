import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, GitBranch, Lock, Route, Send } from 'lucide-react';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';
import { WAN_PROTOCOLS, WanProtocol } from '../../data/networkData';

type CategoryFilter = 'Tous' | WanProtocol['category'];

export const WanProtocolsChapter: React.FC = () => {
  const meta = CHAPTERS_META[4];
  const [filter, setFilter] = useState<CategoryFilter>('Tous');
  const [activeProto, setActiveProto] = useState<WanProtocol>(WAN_PROTOCOLS[3]); // BGP default

  const filtered =
    filter === 'Tous' ? WAN_PROTOCOLS : WAN_PROTOCOLS.filter((p) => p.category === filter);

  const badgeStyle = (cat: WanProtocol['category']) => {
    switch (cat) {
      case 'Routage':
        return 'bg-[#0066FF]/10 text-[#0066FF] border-[#0066FF]/20';
      case 'Transport':
        return 'bg-[#06B6D4]/12 text-[#0891B2] border-[#06B6D4]/25';
      case 'Forwarding & Sécurité':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Encapsulation L2':
        return 'bg-slate-100 text-[#334E7B] border-slate-200';
    }
  };

  return (
    <ChapterSection meta={meta}>
      {/* Clear Academic Taxonomy Banner */}
      <div className="grid md:grid-cols-4 gap-4 mb-10">
        {[
          {
            icon: Route,
            title: 'Protocoles de Routage',
            items: 'OSPF (IGP interne) & BGP-4 (EGP inter-AS)',
            role: 'Calculent la topologie et choisissent les meilleurs chemins.'
          },
          {
            icon: Send,
            title: 'Protocoles de Transport',
            items: 'TCP (fiable) & UDP (temps réel)',
            role: 'Gèrent sessions, ports applicatifs, fiabilité ou faible latence.'
          },
          {
            icon: GitBranch,
            title: 'Forwarding & Adressage',
            items: 'IP (IPv4/IPv6) & MPLS (Labels L2,5)',
            role: 'Acheminent les paquets saut par saut à travers le cœur WAN.'
          },
          {
            icon: Lock,
            title: 'Sécurité & Encapsulation',
            items: 'IPsec (L3) • PPP / HDLC / PPPoE (L2)',
            role: 'Encapsulent les trames sur boucle locale et chiffrent les flux.'
          }
        ].map((card) => (
          <div
            key={card.title}
            className="p-5 rounded-xl bg-[#FAFBFD] border border-[#0B1D3F]/10"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center mb-3">
              <card.icon className="w-4 h-4" />
            </div>
            <h3 className="font-display font-bold text-sm text-[#0B1D3F]">{card.title}</h3>
            <div className="mt-1 font-mono text-[11px] font-semibold text-[#0066FF]">
              {card.items}
            </div>
            <p className="mt-1.5 text-xs text-[#334E7B] leading-relaxed">{card.role}</p>
          </div>
        ))}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {(['Tous', 'Routage', 'Transport', 'Forwarding & Sécurité', 'Encapsulation L2'] as CategoryFilter[]).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  filter === cat
                    ? 'bg-[#0B1D3F] text-white border-[#0B1D3F]'
                    : 'bg-white text-[#334E7B] border-[#0B1D3F]/12 hover:bg-[#F1F6FC]'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>
        <span className="text-xs text-[#5B7093]">
          Cliquez sur un protocole pour inspecter son mécanisme et son encapsulation
        </span>
      </div>

      {/* Protocol Grid + Live Encapsulation Stack */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
          {filtered.map((proto) => {
            const selected = activeProto.id === proto.id;
            return (
              <button
                key={proto.id}
                type="button"
                onClick={() => setActiveProto(proto)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  selected
                    ? 'bg-[#F1F6FC] border-[#0066FF] shadow-card-subtle'
                    : 'bg-white border-[#0B1D3F]/10 hover:border-[#0066FF]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-base text-[#0B1D3F]">
                    {proto.name}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${badgeStyle(
                      proto.category
                    )}`}
                  >
                    {proto.category}
                  </span>
                </div>
                <div className="text-[11px] font-medium text-[#5B7093] mt-0.5">
                  {proto.fullName}
                </div>
                <p className="mt-2 text-xs text-[#334E7B] line-clamp-2 leading-relaxed">
                  {proto.role}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Deep Dive + Animated Encapsulation Flow */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-glass p-6 space-y-5">
          <div>
            <div className="flex items-center justify-between">
              <span
                className={`text-[10px] font-semibold px-2.5 py-0.5 rounded border ${badgeStyle(
                  activeProto.category
                )}`}
              >
                {activeProto.category}
              </span>
              <span className="font-mono text-[11px] text-[#5B7093]">{activeProto.osiLayer}</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1D3F]">
              {activeProto.name}
            </h3>
            <p className="text-xs font-medium text-[#0066FF]">{activeProto.fullName}</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B7093]">
              Rôle &amp; Mécanisme
            </h4>
            <p className="text-sm text-[#0B1D3F] font-medium leading-relaxed">
              {activeProto.role}
            </p>
            <p className="text-xs sm:text-sm text-[#334E7B] leading-relaxed">
              {activeProto.mechanism}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B7093]">
              Propriétés Techniques Clés
            </h4>
            <ul className="space-y-1.5">
              {activeProto.keyFacts.map((fact) => (
                <li key={fact} className="text-xs text-[#1E3F7D] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          {/* Animated Packet Encapsulation Stack */}
          <div className="pt-4 border-t border-[#0B1D3F]/10">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0066FF] mb-3">
              Pile d’Encapsulation WAN en Transit
            </div>
            <div className="space-y-1.5">
              {[
                { layer: 'L4 Transport', label: 'En-tête TCP / UDP + Données ERP/VoIP', highlight: activeProto.id === 'tcp' || activeProto.id === 'udp' },
                { layer: 'L3 Réseau', label: 'IP + Chiffrement IPsec ESP (si VPN)', highlight: activeProto.id === 'ip' || activeProto.id === 'ipsec-proto' || activeProto.id === 'bgp' || activeProto.id === 'ospf' },
                { layer: 'L2,5 Label', label: 'Label MPLS 32 bits (si cœur opérateur)', highlight: activeProto.id === 'mpls-proto' },
                { layer: 'L2 Liaison', label: 'Trame PPP / HDLC / Ethernet', highlight: activeProto.id === 'ppp-hdlc' }
              ].map((row, idx) => (
                <React.Fragment key={row.layer}>
                  <motion.div
                    animate={row.highlight ? { scale: [1, 1.02, 1] } : {}}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between ${
                      row.highlight
                        ? 'bg-[#0066FF] text-white border-[#0066FF] font-semibold'
                        : 'bg-[#FAFBFD] text-[#334E7B] border-[#0B1D3F]/10'
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-85">{row.layer}</span>
                    <span>{row.label}</span>
                  </motion.div>
                  {idx < 3 && (
                    <div className="flex justify-center">
                      <ArrowDown className="w-3 h-3 text-[#94A3B8]" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
