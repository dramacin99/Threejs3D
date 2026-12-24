import React from 'react';
import * as THREE from 'three';
import { ThreeCanvas } from '@remotion/three';
import { Environment, ContactShadows } from '@react-three/drei';
import { useVideoConfig } from 'remotion';

interface PBRStageProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  envPreset?: 'studio' | 'warehouse' | 'city' | 'sunset';
}

export const PBRStage: React.FC<PBRStageProps> = ({
  children,
  cameraPosition = [0, 1.5, 5],
  envPreset = 'studio',
}) => {
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows
      camera={{ position: cameraPosition, fov: 38 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
    >
      {/* HDRI Environment untuk pantulan logam & material PBR realistis */}
      <Environment preset={envPreset} />

      {/* Key Light utama + Shadow */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      {/* Rim Light halus dari belakang */}
      <directionalLight position={[-4, 3, -5]} intensity={0.8} color="#d0e4ff" />

      {children}

      {/* Bayangan kontak lembut di lantai */}
      <ContactShadows position={[0, -1, 0]} opacity={0.5} scale={10} blur={2} />
    </ThreeCanvas>
  );
};
