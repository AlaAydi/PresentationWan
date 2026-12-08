import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Cpu } from 'lucide-react';
import { ChapterSection } from '../../components/ChapterSection/ChapterSection';
import { CHAPTERS_META } from '../../data/chapters';
import { WAN_DEVICES, WanDevice } from '../../data/networkData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const DeviceMesh: React.FC<{ deviceId: string; reducedMotion: boolean }> = ({
  deviceId,
  reducedMotion
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!reducedMotion && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      {deviceId === 'router' && (
        <group>
          {/* Enterprise Chassis */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.1, 0.42, 1.35]} />
            <meshStandardMaterial color="#1E3F7D" metalness={0.45} roughness={0.35} />
          </mesh>
          {/* Front Faceplate */}
          <mesh position={[0, 0, 0.69]}>
            <boxGeometry args={[1.95, 0.28, 0.04]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.4} />
          </mesh>
          {/* Status LEDs & SFP Ports */}
          {[-0.6, -0.3, 0, 0.3, 0.6].map((x, idx) => (
            <mesh key={idx} position={[x, 0, 0.72]}>
              <boxGeometry args={[0.16, 0.12, 0.03]} />
              <meshStandardMaterial
                color={idx < 2 ? '#06B6D4' : '#0066FF'}
                emissive={idx < 2 ? '#06B6D4' : '#0066FF'}
                emissiveIntensity={0.8}
              />
            </mesh>
          ))}
          {/* Dual Antennas */}
          {[-0.75, 0.75].map((x, idx) => (
            <mesh key={idx} position={[x, 0.65, -0.45]}>
              <cylinderGeometry args={[0.045, 0.055, 0.95, 12]} />
              <meshStandardMaterial color="#0B1D3F" metalness={0.5} roughness={0.3} />
            </mesh>
          ))}
        </group>
      )}

      {deviceId === 'modem' && (
        <group>
          <mesh>
            <boxGeometry args={[1.65, 0.32, 1.1]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.35} metalness={0.15} />
          </mesh>
          <mesh position={[0, 0.17, 0]}>
            <boxGeometry args={[1.55, 0.03, 0.98]} />
            <meshStandardMaterial color="#0066FF" />
          </mesh>
          {[-0.45, -0.15, 0.15, 0.45].map((x, i) => (
            <mesh key={i} position={[x, 0, 0.56]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial
                color={i === 3 ? '#10B981' : '#06B6D4'}
                emissive={i === 3 ? '#10B981' : '#06B6D4'}
                emissiveIntensity={1.4}
              />
            </mesh>
          ))}
        </group>
      )}

      {deviceId === 'firewall' && (
        <group>
          <mesh>
            <boxGeometry args={[2.0, 0.46, 1.3]} />
            <meshStandardMaterial color="#0B1D3F" metalness={0.5} roughness={0.3} />
          </mesh>
          {/* Glowing Security Shield Core */}
          <mesh position={[0, 0.45, 0]}>
            <octahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial
              color="#0066FF"
              emissive="#0066FF"
              emissiveIntensity={0.9}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 0, 0.66]}>
            <boxGeometry args={[1.8, 0.14, 0.04]} />
            <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={0.7} />
          </mesh>
        </group>
      )}

      {deviceId === 'l3switch' && (
        <group>
          <mesh>
            <boxGeometry args={[2.3, 0.36, 1.25]} />
            <meshStandardMaterial color="#334E7B" metalness={0.5} roughness={0.3} />
          </mesh>
          {/* 12 Switch Ports Matrix */}
          {Array.from({ length: 8 }).map((_, idx) => {
            const x = -0.85 + idx * 0.24;
            return (
              <mesh key={idx} position={[x, 0, 0.64]}>
                <boxGeometry args={[0.14, 0.12, 0.04]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#06B6D4' : '#0066FF'}
                  emissive={idx % 2 === 0 ? '#06B6D4' : '#0066FF'}
                  emissiveIntensity={0.6}
                />
              </mesh>
            );
          })}
        </group>
      )}

      {deviceId === 'transceiver' && (
        <group rotation={[0, 0, Math.PI / 14]}>
          {/* SFP+ Metallic Body */}
          <mesh position={[-0.2, 0, 0]}>
            <boxGeometry args={[1.7, 0.34, 0.48]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.2} />
          </mesh>
          {/* Blue Bail Latch */}
          <mesh position={[0.72, 0, 0]}>
            <boxGeometry args={[0.25, 0.36, 0.52]} />
            <meshStandardMaterial color="#0066FF" roughness={0.3} />
          </mesh>
          {/* Emitted Optical Laser Beam */}
          <mesh position={[1.45, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 1.2, 16]} />
            <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={1.8} />
          </mesh>
        </group>
      )}

      {deviceId === 'satellite-dish' && (
        <group>
          {/* Base Mast */}
          <mesh position={[0, -0.55, 0]}>
            <cylinderGeometry args={[0.12, 0.22, 0.7, 16]} />
            <meshStandardMaterial color="#334E7B" metalness={0.5} roughness={0.4} />
          </mesh>
          {/* Parabolic Dish / Phased Array */}
          <mesh position={[0, 0, 0]} rotation={[Math.PI / 5, 0, 0]}>
            <cylinderGeometry args={[0.95, 0.35, 0.28, 32]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.2} />
          </mesh>
          {/* Feed Horn / Signal Emitter */}
          <mesh position={[0, 0.52, 0.38]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#0066FF" emissive="#0066FF" emissiveIntensity={1.6} />
          </mesh>
        </group>
      )}
    </group>
  );
};

export const WanDevicesChapter: React.FC = () => {
  const meta = CHAPTERS_META[5];
  const [selectedDevice, setSelectedDevice] = useState<WanDevice>(WAN_DEVICES[0]);
  const reducedMotion = useReducedMotion();

  return (
    <ChapterSection meta={meta} alternateBg>
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Device Cards Selector */}
        <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
          {WAN_DEVICES.map((device) => {
            const active = selectedDevice.id === device.id;
            return (
              <button
                key={device.id}
                type="button"
                onClick={() => setSelectedDevice(device)}
                className={`text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                  active
                    ? 'bg-white border-[#0066FF] shadow-card-subtle'
                    : 'bg-white/70 border-[#0B1D3F]/10 hover:bg-white'
                }`}
              >
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0066FF]">
                    {device.osiLayer}
                  </div>
                  <div className="font-display font-bold text-sm text-[#0B1D3F] mt-0.5">
                    {device.name}
                  </div>
                  <div className="text-xs text-[#5B7093] mt-0.5">{device.roleTitle}</div>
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

        {/* Right: 3D Interactive Hardware Stage + Specs */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#0B1D3F]/12 shadow-card-subtle overflow-hidden flex flex-col">
          <div className="px-6 py-4 bg-[#FAFBFD] border-b border-[#0B1D3F]/10 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066FF]">
                Inspection Matérielle 3D
              </span>
              <h3 className="font-display font-bold text-lg text-[#0B1D3F]">
                {selectedDevice.name}
              </h3>
            </div>
            <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#F1F6FC] text-[#0066FF] border border-[#0066FF]/15">
              {selectedDevice.osiLayer}
            </span>
          </div>

          <div className="relative h-[280px] sm:h-[320px] bg-gradient-to-b from-white to-[#EFF6FF]">
            <Canvas camera={{ position: [0, 1.35, 3.6], fov: 42 }}>
              <ambientLight intensity={1.15} />
              <directionalLight position={[4, 6, 5]} intensity={1.15} />
              <directionalLight position={[-4, -2, -3]} intensity={0.45} color="#38BDF8" />
              <gridHelper args={[6, 14, '#93C5FD', '#E2E8F0']} position={[0, -0.9, 0]} />
              <DeviceMesh deviceId={selectedDevice.id} reducedMotion={reducedMotion} />
              <OrbitControls enablePan={false} minDistance={2.2} maxDistance={5.5} />
            </Canvas>
            <div className="absolute bottom-3 left-4 text-[11px] text-[#5B7093] bg-white/85 px-2.5 py-1 rounded border border-[#0B1D3F]/10">
              Glisser pour faire pivoter l’équipement en 3D
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B7093] mb-1">
                  Description technique
                </h4>
                <p className="text-xs sm:text-sm text-[#334E7B] leading-relaxed">
                  {selectedDevice.description}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5B7093] mb-1">
                  Rôle dans le WAN
                </h4>
                <p className="text-xs sm:text-sm text-[#0B1D3F] font-medium leading-relaxed">
                  {selectedDevice.wanFunction}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#0B1D3F]/10 flex flex-wrap gap-2">
              {selectedDevice.specs.map((spec) => (
                <span
                  key={spec}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-lg bg-[#F1F6FC] text-[#1E3F7D]"
                >
                  <Cpu className="w-3.5 h-3.5 text-[#0066FF]" />
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
};
