import React from 'react';
import { Composition } from 'remotion';
import { EpisodeScene } from './scenes/EpisodeScene';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainEpisode"
      component={EpisodeScene}
      durationInFrames={150} // 5 detik @ 30fps untuk tes awal
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
