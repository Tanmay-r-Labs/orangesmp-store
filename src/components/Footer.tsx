import { ArrowUpRight } from 'lucide-react';
import { SERVER_INFO, VOTING_STATUS } from '../config/serverConfig';
import type { ActiveTab } from './Navbar';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate: (tab: ActiveTab) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (tab: ActiveTab) => {
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        background: '#080a0f',
        padding: '28px 0 24px',
        marginTop: '28px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            paddingBottom: '18px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="/images/logo.webp"
              alt="OrangeSMP"
              className="pixelated"
              style={{ width: 36, height: 36, borderRadius: 7 }}
            />
            <div>
              <div className="font-display" style={{ fontWeight: 900, fontSize: '1.08rem', letterSpacing: '0.03em' }}>
                ORANGE<span style={{ color: 'var(--citrus-500)' }}>SMP</span>
              </div>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {SERVER_INFO.ip} · Bedrock :{SERVER_INFO.bedrockPort} · {SERVER_INFO.supportedVersions}
              </div>
            </div>
          </div>

          <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            Java &amp; Bedrock LifeSteal SMP, PvP, Events &amp; Giveaways.
          </span>

          <a
            href={SERVER_INFO.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-voxel btn-voxel-primary"
            style={{ padding: '10px 16px', fontSize: '0.84rem' }}
          >
            <span>Need a hand? Join Discord</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div
          style={{
            paddingTop: '16px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            <div>
              &copy; {CURRENT_YEAR} {SERVER_INFO.name} ·{' '}
              <span style={{ color: 'var(--citrus-300)', fontWeight: 600 }}>Built by #M4xwell0901</span>
            </div>
            <div>We are not affiliated with or endorsed by Mojang AB.</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {(['home', 'store', 'vote', 'rules'] as ActiveTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => go(tab)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '2px 4px',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  textTransform: 'capitalize',
                }}
              >
                {tab === 'vote' && !VOTING_STATUS.enabled ? 'Vote (Not Working)' : tab}
              </button>
            ))}
            <a
              href={SERVER_INFO.discordUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--citrus-300)', fontWeight: 600 }}
            >
              Discord
            </a>
            <span>Payments by Tebex &amp; UPI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
