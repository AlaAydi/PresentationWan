import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { GLOBE_LINKS, GLOBE_NODES, GlobeNode } from '../../data/networkData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const GLOBE_RADIUS = 2.05;

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

/**
 * Generates a bright, high-resolution procedural world map texture for the 3D Earth
 * (cerulean ice-blue oceans with crisp porcelain-white continents and subtle coordinate lines).
 */
function createBrightEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Ocean gradient (bright aerospace ice-cerulean)
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  oceanGrad.addColorStop(0, '#E4F0FE');
  oceanGrad.addColorStop(0.5, '#C8E0FA');
  oceanGrad.addColorStop(1, '#E2EEFD');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Fine graticule grid
  ctx.strokeStyle = 'rgba(0, 102, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * canvas.width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * canvas.height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Simplified continental polygons (lon, lat)
  const continents: Array<Array<[number, number]>> = [
    // North America
    [
      [-168, 66], [-150, 71], [-125, 70], [-95, 73], [-80, 63], [-64, 60], [-55, 51],
      [-66, 44], [-75, 36], [-81, 25], [-84, 30], [-90, 29], [-97, 26], [-96, 19],
      [-87, 21], [-83, 10], [-78, 8], [-85, 11], [-94, 15], [-105, 20], [-115, 31],
      [-124, 41], [-125, 49], [-138, 59], [-160, 56]
    ],
    // Greenland
    [[-52, 60], [-44, 60], [-22, 70], [-18, 81], [-55, 82], [-68, 76], [-56, 67]],
    // South America
    [
      [-79, 9], [-72, 12], [-62, 10], [-50, 1], [-35, -6], [-39, -15], [-42, -23],
      [-52, -33], [-64, -42], [-68, -54], [-74, -52], [-73, -38], [-71, -20], [-81, -5]
    ],
    // Europe
    [
      [-9, 36], [-9, 43], [-2, 43], [-5, 48], [2, 51], [8, 54], [10, 58], [5, 61],
      [15, 69], [28, 71], [42, 67], [58, 69], [60, 55], [45, 48], [38, 45], [29, 41],
      [23, 37], [16, 38], [12, 44], [5, 43], [0, 39], [-5, 36]
    ],
    // UK & Ireland
    [[-6, 50], [1, 51], [0, 58], [-6, 57], [-10, 52]],
    // Africa
    [
      [-17, 15], [-13, 28], [-6, 36], [10, 37], [12, 33], [25, 32], [33, 31], [43, 12],
      [51, 12], [41, -2], [40, -14], [35, -24], [28, -33], [18, -35], [14, -22],
      [12, -6], [9, 4], [2, 6], [-8, 4], [-15, 11]
    ],
    // Madagascar
    [[44, -25], [49, -13], [50, -19], [46, -25]],
    // Asia
    [
      [28, 41], [40, 42], [48, 40], [52, 36], [60, 55], [68, 70], [105, 75], [140, 72],
      [172, 66], [162, 55], [142, 54], [135, 44], [129, 35], [122, 39], [120, 31],
      [115, 22], [108, 17], [104, 2], [98, 15], [90, 22], [80, 10], [77, 8], [72, 20],
      [66, 25], [56, 26], [48, 29], [44, 13], [35, 28], [34, 36]
    ],
    // Japan
    [[130, 32], [136, 34], [141, 38], [145, 44], [140, 43], [136, 37], [131, 34]],
    // Indonesia / Maritime SE Asia
    [[96, 5], [105, -6], [116, -8], [118, 1], [108, 2]],
    // Australia
    [
      [114, -22], [129, -14], [136, -12], [143, -11], [153, -26], [150, -37],
      [139, -35], [129, -32], [115, -34], [113, -26]
    ]
  ];

  const project = (lon: number, lat: number): [number, number] => [
    ((lon + 180) / 360) * canvas.width,
    ((90 - lat) / 180) * canvas.height
  ];

  // Continent soft shadow & crisp fill
  ctx.save();
  ctx.shadowColor = 'rgba(0, 82, 204, 0.14)';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = 'rgba(0, 102, 255, 0.30)';
  ctx.lineWidth = 2;

  for (const poly of continents) {
    ctx.beginPath();
    poly.forEach(([lon, lat], idx) => {
      const [x, y] = project(lon, lat);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

interface PacketOnArcProps {
  curve: THREE.QuadraticBezierCurve3;
  speed: number;
  offset: number;
  color: string;
  reducedMotion: boolean;
}

const PacketOnArc: React.FC<PacketOnArcProps> = ({
  curve,
  speed,
  offset,
  color,
  reducedMotion
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = reducedMotion ? 0.5 : (clock.getElapsedTime() * speed + offset) % 1;
    const pos = curve.getPoint(t);
    meshRef.current.position.copy(pos);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.042, 14, 14]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.6}
        roughness={0.2}
      />
    </mesh>
  );
};

interface GlobeSceneProps {
  selectedNodeId: string | null;
  onSelectNode: (node: GlobeNode) => void;
  reducedMotion: boolean;
}

const GlobeScene: React.FC<GlobeSceneProps> = ({
  selectedNodeId,
  onSelectNode,
  reducedMotion
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const earthTexture = useMemo(() => createBrightEarthTexture(), []);

  const nodePositions = useMemo(() => {
    const map = new Map<string, THREE.Vector3>();
    GLOBE_NODES.forEach((n) => {
      map.set(n.id, latLonToVector3(n.lat, n.lon, GLOBE_RADIUS + 0.02));
    });
    return map;
  }, []);

  const arcData = useMemo(() => {
    return GLOBE_LINKS.map((link, idx) => {
      const start = nodePositions.get(link.from);
      const end = nodePositions.get(link.to);
      if (!start || !end) return null;

      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(GLOBE_RADIUS + 0.28 + dist * 0.19);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(48).map((p) => [p.x, p.y, p.z] as [number, number, number]);

      return {
        key: `${link.from}-${link.to}`,
        curve,
        points,
        speed: 0.22 + (idx % 4) * 0.05,
        offset: (idx * 0.17) % 1,
        color: idx % 2 === 0 ? '#0066FF' : '#06B6D4'
      };
    }).filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [nodePositions]);

  const particleGeometry = useMemo(() => {
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.65 + (i % 7) * 0.22;
      const theta = (i * 2.39996) % (Math.PI * 2);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.095;
      // Subtle mouse responsiveness
      const targetX = state.pointer.y * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.18 + targetX,
        0.04
      );
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.03;
    }
  });

  return (
    <>
      <ambientLight intensity={1.15} color="#ffffff" />
      <hemisphereLight args={['#ffffff', '#b8d7fc', 0.85]} />
      <directionalLight position={[6, 5, 6]} intensity={1.1} color="#ffffff" />
      <directionalLight position={[-5, -3, -4]} intensity={0.45} color="#38BDF8" />

      <group ref={groupRef} rotation={[0.18, -0.35, 0]}>
        {/* Primary Ceramic/Ocean Globe */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
          <meshStandardMaterial
            map={earthTexture}
            roughness={0.55}
            metalness={0.08}
          />
        </mesh>

        {/* Subtle Wireframe Meridian Shell */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS + 0.012, 24, 18]} />
          <meshBasicMaterial
            color="#0066FF"
            wireframe
            transparent
            opacity={0.07}
          />
        </mesh>

        {/* Soft Cyan Atmospheric Halo */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS + 0.11, 48, 48]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.11}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Geodesic WAN Communication Arcs & Packets */}
        {arcData.map((arc) => (
          <React.Fragment key={arc.key}>
            <Line
              points={arc.points}
              color={arc.color}
              lineWidth={1.6}
              transparent
              opacity={0.65}
            />
            <PacketOnArc
              curve={arc.curve}
              speed={arc.speed}
              offset={arc.offset}
              color={arc.color}
              reducedMotion={reducedMotion}
            />
          </React.Fragment>
        ))}

        {/* Glowing City Network Nodes */}
        {GLOBE_NODES.map((node) => {
          const pos = nodePositions.get(node.id);
          if (!pos) return null;
          const isSelected = selectedNodeId === node.id;

          return (
            <group key={node.id} position={pos}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectNode(node);
                }}
              >
                <sphereGeometry args={[isSelected ? 0.072 : 0.052, 16, 16]} />
                <meshStandardMaterial
                  color={isSelected ? '#06B6D4' : '#0066FF'}
                  emissive={isSelected ? '#06B6D4' : '#0066FF'}
                  emissiveIntensity={1.5}
                />
              </mesh>
              <mesh>
                <ringGeometry args={[0.068, 0.092, 24]} />
                <meshBasicMaterial
                  color="#0066FF"
                  transparent
                  opacity={0.38}
                  side={THREE.DoubleSide}
                />
              </mesh>
              {(node.id === 'tunis' || node.id === 'paris' || node.id === 'dubai' || node.id === 'newyork' || isSelected) && (
                <Html
                  distanceFactor={7.5}
                  position={[0, 0.12, 0]}
                  center
                  style={{ pointerEvents: 'none' }}
                >
                  <div className="px-2 py-0.5 rounded bg-white/92 backdrop-blur-xs border border-[#0066FF]/25 shadow-sm text-[10px] font-semibold text-[#0B1D3F] whitespace-nowrap">
                    {node.city}
                  </div>
                </Html>
              )}
            </group>
          );
        })}
      </group>

      {/* Subtle Ambient Telemetry Particles */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          color="#0066FF"
          size={0.032}
          transparent
          opacity={0.38}
          sizeAttenuation
        />
      </points>

      <OrbitControls
        enablePan={false}
        minDistance={3.4}
        maxDistance={7.2}
        zoomSpeed={0.65}
        rotateSpeed={0.6}
      />
    </>
  );
};

export const Earth3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [selectedNode, setSelectedNode] = useState<GlobeNode>(GLOBE_NODES[0]);
  const [webglError, setWebglError] = useState(false);

  return (
    <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[560px]">
      {/* Soft Studio Atmospheric Glow */}
      <div
        className="absolute inset-8 rounded-full bg-gradient-radial from-[#0066FF]/12 via-[#06B6D4]/8 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {!webglError ? (
        <Canvas
          camera={{ position: [0, 0.4, 5.2], fov: 44 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', () => setWebglError(true));
          }}
        >
          <GlobeScene
            selectedNodeId={selectedNode.id}
            onSelectNode={setSelectedNode}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      ) : (
        <div className="w-full h-full flex items-center justify-center rounded-2xl bg-[#F1F6FC] border border-[#0B1D3F]/10 p-8 text-center">
          <div>
            <p className="font-display font-semibold text-[#0B1D3F]">
              Globe WAN 3D Intercontinental
            </p>
            <p className="text-xs text-[#5B7093] mt-1">
              8 nœuds métropolitains reliés par dorsales optiques sous-marines.
            </p>
          </div>
        </div>
      )}

      {/* Selected Node Floating Telemetry Chip */}
      <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:w-72 glass-panel rounded-xl p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0066FF]">
            Nœud WAN Actif (Cliquer un point)
          </span>
          <span className="font-mono text-[10px] text-[#0891B2] bg-[#06B6D4]/12 px-1.5 py-0.5 rounded">
            {selectedNode.ipRange}
          </span>
        </div>
        <div className="mt-1 font-display font-bold text-sm text-[#0B1D3F]">
          {selectedNode.city}, {selectedNode.country}
        </div>
        <div className="text-xs text-[#334E7B] mt-0.5">{selectedNode.role}</div>
        <div className="mt-2 pt-2 border-t border-[#0B1D3F]/8 flex items-center justify-between text-[11px] text-[#5B7093]">
          <span>Glisser : pivoter</span>
          <span>Molette : zoomer</span>
        </div>
      </div>
    </div>
  );
};
