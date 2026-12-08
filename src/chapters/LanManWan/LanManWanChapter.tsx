import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';
import { LAN_MAN_WAN_TABLE } from '../../data/networkData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type ScaleMode = 'LAN' | 'MAN' | 'WAN';

const SCALE_DETAILS: Record<
  ScaleMode,
  { title: string; range: string; speed: string; latency: string; desc: string; color: string }
> = {
  LAN: {
    title: 'Local Area Network (LAN)',
    range: '< 1 km (Salle, bâtiment, campus)',
    speed: '1 Gbps à 100 Gbps',
    latency: '< 1 ms',
    desc: 'Propriété privée totale : câblage Ethernet RJ45/fibre interne et bornes Wi-Fi administrés localement.',
    color: '#06B6D4'
  },
  MAN: {
    title: 'Metropolitan Area Network (MAN)',
    range: '1 à 50 km (Ville / Agglomération)',
    speed: '100 Mbps à 100 Gbps',
    latency: '1 à 5 ms',
    desc: 'Anneau optique métropolitain (Metro Ethernet, QinQ) interconnectant plusieurs campus ou sites municipaux.',
    color: '#0066FF'
  },
  WAN: {
    title: 'Wide Area Network (WAN)',
    range: '> 50 km (Pays, continents, planète)',
    speed: 'Quelques Mbps à 400 Gbps',
    latency: '10 à 150+ ms',
    desc: 'Dorsales longue distance opérées par des FAI : fibre sous-marine DWDM, MPLS, SD-WAN, 4G/5G et satellite.',
    color: '#1E3F7D'
  }
};

const ScaleScene: React.FC<{ mode: ScaleMode; reducedMotion: boolean }> = ({
  mode,
  reducedMotion
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const ringPoints = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      pts.push([Math.cos(a) * 1.45, 0.12, Math.sin(a) * 1.45]);
    }
    return pts;
  }, []);

  const wanCurves = useMemo(() => {
    const p1 = new THREE.Vector3(-2.1, 0.2, 0.6);
    const p2 = new THREE.Vector3(0.2, 0.2, -1.2);
    const p3 = new THREE.Vector3(2.1, 0.2, 0.7);
    const c1 = new THREE.QuadraticBezierCurve3(p1, new THREE.Vector3(-0.9, 1.45, -0.3), p2);
    const c2 = new THREE.QuadraticBezierCurve3(p2, new THREE.Vector3(1.15, 1.45, -0.25), p3);
    const c3 = new THREE.QuadraticBezierCurve3(p1, new THREE.Vector3(0, 1.15, 1.35), p3);
    return [c1, c2, c3];
  }, []);

  useFrame(({ clock }, delta) => {
    if (!reducedMotion && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
    }
    if (pulseRef.current) {
      const t = reducedMotion ? 0.5 : (clock.getElapsedTime() * 0.55) % 1;
      if (mode === 'LAN') {
        pulseRef.current.position.set(Math.cos(t * Math.PI * 2) * 0.6, 0.3, Math.sin(t * Math.PI * 2) * 0.6);
      } else if (mode === 'MAN') {
        const a = t * Math.PI * 2;
        pulseRef.current.position.set(Math.cos(a) * 1.45, 0.16, Math.sin(a) * 1.45);
      } else {
        const pos = wanCurves[0].getPoint(t);
        pulseRef.current.position.copy(pos);
      }
    }
  });

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[5, 8, 5]} intensity={1.1} />
      <gridHelper args={[6, 16, '#93C5FD', '#E2E8F0']} position={[0, -0.02, 0]} />

      <group ref={groupRef}>
        {mode === 'LAN' && (
          <group>
            {/* Central Campus Building Footprint */}
            <mesh position={[0, 0.04, 0]}>
              <boxGeometry args={[2.2, 0.08, 2.2]} />
              <meshStandardMaterial color="#EFF6FF" roughness={0.5} />
            </mesh>
            {/* Core Switch */}
            <mesh position={[0, 0.35, 0]}>
              <boxGeometry args={[0.45, 0.32, 0.45]} />
              <meshStandardMaterial color="#0066FF" roughness={0.3} />
            </mesh>
            {/* 4 Workstations */}
            {[
              [-0.7, -0.7],
              [0.7, -0.7],
              [-0.7, 0.7],
              [0.7, 0.7]
            ].map(([x, z], i) => (
              <group key={i} position={[x, 0.22, z]}>
                <mesh>
                  <boxGeometry args={[0.28, 0.26, 0.28]} />
                  <meshStandardMaterial color="#06B6D4" roughness={0.35} />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {mode === 'MAN' && (
          <group>
            {/* Metro Optical Ring */}
            <Line points={ringPoints} color="#0066FF" lineWidth={2} />
            {[0, 1, 2, 3, 4].map((idx) => {
              const angle = (idx / 5) * Math.PI * 2;
              const x = Math.cos(angle) * 1.45;
              const z = Math.sin(angle) * 1.45;
              const height = 0.45 + (idx % 3) * 0.22;
              return (
                <group key={idx} position={[x, height / 2, z]}>
                  <mesh>
                    <boxGeometry args={[0.38, height, 0.38]} />
                    <meshStandardMaterial color={idx === 0 ? '#0066FF' : '#38BDF8'} roughness={0.35} />
                  </mesh>
                </group>
              );
            })}
          </group>
        )}

        {mode === 'WAN' && (
          <group>
            {/* Three Continental Hubs */}
            {[
              { pos: [-2.1, 0.2, 0.6] as [number, number, number], col: '#0066FF' },
              { pos: [0.2, 0.2, -1.2] as [number, number, number], col: '#06B6D4' },
              { pos: [2.1, 0.2, 0.7] as [number, number, number], col: '#1E3F7D' }
            ].map((hub, i) => (
              <group key={i} position={hub.pos}>
                <mesh>
                  <cylinderGeometry args={[0.26, 0.32, 0.36, 20]} />
                  <meshStandardMaterial color={hub.col} roughness={0.3} />
                </mesh>
              </group>
            ))}
            {wanCurves.map((curve, idx) => {
              const pts = curve.getPoints(40).map((p) => [p.x, p.y, p.z] as [number, number, number]);
              return (
                <Line
                  key={idx}
                  points={pts}
                  color={idx === 2 ? '#06B6D4' : '#0066FF'}
                  lineWidth={2}
                />
              );
            })}
          </group>
        )}

        {/* Animated Signal Pulse */}
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={1.6} />
        </mesh>
      </group>

      <OrbitControls enablePan={false} minDistance={3.2} maxDistance={7} />
    </>
  );
};

export const LanManWanChapter: React.FC = () => {
  const [scale, setScale] = useState<ScaleMode>('WAN');
  const reducedMotion = useReducedMotion();
  const meta = CHAPTERS_META[1];
  const current = SCALE_DETAILS[scale];

  return (
    <ChapterSection meta={meta} alternateBg>
      {/* Interactive 3D Comparison Stage */}
      <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-12">
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#0066FF]">
              Comparaison 3D Interactive
            </div>
            <p className="text-sm text-[#334E7B] leading-relaxed">
              Sélectionnez une échelle réseau pour observer son organisation spatiale, sa couverture géographique et ses ordres de grandeur physiques.
            </p>
          </div>

          <div className="space-y-2.5">
            {(['LAN', 'MAN', 'WAN'] as ScaleMode[]).map((mode) => {
              const active = scale === mode;
              const info = SCALE_DETAILS[mode];
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setScale(mode)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    active
                      ? 'bg-white border-[#0066FF] shadow-card-subtle'
                      : 'bg-white/60 border-[#0B1D3F]/10 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm text-[#0B1D3F]">
                      {info.title}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded ${
                        active ? 'bg-[#0066FF] text-white' : 'bg-[#F1F6FC] text-[#334E7B]'
                      }`}
                    >
                      {info.latency}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#0066FF]">{info.range}</div>
                  <p className="mt-1.5 text-xs text-[#334E7B] leading-relaxed">{info.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#0B1D3F]/10 shadow-card-subtle overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-[#0B1D3F]/8 flex flex-wrap items-center justify-between gap-2 bg-[#FAFBFD]">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066FF]">
                Modèle 3D Temps Réel • {scale}
              </span>
              <div className="font-display font-bold text-sm text-[#0B1D3F]">
                {current.title}
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="font-mono px-2.5 py-1 rounded bg-[#F1F6FC] text-[#0B1D3F]">
                Débit : {current.speed}
              </span>
              <span className="font-mono px-2.5 py-1 rounded bg-[#ECFEFF] text-[#0891B2]">
                Latence : {current.latency}
              </span>
            </div>
          </div>

          <div className="relative h-[320px] sm:h-[360px] bg-gradient-to-b from-white to-[#EFF6FF]">
            <Canvas camera={{ position: [0, 2.7, 4.4], fov: 44 }}>
              <ScaleScene mode={scale} reducedMotion={reducedMotion} />
            </Canvas>
            <div className="absolute bottom-3 left-4 text-[11px] text-[#5B7093] bg-white/85 px-2.5 py-1 rounded border border-[#0B1D3F]/10">
              Pivotez la scène 3D à la souris pour comparer l’architecture {scale}
            </div>
          </div>
        </div>
      </div>

      {/* Full Academic Comparison Table */}
      <div className="rounded-xl bg-white border border-[#0B1D3F]/12 shadow-card-subtle overflow-hidden">
        <div className="px-6 py-4 bg-[#FAFBFD] border-b border-[#0B1D3F]/10 flex items-center justify-between">
          <h3 className="font-display font-bold text-base text-[#0B1D3F]">
            Tableau Comparatif Synthétique : LAN vs MAN vs WAN
          </h3>
          <span className="text-xs font-medium text-[#5B7093]">
            Référentiel académique d’ingénierie réseau
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0B1D3F] text-white text-xs uppercase tracking-wider">
                <th className="py-3.5 px-5 font-semibold">Critère d’analyse</th>
                <th className="py-3.5 px-5 font-semibold">LAN (Local Area Network)</th>
                <th className="py-3.5 px-5 font-semibold">MAN (Metropolitan Area Network)</th>
                <th className="py-3.5 px-5 font-semibold bg-[#0066FF]">WAN (Wide Area Network)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B1D3F]/8 text-xs sm:text-sm">
              {LAN_MAN_WAN_TABLE.map((row, idx) => (
                <tr key={row.criterion} className={idx % 2 === 1 ? 'bg-[#FAFBFD]' : 'bg-white'}>
                  <td className="py-3.5 px-5 font-semibold text-[#0B1D3F]">{row.criterion}</td>
                  <td className="py-3.5 px-5 text-[#334E7B]">{row.lan}</td>
                  <td className="py-3.5 px-5 text-[#334E7B]">{row.man}</td>
                  <td className="py-3.5 px-5 text-[#0B1D3F] font-medium bg-[#F1F6FC]/55">
                    {row.wan}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ChapterSection>
  );
};
