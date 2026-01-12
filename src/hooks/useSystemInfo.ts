import { useEffect, useState } from "react";
import { tauriApi, type SystemInfo } from "@/lib/tauri";

export function useSystemInfo() {
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tauriApi
      .getSystemInfo()
      .then(setSystemInfo)
      .catch((err) => setError(err.toString()))
      .finally(() => setLoading(false));
  }, []);

  return { systemInfo, error, loading };
}
