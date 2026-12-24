# Explaner3D

Engine video edukasi 3D vertikal (9:16) berbasis **Three.js (PBR Realistis + HDRI)** dan **Remotion**, dirancang untuk dirender cepat melalui **Google Colab (T4 GPU)**.

## Struktur Folder
- `public/audio/` : File voiceover (`.mp3` / `.wav`)
- `public/models/` : Aset 3D (`.glb`)
- `src/engine/PBRStage.tsx` : Stage 3D standar (HDRI, Shadow, ACES Filmic Tone Mapping)
- `src/scenes/EpisodeScene.tsx` : Kode adegan episode aktif
- `src/Root.tsx` : Konfigurasi komposisi video (1080x1920, 30 fps)

## Cara Render di Google Colab (T4 GPU)
```python
!git clone https://github.com/dramacin99/Explaner3D.git project
%cd project

!curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
!sudo apt-get install -y nodejs libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libasound2
!npm install
!mkdir -p out
!npx remotion render src/index.ts MainEpisode out/final-video.mp4 --gl=angle

from google.colab import files
files.download('out/final-video.mp4')
```
