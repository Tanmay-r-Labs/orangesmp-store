import { useMemo, useState } from 'react';
import {
  Search,
  MessageSquare,
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  Swords,
} from 'lucide-react';
import {
  SERVER_INFO,
  SERVER_RULES,
  OFFICIAL_GUIDELINE_INTRO,
  OFFICIAL_GUIDELINE_REMINDERS,
  OFFICIAL_GUIDELINES,
  type RuleGroup,
} from '../config/serverConfig';

type RulesFilterTab = 'all' | 'guidelines' | 'ingame';

const SEVERITY_COLORS: Record<RuleGroup['severity'], string> = {
  Ban: '#FF4B3A',
  Strict: '#FF8C1A',
  'Mute / Warn': '#38D117',
};

export function RulesView() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<RulesFilterTab>('all');

  const query = search.trim().toLowerCase();

  const filteredGuidelines = useMemo(() => {
    if (!query) return OFFICIAL_GUIDELINES;
    return OFFICIAL_GUIDELINES.filter((item) => {
      const linkMatch = item.links?.some(
        (link) =>
          link.label.toLowerCase().includes(query) || link.url.toLowerCase().includes(query),
      );
      return (
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        String(item.number) === query ||
        `#${item.number}` === query ||
        Boolean(linkMatch)
      );
    });
  }, [query]);

  const filteredGroups = useMemo(() => {
    if (!query) return SERVER_RULES;
    return SERVER_RULES.map((group) => ({
      ...group,
      rules: group.rules.filter(
        (r) =>
          r.title.toLowerCase().includes(query) ||
          r.detail.toLowerCase().includes(query) ||
          r.code.toLowerCase().includes(query),
      ),
    })).filter((g) => g.rules.length > 0 || g.title.toLowerCase().includes(query));
  }, [query]);

  const showGuidelinesSection = activeTab === 'all' || activeTab === 'guidelines';
  const showInGameSection = activeTab === 'all' || activeTab === 'ingame';

  const hasVisibleGuidelines = showGuidelinesSection && filteredGuidelines.length > 0;
  const hasVisibleInGame = showInGameSection && filteredGroups.length > 0;
  const noSearchMatches = Boolean(query) && !hasVisibleGuidelines && !hasVisibleInGame;

  return (
    <section className="section" style={{ paddingTop: '28px' }}>
      <div className="container">
        {/* Official OrangeSMP Guideline Header + Search + Tabs */}
        <div
          className="voxel-card"
          style={{
            padding: '24px',
            marginBottom: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ flex: '1 1 420px' }}>
              <span
                className="pixel-tag"
                style={{
                  marginBottom: '10px',
                  fontSize: '0.62rem',
                  color: 'var(--citrus-300)',
                  borderColor: 'rgba(255, 107, 0, 0.4)',
                  background: 'rgba(255, 107, 0, 0.12)',
                }}
              >
                Official Network &amp; Discord Guidelines
              </span>
              <h1 className="section-title" style={{ marginBottom: '8px' }}>
                {OFFICIAL_GUIDELINE_INTRO.title}
              </h1>
              <p
                style={{
                  margin: 0,
                  color: 'var(--text-secondary)',
                  fontSize: '0.94rem',
                  lineHeight: 1.6,
                  maxWidth: '72ch',
                }}
              >
                {OFFICIAL_GUIDELINE_INTRO.subtitle}
              </p>
            </div>

            <div style={{ position: 'relative', minWidth: '230px', flex: '0 1 310px' }}>
              <Search
                size={14}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search rules (respect, privacy, combat log)..."
                aria-label="Search server rules"
                style={{
                  width: '100%',
                  padding: '9px 11px 9px 34px',
                  borderRadius: '8px',
                  background: '#0a0c12',
                  border: '1px solid var(--border-medium)',
                  color: 'var(--text-primary)',
                  fontSize: '0.86rem',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="tablist" aria-label="Rule categories">
            {(
              [
                { id: 'all', label: 'All Rules' },
                { id: 'guidelines', label: `Network & Discord (${filteredGuidelines.length})` },
                { id: 'ingame', label: `In-Game LifeSteal & PvP (${filteredGroups.length})` },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: isActive
                      ? '1px solid rgba(255, 107, 0, 0.7)'
                      : '1px solid var(--border-subtle)',
                    background: isActive ? 'rgba(255, 107, 0, 0.16)' : '#0f121b',
                    color: isActive ? 'var(--citrus-300)' : 'var(--text-secondary)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Please Remember Notice */}
        {showGuidelinesSection && !query && (
          <div
            className="voxel-card"
            style={{
              padding: '20px 22px',
              marginBottom: '22px',
              borderLeft: '3px solid #FF8C1A',
              background: 'linear-gradient(135deg, rgba(255, 140, 26, 0.08), rgba(19, 22, 34, 0.96))',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '12px' }}>
              <AlertTriangle size={18} color="#FF8C1A" />
              <h2 className="font-display" style={{ margin: 0, fontSize: '1.12rem' }}>
                Please remember:
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {OFFICIAL_GUIDELINE_REMINDERS.map((reminder) => (
                <div
                  key={reminder.id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: 'rgba(10, 12, 18, 0.75)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.9rem',
                    color: 'var(--text-primary)',
                    lineHeight: 1.5,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '999px',
                      background: '#FF8C1A',
                      marginTop: '7px',
                      flexShrink: 0,
                    }}
                  />
                  <span>
                    {reminder.text}
                    {reminder.supportLinkLabel && (
                      <>
                        {' '}
                        <a
                          href={SERVER_INFO.discordUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            color: 'var(--citrus-300)',
                            fontWeight: 700,
                            textDecoration: 'underline',
                            textUnderlineOffset: '3px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <span>{reminder.supportLinkLabel}</span>
                          <ExternalLink size={13} />
                        </a>
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Network-Wide & Discord Guidelines (11 Rules) */}
        {hasVisibleGuidelines && (
          <div style={{ marginBottom: hasVisibleInGame ? '28px' : '0' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '10px',
                marginBottom: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={18} color="var(--citrus-300)" />
                <h2 className="font-display" style={{ margin: 0, fontSize: '1.22rem' }}>
                  Network-Wide &amp; Discord Server Rules
                </h2>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {filteredGuidelines.length} of {OFFICIAL_GUIDELINES.length} guidelines
              </span>
            </div>

            <div className="two-col-grid">
              {filteredGuidelines.map((item) => (
                <article
                  key={item.id}
                  className="voxel-card"
                  style={{
                    padding: '18px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '8px',
                      }}
                    >
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: 'var(--citrus-300)',
                          background: 'rgba(255, 107, 0, 0.14)',
                          border: '1px solid rgba(255, 107, 0, 0.35)',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          flexShrink: 0,
                        }}
                      >
                        #{String(item.number).padStart(2, '0')}
                      </span>
                      <h3 className="font-display" style={{ margin: 0, fontSize: '1.06rem' }}>
                        {item.title}
                      </h3>
                    </div>

                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.88rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6,
                      }}
                    >
                      {item.description}
                    </p>
                  </div>

                  {item.links && item.links.length > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                        paddingTop: '8px',
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      {item.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            background: '#0f121b',
                            border: '1px solid var(--border-medium)',
                            color: 'var(--citrus-300)',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            textDecoration: 'none',
                          }}
                        >
                          <span>{link.label}</span>
                          <ExternalLink size={12} />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}

        {/* In-Game LifeSteal & PvP Rules */}
        {hasVisibleInGame && (
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '10px',
                marginBottom: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Swords size={18} color="#FF8C1A" />
                <h2 className="font-display" style={{ margin: 0, fontSize: '1.22rem' }}>
                  In-Game LifeSteal &amp; PvP Rules ({SERVER_INFO.ip})
                </h2>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Ignorance of a rule isn&apos;t an excuse
              </span>
            </div>

            <div className="two-col-grid">
              {filteredGroups.map((group) => {
                const color = SEVERITY_COLORS[group.severity];
                return (
                  <article key={group.id} className="voxel-card" style={{ padding: '20px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        marginBottom: '14px',
                      }}
                    >
                      <h3 className="font-display" style={{ margin: 0, fontSize: '1.14rem' }}>
                        {group.title}
                      </h3>
                      <span
                        className="pixel-tag"
                        style={{
                          fontSize: '0.6rem',
                          color,
                          borderColor: `${color}55`,
                          background: `${color}15`,
                        }}
                      >
                        {group.severity}
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {group.rules.map((rule) => (
                        <div
                          key={rule.code}
                          style={{
                            padding: '12px 14px',
                            borderRadius: '8px',
                            background: '#0f121b',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 4 }}>
                            <span
                              className="font-mono"
                              style={{
                                fontSize: '0.74rem',
                                fontWeight: 700,
                                color: 'var(--citrus-300)',
                              }}
                            >
                              {rule.code}
                            </span>
                            <strong style={{ fontSize: '0.94rem' }}>{rule.title}</strong>
                          </div>
                          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                            {rule.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty search state */}
        {noSearchMatches && (
          <div
            className="voxel-card"
            style={{
              padding: '28px 20px',
              textAlign: 'center',
              marginBottom: '18px',
            }}
          >
            <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              No rules matched &ldquo;{search.trim()}&rdquo;.
            </p>
            <button
              type="button"
              className="btn-voxel btn-voxel-ghost"
              onClick={() => setSearch('')}
              style={{ padding: '8px 16px', fontSize: '0.84rem' }}
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Support & Discord Tickets Footer Callout */}
        <div
          className="voxel-card"
          style={{
            marginTop: '20px',
            padding: '16px 20px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Need to report a rule violation, report a hacker, or appeal a punishment? Visit our Support channel on Discord.
          </span>
          <a
            href={SERVER_INFO.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-voxel btn-voxel-primary"
            style={{ padding: '9px 15px', fontSize: '0.86rem' }}
          >
            <MessageSquare size={15} />
            <span>Support Channel</span>
          </a>
        </div>
      </div>
    </section>
  );
}
