import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { PBRStage } from '../engine/PBRStage';

export const EpisodeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rotY = (frame / fps) * 1.2;

  return (
    <AbsoluteFill style={{ backgroundColor: '#121418' }}>
      <PBRStage envPreset="warehouse">
        {/* Objek tes logam realistis (metallic + roughness rendah) */}
        <mesh rotation={[0.4, rotY, 0]} castShadow receiveShadow>
          <torusKnotGeometry args={[0.9, 0.3, 128, 32]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </PBRStage>
    </AbsoluteFill>
  );
};
