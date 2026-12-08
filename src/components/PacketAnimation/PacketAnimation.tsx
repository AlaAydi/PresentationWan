import React from 'react';
import { motion } from 'framer-motion';
import { SimNode } from '../../data/networkData';

interface PacketAnimationProps {
  pathNodes: SimNode[];
  isAnimating: boolean;
  progressIndex: number;
  encrypted: boolean;
}

export const PacketAnimation: React.FC<PacketAnimationProps> = ({
  pathNodes,
  isAnimating,
  progressIndex,
  encrypted
}) => {
  if (!isAnimating || pathNodes.length < 2) return null;

  const currentIdx = Math.min(progressIndex, pathNodes.length - 1);
  const currentNode = pathNodes[currentIdx];

  return (
    <g>
      <motion.g
        initial={false}
        animate={{ x: currentNode.x, y: currentNode.y }}
        transition={{ duration: 0.62, ease: 'easeInOut' }}
      >
        <circle
          r="15"
          fill={encrypted ? '#0066FF' : '#0891B2'}
          fillOpacity="0.18"
        />
        <circle
          r="8"
          fill={encrypted ? '#0066FF' : '#0891B2'}
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <rect
          x="-28"
          y="-30"
          width="56"
          height="17"
          rx="4"
          fill="#0B1D3F"
        />
        <text
          x="0"
          y="-18.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          {encrypted ? 'IPsec PKT' : 'IP PKT'}
        </text>
      </motion.g>
    </g>
  );
};
