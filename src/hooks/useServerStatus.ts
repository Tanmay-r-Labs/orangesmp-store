import { useCallback, useEffect, useState } from 'react';
import { SERVER_INFO } from '../config/serverConfig';

export interface ServerStatusState {
  loading: boolean;
  online: boolean;
  playersOnline: number;
  playersMax: number;
  version: string;
  motd: string;
  resolvedHost: string | null;
  lastChecked: string | null;
  error: string | null;
}

interface McSrvStatResponse {
  online?: boolean;
  hostname?: string;
  version?: string;
  players?: {
    online?: number;
    max?: number;
  };
  motd?: {
    clean?: string[];
  };
}

export function useServerStatus() {
  const [status, setStatus] = useState<ServerStatusState>({
    loading: true,
    online: false,
    playersOnline: 0,
    playersMax: 100,
    version: SERVER_INFO.supportedVersions,
    motd: 'OrangeSMP | 1.21+ LifeSteal',
    resolvedHost: null,
    lastChecked: null,
    error: null,
  });

  const fetchStatus = useCallback(async () => {
    setStatus((prev) => ({ ...prev, loading: true, error: null }));
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7500);

    try {
      const response = await fetch(
        `https://api.mcsrvstat.us/3/${encodeURIComponent(SERVER_INFO.ip)}`,
        { signal: controller.signal },
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: McSrvStatResponse = await response.json();
      const motdLines = data.motd?.clean?.filter(Boolean).join(' · ');

      setStatus({
        loading: false,
        online: Boolean(data.online),
        playersOnline: data.players?.online ?? 0,
        playersMax: data.players?.max ?? 100,
        version: data.version || SERVER_INFO.supportedVersions,
        motd: motdLines || 'OrangeSMP | 1.21+ LifeSteal',
        resolvedHost: data.hostname || null,
        lastChecked: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        error: null,
      });
    } catch (err) {
      setStatus((prev) => ({
        ...prev,
        loading: false,
        lastChecked: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        error: err instanceof Error ? err.message : 'Status check failed',
      }));
    } finally {
      window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    void fetchStatus();
  }, [fetchStatus]);

  return { status, refresh: fetchStatus };
}
