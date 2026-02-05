// src/hooks/useTemporalUser.ts
import { useEffect, useState } from "react";
import { getTemporalUserConfig, TemporalUserConfig } from "@/lib/temporalAuth";

export function useTemporalUser() {
  const [config, setConfig] = useState<TemporalUserConfig | null>(() =>
    getTemporalUserConfig()
  );

  useEffect(() => {
    const onStorage = () => setConfig(getTemporalUserConfig());
    window.addEventListener("storage", onStorage);
    // Para cambios en la misma pestaña:
    const interval = window.setInterval(onStorage, 500);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.clearInterval(interval);
    };
  }, []);

  return { config };
}
