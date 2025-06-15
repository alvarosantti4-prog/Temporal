
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.bc4aaf5a7b464e7d9873e639b8bc2192',
  appName: 'Temporal',
  webDir: 'dist',
  server: {
    url: 'https://bc4aaf5a-7b46-4e7d-9873e639b8bc2192.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#6366f1',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true
    },
    StatusBar: {
      style: 'DEFAULT',
      backgroundColor: '#6366f1'
    }
  }
};

export default config;
