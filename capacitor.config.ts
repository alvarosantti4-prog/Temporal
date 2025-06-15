
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.bc4aaf5a7b464e7d9873e639b8bc2192',
  appName: 'Temporal',
  webDir: 'dist',
  // Eliminamos la configuración del servidor para que use los archivos locales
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
