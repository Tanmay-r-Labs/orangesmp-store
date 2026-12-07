import { useEffect, useState } from 'react';
import { SERVER_INFO } from '../config/serverConfig';

export interface DiscordStatusState {
  members: number;
  online: number;
  guildName: string;
  loaded: boolean;
}

interface DiscordInviteResponse {
  approximate_member_count?: number;
  approximate_presence_count?: number;
  guild?: {
    name?: string;
  };
}

export function useDiscordStatus() {
  const [discord, setDiscord] = useState<DiscordStatusState>({
    members: SERVER_INFO.fallbackDiscordMembers,
    online: SERVER_INFO.fallbackDiscordOnline,
    guildName: 'OrangeSMP | 1.21+',
    loaded: false,
  });

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);

    fetch(
      `https://discord.com/api/v10/invites/${SERVER_INFO.discordInviteCode}?with_counts=true`,
      { signal: controller.signal },
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DiscordInviteResponse | null) => {
        if (!data) return;
        setDiscord({
          members: data.approximate_member_count ?? SERVER_INFO.fallbackDiscordMembers,
          online: data.approximate_presence_count ?? SERVER_INFO.fallbackDiscordOnline,
          guildName: data.guild?.name || 'OrangeSMP | 1.21+',
          loaded: true,
        });
      })
      .catch(() => {
        // Keep accurate fallback counts quietly
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, []);

  return discord;
}
