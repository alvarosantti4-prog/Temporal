
import { useState, useEffect } from 'react';
import { Geolocation } from '@capacitor/geolocation';

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
  loading: boolean;
}

export const useGeolocation = () => {
  const [location, setLocation] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    error: null,
    loading: false
  });

  const getCurrentLocation = async () => {
    setLocation(prev => ({ ...prev, loading: true, error: null }));

    try {
      // Primero verificar y solicitar permisos
      const permissions = await Geolocation.checkPermissions();
      
      if (permissions.location !== 'granted') {
        const requestResult = await Geolocation.requestPermissions();
        
        if (requestResult.location !== 'granted') {
          setLocation(prev => ({
            ...prev,
            error: 'Permisos de ubicación denegados. Por favor, habilita los permisos en la configuración de la app.',
            loading: false
          }));
          return;
        }
      }

      // Obtener posición actual
      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutos
      });

      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        error: null,
        loading: false
      });

    } catch (error: unknown) {
      console.error('Error obteniendo ubicación:', error);
      
      let errorMessage = 'Error obteniendo ubicación';

      if (error instanceof Error) {
        if (error.message?.includes('User denied')) {
          errorMessage = 'Permisos de ubicación denegados';
        } else if (error.message?.includes('Timeout')) {
          errorMessage = 'Tiempo de espera agotado. Intenta de nuevo.';
        } else if (error.message?.includes('Position unavailable')) {
          errorMessage = 'Ubicación no disponible. Verifica que el GPS esté activado.';
        }
      } else {
        errorMessage = String(error);
      }

      setLocation(prev => ({
        ...prev,
        error: errorMessage,
        loading: false
      }));
    }
  };

  // Solicitar permisos automáticamente al montar el componente
  useEffect(() => {
    const checkInitialPermissions = async () => {
      try {
        const permissions = await Geolocation.checkPermissions();
        if (permissions.location === 'granted') {
          // Si ya tenemos permisos, obtener ubicación automáticamente
          getCurrentLocation();
        }
      } catch (error) {
        console.log('No se pudieron verificar permisos iniciales:', error);
      }
    };

    checkInitialPermissions();
  }, []);

  return {
    ...location,
    getCurrentLocation,
    hasLocation: location.latitude !== null && location.longitude !== null
  };
};
