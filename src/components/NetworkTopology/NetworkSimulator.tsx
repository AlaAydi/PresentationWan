import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Info,
  Play,
  RotateCcw,
  Route,
  Scissors,
  ShieldCheck
} from 'lucide-react';
import { SIM_LINKS, SIM_NODES, SimNode } from '../../data/networkData';
import { findOptimalRoute } from '../../utils/routing';
import { PacketAnimation } from '../PacketAnimation/PacketAnimation';

type PacketStatus = 'Prêt à émettre' | 'En transit' | 'Livré avec succès' | 'Route inaccessible';

export const NetworkSimulator: React.FC = () => {
  const [sourceId, setSourceId] = useState<string>('tunis-hq');
  const [targetId, setTargetId] = useState<string>('cloud-dc');
  const [clickTargetMode, setClickTargetMode] = useState<'source' | 'target'>('source');
  const [disabledLinks, setDisabledLinks] = useState<Set<string>>(new Set());
  const [inspectedNode, setInspectedNode] = useState<SimNode>(SIM_NODES[0]);

  const [isSimulating, setIsSimulating] = useState(false);
  const [hopIndex, setHopIndex] = useState(0);
  const [status, setStatus] = useState<PacketStatus>('Prêt à émettre');

  const route = useMemo(
    () => findOptimalRoute(sourceId, targetId, disabledLinks),
    [sourceId, targetId, disabledLinks]
  );

  const sourceNode = SIM_NODES.find((n) => n.id === sourceId) ?? SIM_NODES[0];
  const targetNode = SIM_NODES.find((n) => n.id === targetId) ?? SIM_NODES[5];

  const activeHopIds = useMemo(() => new Set(route.hops.map((h) => h.id)), [route]);

  useEffect(() => {
    if (!isSimulating) return;
    if (!route.reachable || route.pathNodes.length < 2) {
      setStatus('Route inaccessible');
      setIsSimulating(false);
      return;
    }

    if (hopIndex >= route.pathNodes.length - 1) {
      const doneTimer = window.setTimeout(() => {
        setStatus('Livré avec succès');
        setIsSimulating(false);
      }, 650);
      return () => window.clearTimeout(doneTimer);
    }

    const stepTimer = window.setTimeout(() => {
      setHopIndex((prev) => prev + 1);
    }, 700);

    return () => window.clearTimeout(stepTimer);
  }, [isSimulating, hopIndex, route]);

  const startTransmission = () => {
    if (!route.reachable) {
      setStatus('Route inaccessible');
      setIsSimulating(false);
      return;
    }
    setHopIndex(0);
    setStatus(sourceId === targetId ? 'Livré avec succès' : 'En transit');
    if (sourceId !== targetId) {
      setIsSimulating(true);
    }
  };

  const resetSimulator = () => {
    setIsSimulating(false);
    setHopIndex(0);
    setDisabledLinks(new Set());
    setSourceId('tunis-hq');
    setTargetId('cloud-dc');
    setStatus('Prêt à émettre');
  };

  const toggleLinkCut = (linkId: string) => {
    setIsSimulating(false);
    setHopIndex(0);
    setStatus('Prêt à émettre');
    setDisabledLinks((prev) => {
      const next = new Set(prev);
      if (next.has(linkId)) next.delete(linkId);
      else next.add(linkId);
      return next;
    });
  };

  const handleNodeClick = (node: SimNode) => {
    setInspectedNode(node);
    setIsSimulating(false);
    setHopIndex(0);
    setStatus('Prêt à émettre');
    if (clickTargetMode === 'source') {
      setSourceId(node.id);
      setClickTargetMode('target');
    } else {
      setTargetId(node.id);
      setClickTargetMode('source');
    }
  };

  const nodeColor = (node: SimNode) => {
    if (node.id === sourceId) return '#0066FF';
    if (node.id === targetId) return '#06B6D4';
    if (route.pathIds.includes(node.id)) return '#1E3F7D';
    return '#64748B';
  };

  return (
    <section
      id="simulateur-wan"
      className="py-20 lg:py-24 scroll-mt-16 bg-gradient-to-b from-white via-[#F5F9FF] to-white border-t border-[#0B1D3F]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0066FF] mb-2">
              <span className="font-mono px-2 py-0.5 rounded bg-[#0066FF]/10">
                Laboratoire Interactif
              </span>
              <span>•</span>
              <span>Algorithme de routage &amp; basculement</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1D3F]">
              Simulateur de Topologie &amp; Transit de Paquets WAN
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#334E7B] max-w-2xl">
              Cliquez sur les nœuds pour choisir la source et la destination, coupez une liaison pour tester la résilience BGP/SD-WAN, puis lancez la transmission du paquet.
            </p>
          </div>

          <div className="inline-flex items-start gap-2 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200/90 text-xs text-amber-900 max-w-md">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Note pédagogique :</strong> Les latences (ms), débits et adresses IP affichés sont des valeurs simulées à but éducatif, et non des mesures réseau réelles.
            </span>
          </div>
        </div>

        {/* Main Interactive Simulator Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Topology Canvas + Controls */}
          <div className="lg:col-span-8 rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-card-subtle overflow-hidden">
            {/* Top Controls Bar */}
            <div className="p-4 sm:p-5 bg-[#FAFBFD] border-b border-[#0B1D3F]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5B7093] mb-1">
                    Source
                  </label>
                  <select
                    value={sourceId}
                    onChange={(e) => {
                      setIsSimulating(false);
                      setHopIndex(0);
                      setStatus('Prêt à émettre');
                      setSourceId(e.target.value);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#0B1D3F]/15 text-xs font-semibold text-[#0B1D3F]"
                  >
                    {SIM_NODES.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n.shortLabel} ({n.ip})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5B7093] mb-1">
                    Destination
                  </label>
                  <select
                    value={targetId}
                    onChange={(e) => {
                      setIsSimulating(false);
                      setHopIndex(0);
                      setStatus('Prêt à émettre');
                      setTargetId(e.target.value);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#0B1D3F]/15 text-xs font-semibold text-[#0B1D3F]"
                  >
                    {SIM_NODES.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n.shortLabel} ({n.ip})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={resetSimulator}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#0B1D3F]/14 hover:bg-[#F1F6FC] text-xs font-semibold text-[#334E7B]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Réinitialiser
                </button>
                <button
                  type="button"
                  onClick={startTransmission}
                  disabled={isSimulating}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 text-white text-xs font-semibold shadow-electric transition-all"
                >
                  <Play className="w-3.5 h-3.5" />
                  {isSimulating ? 'Transit en cours...' : 'Lancer la Transmission'}
                </button>
              </div>
            </div>

            {/* Interactive SVG Topology */}
            <div className="p-4 sm:p-6 bg-gradient-to-b from-white to-[#F4F8FD] blueprint-grid">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-[11px] text-[#5B7093]">
                <span>
                  Prochain clic sur un nœud définit :{' '}
                  <strong className="text-[#0066FF]">
                    {clickTargetMode === 'source' ? 'la Source' : 'la Destination'}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Scissors className="w-3.5 h-3.5 text-[#0891B2]" />
                  Cliquez sur une ligne pour simuler une coupure de fibre
                </span>
              </div>

              <svg viewBox="0 0 880 420" className="w-full h-auto select-none">
                {/* Links */}
                {SIM_LINKS.map((link) => {
                  const fromNode = SIM_NODES.find((n) => n.id === link.from);
                  const toNode = SIM_NODES.find((n) => n.id === link.to);
                  if (!fromNode || !toNode) return null;

                  const isCut = disabledLinks.has(link.id);
                  const isActiveRoute = activeHopIds.has(link.id);
                  const midX = (fromNode.x + toNode.x) / 2;
                  const midY = (fromNode.y + toNode.y) / 2;

                  return (
                    <g
                      key={link.id}
                      onClick={() => toggleLinkCut(link.id)}
                      className="cursor-pointer group"
                    >
                      {/* Wide transparent hit area */}
                      <line
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke="transparent"
                        strokeWidth="16"
                      />
                      <line
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke={
                          isCut
                            ? '#EF4444'
                            : isActiveRoute
                            ? '#0066FF'
                            : '#CBD5E1'
                        }
                        strokeWidth={isActiveRoute ? 4 : 2.2}
                        strokeDasharray={isCut ? '6 5' : undefined}
                      />
                      <rect
                        x={midX - 24}
                        y={midY - 10}
                        width="48"
                        height="18"
                        rx="4"
                        fill={isCut ? '#FEF2F2' : isActiveRoute ? '#EFF6FF' : '#FFFFFF'}
                        stroke={isCut ? '#FCA5A5' : isActiveRoute ? '#93C5FD' : '#E2E8F0'}
                      />
                      <text
                        x={midX}
                        y={midY + 2.5}
                        textAnchor="middle"
                        fill={isCut ? '#DC2626' : isActiveRoute ? '#0066FF' : '#5B7093'}
                        fontSize="9"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        {isCut ? 'COUPÉ' : `${link.latencyMs} ms`}
                      </text>
                    </g>
                  );
                })}

                {/* Packet Animation Overlay */}
                <PacketAnimation
                  pathNodes={route.pathNodes}
                  isAnimating={isSimulating}
                  progressIndex={hopIndex}
                  encrypted={route.encryptedEndToEnd}
                />

                {/* Nodes */}
                {SIM_NODES.map((node) => {
                  const isSource = node.id === sourceId;
                  const isTarget = node.id === targetId;
                  const onRoute = route.pathIds.includes(node.id);
                  const strokeCol = nodeColor(node);

                  return (
                    <g
                      key={node.id}
                      onClick={() => handleNodeClick(node)}
                      className="cursor-pointer"
                    >
                      {(isSource || isTarget) && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="32"
                          fill={isSource ? '#0066FF' : '#06B6D4'}
                          fillOpacity="0.12"
                        />
                      )}
                      <rect
                        x={node.x - 46}
                        y={node.y - 24}
                        width="92"
                        height="48"
                        rx="10"
                        fill={
                          isSource
                            ? '#EFF6FF'
                            : isTarget
                            ? '#ECFEFF'
                            : onRoute
                            ? '#FFFFFF'
                            : '#FAFBFD'
                        }
                        stroke={strokeCol}
                        strokeWidth={isSource || isTarget || onRoute ? 2.2 : 1.3}
                      />
                      <text
                        x={node.x}
                        y={node.y - 3}
                        textAnchor="middle"
                        fill="#0B1D3F"
                        fontSize="10.5"
                        fontWeight="700"
                      >
                        {node.shortLabel}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + 12}
                        textAnchor="middle"
                        fill={strokeCol}
                        fontSize="8.5"
                        fontFamily="monospace"
                        fontWeight="600"
                      >
                        {node.ip}
                      </text>

                      {isSource && (
                        <g transform={`translate(${node.x - 24}, ${node.y - 36})`}>
                          <rect width="48" height="14" rx="4" fill="#0066FF" />
                          <text x="24" y="10" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">
                            SOURCE
                          </text>
                        </g>
                      )}
                      {isTarget && (
                        <g transform={`translate(${node.x - 20}, ${node.y - 36})`}>
                          <rect width="40" height="14" rx="4" fill="#06B6D4" />
                          <text x="20" y="10" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">
                            CIBLE
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right: Live Telemetry & Route Inspector */}
          <div className="lg:col-span-4 space-y-4">
            {/* Packet Telemetry Panel */}
            <div className="rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-glass p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#0B1D3F]/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#0066FF]" />
                  <h3 className="font-display font-bold text-base text-[#0B1D3F]">
                    Télémétrie du Paquet
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                    status === 'Livré avec succès'
                      ? 'bg-emerald-50 text-emerald-700'
                      : status === 'Route inaccessible'
                      ? 'bg-red-50 text-red-700'
                      : status === 'En transit'
                      ? 'bg-[#0066FF]/10 text-[#0066FF]'
                      : 'bg-slate-100 text-[#334E7B]'
                  }`}
                >
                  {status === 'Livré avec succès' && <CheckCircle2 className="w-3 h-3" />}
                  {status === 'Route inaccessible' && <AlertCircle className="w-3 h-3" />}
                  {status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#FAFBFD] border border-[#0B1D3F]/8">
                  <div className="text-[#5B7093]">IP Source</div>
                  <div className="font-mono font-bold text-[#0066FF] mt-0.5">{sourceNode.ip}</div>
                  <div className="text-[11px] text-[#334E7B] truncate">{sourceNode.shortLabel}</div>
                </div>
                <div className="p-3 rounded-lg bg-[#FAFBFD] border border-[#0B1D3F]/8">
                  <div className="text-[#5B7093]">IP Destination</div>
                  <div className="font-mono font-bold text-[#0891B2] mt-0.5">{targetNode.ip}</div>
                  <div className="text-[11px] text-[#334E7B] truncate">{targetNode.shortLabel}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#F1F6FC] border border-[#0066FF]/15">
                  <div className="text-[#334E7B]">Sauts (Router Hops)</div>
                  <div className="font-display font-bold text-lg text-[#0B1D3F]">
                    {route.reachable ? route.hops.length : '—'}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#ECFEFF] border border-[#06B6D4]/20">
                  <div className="text-[#334E7B]">Latence simulée</div>
                  <div className="font-display font-bold text-lg text-[#0891B2]">
                    {route.reachable ? `${route.totalLatencyMs} ms` : '∞'}
                  </div>
                </div>
              </div>

              {/* Selected Route Hop-by-Hop */}
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5B7093] mb-2">
                  <Route className="w-3.5 h-3.5 text-[#0066FF]" />
                  Chemin Sélectionné (OSPF/BGP)
                </div>

                {route.reachable ? (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {route.pathNodes.map((n, i) => {
                      const reached = isSimulating ? i <= hopIndex : status === 'Livré avec succès';
                      const hopLink = i < route.hops.length ? route.hops[i] : null;
                      return (
                        <div
                          key={n.id}
                          className={`px-3 py-2 rounded-lg border text-xs transition-colors ${
                            reached
                              ? 'bg-[#EFF6FF] border-[#0066FF]/30 text-[#0B1D3F]'
                              : 'bg-[#FAFBFD] border-[#0B1D3F]/8 text-[#334E7B]'
                          }`}
                        >
                          <div className="flex items-center justify-between font-semibold">
                            <span>
                              {i + 1}. {n.shortLabel}
                            </span>
                            <span className="font-mono text-[10px] text-[#0066FF]">{n.asNumber}</span>
                          </div>
                          {hopLink && (
                            <div className="text-[10px] text-[#5B7093] mt-0.5">
                              ↳ {hopLink.medium} ({hopLink.bandwidth} • {hopLink.latencyMs} ms)
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                    Toutes les liaisons vers cette destination sont coupées. Rétablissez un lien en cliquant dessus.
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-[#0B1D3F]/10 flex items-center gap-2 text-[11px] text-[#1E3F7D]">
                <ShieldCheck className="w-4 h-4 text-[#0066FF] shrink-0" />
                <span>
                  {route.encryptedEndToEnd
                    ? 'Chiffrement IPsec actif sur l’ensemble du trajet sélectionné.'
                    : 'Transit cœur opérateur MPLS (sans chiffrement IPsec sur un tronçon).'}
                </span>
              </div>
            </div>

            {/* Selected Device Inspector */}
            <div className="rounded-xl bg-white border border-[#0B1D3F]/10 p-4 text-xs">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#0066FF]">
                Équipement inspecté
              </div>
              <div className="font-display font-bold text-sm text-[#0B1D3F] mt-0.5">
                {inspectedNode.label}
              </div>
              <div className="font-mono text-[11px] text-[#5B7093] mt-0.5">
                {inspectedNode.city} • {inspectedNode.ip} • {inspectedNode.asNumber}
              </div>
              <p className="mt-1.5 text-[#334E7B] leading-relaxed">{inspectedNode.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
