import {
  Copy,
  Check,
  Store,
  RefreshCw,
  Gamepad2,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Heart,
  Trophy,
} from 'lucide-react';
import { SERVER_INFO } from '../config/serverConfig';
import type { ServerStatusState } from '../hooks/useServerStatus';
import type { DiscordStatusState } from '../hooks/useDiscordStatus';
import { CardWaveBackdrop } from './StoreArtwork';

interface HeroSectionProps {
  status: ServerStatusState;
  discord: DiscordStatusState;
  copiedIp: boolean;
  onCopyIp: (value?: string) => void;
  onRefreshStatus: () => void;
  onGoToStore: () => void;
  onOpenJoinModal: () => void;
}

export function HeroSection({
  status,
  discord,
  copiedIp,
  onCopyIp,
  onRefreshStatus,
  onGoToStore,
  onOpenJoinModal,
}: HeroSectionProps) {
  const motdText = status.motd?.trim() || 'OrangeSMP | 1.21+ LifeSteal';

  return (
    <section style={{ paddingTop: '24px' }}>
      <div className="container">
        <div className="home-hero-card">
          <CardWaveBackdrop fill="#ffaa40" />

          <div style={{ position: 'relative', zIndex: 2, minWidth: 0 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '5px 11px',
                borderRadius: '999px',
                background: 'rgba(12, 10, 14, 0.36)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                fontSize: '0.76rem',
                fontWeight: 700,
                color: '#fff7eb',
                marginBottom: '12px',
              }}
            >
              <span className={`status-dot ${status.online ? 'online' : 'offline'}`} />
              <span>
                {status.loading
                  ? 'Checking status...'
                  : status.online
                    ? `${status.playersOnline}/${status.playersMax} Players Online`
                    : `${SERVER_INFO.supportedVersions} Java & Bedrock`}
              </span>
            </div>

            <h1
              className="font-display"
              style={{
                margin: '0 0 8px',
                fontSize: 'clamp(2.2rem, 4.5vw, 3.35rem)',
                fontWeight: 900,
                lineHeight: 1.02,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                textShadow: '0 3px 14px rgba(0,0,0,0.28)',
              }}
            >
              ORANGESMP
            </h1>

            <p
              style={{
                margin: '0 0 14px',
                maxWidth: '540px',
                fontSize: '1rem',
                color: 'rgba(255, 245, 232, 0.94)',
                fontWeight: 500,
              }}
            >
              {SERVER_INFO.description}
            </p>

            {/* Crossplay & Core Feature Pills */}
            <div className="hero-pill-row" aria-label="Server highlights">
              <span className="hero-pill">
                <Heart size={12} color="#ff8570" />
                <span>LifeSteal SMP</span>
              </span>
              <span className="hero-pill">
                <Sparkles size={12} color="#8aff6e" />
                <span>
                  Java {SERVER_INFO.supportedVersions} &amp; Bedrock :{SERVER_INFO.bedrockPort}
                </span>
              </span>
              <span className="hero-pill">
                <Trophy size={12} color="#ffb830" />
                <span>Events &amp; Giveaways</span>
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
              <button
                type="button"
                onClick={() => onCopyIp(SERVER_INFO.ip)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '9px 14px',
                  borderRadius: '10px',
                  background: '#0f121b',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#fff7eb',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
                aria-label={`Copy Java server IP ${SERVER_INFO.ip}`}
              >
                <img
                  src="/images/logo.webp"
                  alt="OrangeSMP"
                  className="pixelated"
                  style={{ width: 22, height: 22, borderRadius: 4 }}
                />
                <span>{SERVER_INFO.ip}</span>
                {copiedIp ? <Check size={15} color="#5ce63a" /> : <Copy size={15} color="#ffb830" />}
              </button>

              <button
                type="button"
                onClick={onGoToStore}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 18px',
                  borderRadius: '10px',
                  background: '#ffffff',
                  color: '#170a00',
                  border: 'none',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.24)',
                }}
              >
                <Store size={16} />
                <span>Explore Store</span>
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={onOpenJoinModal}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: 'rgba(12, 10, 14, 0.34)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.24)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                <Gamepad2 size={16} />
                <span>Join Guide</span>
              </button>
            </div>
          </div>

          {/* Right Server & Discord Telemetry Card */}
          <div className="home-hero-telemetry">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                marginBottom: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <img
                  src="/images/logo.webp"
                  alt="OrangeSMP"
                  className="pixelated"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 9,
                    border: '2px solid rgba(255,255,255,0.28)',
                    flexShrink: 0,
                  }}
                />
                <div style={{ minWidth: 0 }}>
                  <div
                    className="font-display"
                    style={{ fontWeight: 800, fontSize: '0.98rem', color: '#ffffff' }}
                  >
                    Network Status
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    {status.loading
                      ? 'Pinging server...'
                      : status.online
                        ? `Accepting connections · ${status.playersOnline} online`
                        : 'Crossplay ready · waiting for ping'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onRefreshStatus}
                disabled={status.loading}
                className="btn-voxel btn-voxel-secondary"
                style={{ padding: '6px 10px', fontSize: '0.74rem' }}
                title={`Ping ${SERVER_INFO.ip}`}
              >
                <RefreshCw
                  size={12}
                  style={{ animation: status.loading ? 'spin 1s linear infinite' : undefined }}
                />
                <span>Ping</span>
              </button>
            </div>

            <div
              style={{
                padding: '7px 10px',
                marginBottom: '11px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                fontSize: '0.76rem',
                color: 'var(--text-secondary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
              title={motdText}
            >
              <span style={{ color: 'var(--citrus-300)', fontWeight: 700, marginRight: 6 }}>
                MOTD:
              </span>
              <span className="font-mono">{motdText}</span>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '0.83rem',
                marginBottom: '14px',
              }}
            >
              <div className="telemetry-copy-row">
                <span style={{ color: 'var(--text-muted)' }}>Java Address</span>
                <button
                  type="button"
                  onClick={() => onCopyIp(SERVER_INFO.ip)}
                  className="telemetry-copy-btn"
                  title="Copy Java IP"
                >
                  <span>{SERVER_INFO.ip}</span>
                  <Copy size={12} />
                </button>
              </div>

              <div className="telemetry-copy-row">
                <span style={{ color: 'var(--text-muted)' }}>Bedrock Port</span>
                <button
                  type="button"
                  onClick={() => onCopyIp(String(SERVER_INFO.bedrockPort))}
                  className="telemetry-copy-btn"
                  title="Copy Bedrock Port"
                >
                  <span>:{SERVER_INFO.bedrockPort}</span>
                  <Copy size={12} />
                </button>
              </div>

              <div className="telemetry-copy-row">
                <span style={{ color: 'var(--text-muted)' }}>Version</span>
                <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                  {status.version}
                </span>
              </div>

              <div className="telemetry-copy-row">
                <span style={{ color: 'var(--text-muted)' }}>Discord</span>
                <span className="font-mono" style={{ color: 'var(--leaf-400)' }}>
                  {discord.online.toLocaleString()} online · {discord.members.toLocaleString()}
                </span>
              </div>

              <div className="telemetry-copy-row">
                <span style={{ color: 'var(--text-muted)' }}>Last Checked</span>
                <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  {status.lastChecked ?? (status.loading ? 'Checking...' : 'Just now')}
                </span>
              </div>
            </div>

            <a
              href={SERVER_INFO.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-voxel btn-voxel-secondary"
              style={{ width: '100%', padding: '9px 12px', fontSize: '0.82rem' }}
            >
              <MessageSquare size={15} color="var(--citrus-400)" />
              <span>Join Discord ({discord.members.toLocaleString()})</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
