import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// Menggunakan 'angle' agar Chromium di Google Colab memanfaatkan akselerasi GPU
Config.setChromiumOpenGlRenderer('angle');
