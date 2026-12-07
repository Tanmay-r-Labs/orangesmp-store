import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Flame,
  Lock,
  MessageSquare,
} from 'lucide-react';
import { SERVER_INFO, VOTE_SITES, VOTING_STATUS } from '../config/serverConfig';
import { PixelStoreIcon } from './PixelArt';

export function VoteView() {
  const [votedIds, setVotedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('orangesmp_voted_today');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const votingEnabled = VOTING_STATUS.enabled;

  const handleMarkVoted = (id: string) => {
    if (!votingEnabled) return;
    setVotedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem('orangesmp_voted_today', JSON.stringify(next));
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };

  const progress = votingEnabled ? Math.round((votedIds.length / VOTE_SITES.length) * 100) : 0;

  return (
    <section className="section" style={{ paddingTop: '28px' }}>
      <div className="container">
        {!votingEnabled && (
          <div
            className="voxel-card"
            role="status"
            style={{
              padding: '20px 22px',
              marginBottom: '18px',
              borderColor: 'rgba(255, 75, 58, 0.55)',
              borderLeft: '4px solid #FF4B3A',
              background:
                'linear-gradient(120deg, rgba(255, 75, 58, 0.16) 0%, rgba(255, 140, 26, 0.08) 100%)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ flex: '1 1 360px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span
                  className="pixel-tag"
                  style={{
                    fontSize: '0.62rem',
                    color: '#FF7B6E',
                    borderColor: 'rgba(255, 75, 58, 0.55)',
                    background: 'rgba(255, 75, 58, 0.18)',
                  }}
                >
                  <AlertTriangle size={12} />
                  <span>{VOTING_STATUS.badge}</span>
                </span>
              </div>
              <h2 className="font-display" style={{ margin: '0 0 4px', fontSize: '1.22rem', color: '#ffffff' }}>
                {VOTING_STATUS.noticeTitle}
              </h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {VOTING_STATUS.noticeDetail}
              </p>
            </div>

            <a
              href={SERVER_INFO.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-voxel btn-voxel-secondary"
              style={{ padding: '9px 15px', fontSize: '0.84rem' }}
            >
              <MessageSquare size={15} />
              <span>Discord Updates</span>
            </a>
          </div>
        )}

        <div
          className="voxel-card"
          style={{
            padding: '22px',
            marginBottom: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: 4 }}>
              <h1 className="section-title" style={{ margin: 0 }}>
                Vote for OrangeSMP
              </h1>
              {!votingEnabled && (
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: '6px',
                    background: 'rgba(255, 75, 58, 0.14)',
                    border: '1px solid rgba(255, 75, 58, 0.45)',
                    color: '#FF7B6E',
                  }}
                >
                  Vote Not Working
                </span>
              )}
            </div>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              {votingEnabled
                ? (
                  <>
                    Vote daily on each list to claim Vote Keys and Tokens on{' '}
                    <code className="font-mono">{SERVER_INFO.ip}</code>.
                  </>
                )
                : (
                  <>
                    Planned daily Vote Key &amp; Token rewards for{' '}
                    <code className="font-mono">{SERVER_INFO.ip}</code> are currently disabled until setup finishes.
                  </>
                )}
            </p>
          </div>

          <div
            style={{
              minWidth: '220px',
              padding: '12px 15px',
              borderRadius: '8px',
              background: '#0a0c12',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 6 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--citrus-300)' }}>
                <Flame size={14} /> Today&apos;s Votes
              </span>
              <span className="font-mono" style={{ fontWeight: 700 }}>
                {votingEnabled ? `${votedIds.length}/${VOTE_SITES.length}` : 'Not Working'}
              </span>
            </div>
            <div style={{ height: 6, borderRadius: 999, background: '#1e2334', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #ff6b00, #38d117)',
                  transition: 'width 0.25s ease',
                }}
              />
            </div>
          </div>
        </div>

        <div className="two-col-grid">
          {VOTE_SITES.map((site, idx) => {
            const done = votingEnabled && votedIds.includes(site.id);
            return (
              <article
                key={site.id}
                className={`voxel-card${votingEnabled ? ' voxel-card-hover' : ''}`}
                style={{
                  padding: '18px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  minWidth: 0,
                  opacity: votingEnabled ? 1 : 0.72,
                  borderColor: done ? 'rgba(56, 209, 23, 0.45)' : undefined,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: '1 1 200px', minWidth: 0 }}>
                  <PixelStoreIcon iconKey={idx % 2 === 0 ? 'key-citrus' : 'key-blossom'} size={36} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <h2 className="font-display" style={{ margin: 0, fontSize: '1.1rem' }}>
                        {site.name}
                      </h2>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.72rem',
                          color: votingEnabled ? 'var(--text-muted)' : '#FF7B6E',
                        }}
                      >
                        {votingEnabled ? `${site.cooldownHours}h` : 'Unavailable'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                      {votingEnabled ? site.rewardSummary : `Planned: ${site.rewardSummary}`}
                    </div>
                  </div>
                </div>

                {votingEnabled ? (
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => handleMarkVoted(site.id)}
                    className={`btn-voxel ${done ? 'btn-voxel-leaf' : 'btn-voxel-primary'}`}
                    style={{ padding: '8px 14px', fontSize: '0.84rem' }}
                  >
                    {done ? <CheckCircle2 size={14} /> : <ExternalLink size={14} />}
                    <span>{done ? 'Voted' : 'Vote'}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="Voting is currently not working"
                    className="btn-voxel btn-voxel-secondary"
                    style={{
                      padding: '8px 14px',
                      fontSize: '0.84rem',
                      opacity: 0.65,
                      cursor: 'not-allowed',
                    }}
                  >
                    <Lock size={14} />
                    <span>Not Working</span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
