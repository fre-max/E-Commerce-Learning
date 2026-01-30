import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.fasobara.app',
  appName: 'faso_bara',
  webDir: 'out',
  server: {
    url: 'https://faso-baara.vercel.app',
    cleartext: true
  }
};

export default config;
