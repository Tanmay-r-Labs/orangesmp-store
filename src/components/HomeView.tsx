import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  HelpCircle,
  Store,
} from 'lucide-react';
import {
  CORE_PILLARS,
  HOME_FAQS,
  STORE_ITEMS,
  formatPrice,
  type CorePillar,
  type CurrencyCode,
  type StoreCategory,
} from '../config/serverConfig';
import type { ServerStatusState } from '../hooks/useServerStatus';
import type { DiscordStatusState } from '../hooks/useDiscordStatus';
import { getMinecraftAvatarUrl, isValidMinecraftIgn } from '../utils/mcAvatar';
import { HeroSection } from './HeroSection';
import { CardWaveBackdrop, StoreArtwork, type StoreArtKind } from './StoreArtwork';
import { ChristmasSaleBanner } from './ChristmasSaleBanner';
import { UpgraderShowcase } from './UpgraderShowcase';

interface HomeViewProps {
  status: ServerStatusState;
  discord: DiscordStatusState;
  copiedIp: boolean;
  onCopyIp: (value?: string) => void;
  onRefreshStatus: () => void;
  onGoToStore: (cat?: StoreCategory | null) => void;
  onGoToRules: () => void;
  onOpenJoinModal: () => void;
  currency: CurrencyCode;
  playerIgn: string;
  onChangeIgn: (ign: string) => void;
  appliedCoupon?: string;
  onApplyCoupon?: (code: string) => void;
}

interface HomeFeatureTile {
  id: string;
  title: string;
  subtitle: string;
  hint: string;
  baseColor: string;
  waveColor: string;
  art: StoreArtKind;
  badgeText?: string;
}

const HOME_TILES: HomeFeatureTile[] = [
  {
    id: 'lifesteal',
    title: 'LIFESTEAL SMP',
    subtitle: 'Steal hearts in PvP & craft Revive Beacons for teammates.',
    hint: 'Read rules',
    baseColor: '#8F1E18',
    waveColor: '#D6382C',
    art: 'mode-lifesteal',
  },
  {
    id: 'pvp',
    title: '1.21+ PVP',
    subtitle: 'Maces, crystals & anchors across Java & Bedrock crossplay.',
    hint: 'How to join',
    baseColor: '#B84B00',
    waveColor: '#FF8424',
    art: 'mode-pvp',
  },
  {
    id: 'upgrader',
    title: 'ITEM UPGRADER',
    subtitle: 'Risk gear at /upgrader, stack x2–x8 odds & hit jackpots.',
    hint: 'Try interactive GUI',
    badgeText: 'SPECIALTY',
    baseColor: '#522178',
    waveColor: '#8B42C7',
    art: 'mode-upgrader',
  },
  {
    id: 'store',
    title: 'OFFICIAL STORE',
    subtitle: 'Christmas Sale till Dec 30! 25% Off with code XMAS25.',
    hint: 'Explore Store',
    baseColor: '#855612',
    waveColor: '#C4841D',
    art: 'cat-ranks',
  },
];

const POPULAR_PICK_IDS = ['rank-xavien', 'key-prime', 'tokens-3500', 'bundle-starter'];

export function HomeView({
  status,
  discord,
  copiedIp,
  onCopyIp,
  onRefreshStatus,
  onGoToStore,
  onGoToRules,
  onOpenJoinModal,
  currency,
  playerIgn,
  onChangeIgn,
  appliedCoupon = '',
  onApplyCoupon,
}: HomeViewProps) {
  const ranks = STORE_ITEMS.filter((i) => i.category === 'ranks' && i.homesLimit);
  const [selectedRankId, setSelectedRankId] = useState(ranks[2]?.id ?? ranks[0].id);
  const [openFaqId, setOpenFaqId] = useState<string | null>(HOME_FAQS[0]?.id ?? null);

  const selectedRank = ranks.find((r) => r.id === selectedRankId) ?? ranks[0];
  const validIgn = isValidMinecraftIgn(playerIgn) ? playerIgn.trim() : '';
  const previewName = validIgn || 'Player';

  const popularPicks = POPULAR_PICK_IDS.map((id) => STORE_ITEMS.find((item) => item.id === id)).filter(
    (item): item is NonNullable<typeof item> => Boolean(item),
  );

  const scrollToUpgrader = () => {
    document.getElementById('upgrader-showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTileClick = (id: string) => {
    if (id === 'store') {
      onGoToStore(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'lifesteal') {
      onGoToRules();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'pvp') {
      onOpenJoinModal();
    } else if (id === 'upgrader') {
      scrollToUpgrader();
    }
  };

  const handlePillarAction = (target: CorePillar['actionTarget']) => {
    if (target === 'store') {
      onGoToStore(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target === 'rules') {
      onGoToRules();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target === 'join') {
      onOpenJoinModal();
    } else if (target === 'upgrader') {
      scrollToUpgrader();
    }
  };

  return (
    <div>
      <HeroSection
        status={status}
        discord={discord}
        copiedIp={copiedIp}
        onCopyIp={onCopyIp}
        onRefreshStatus={onRefreshStatus}
        onGoToStore={() => onGoToStore(null)}
        onOpenJoinModal={onOpenJoinModal}
      />

      {/* 2x2 Curved-Wave Showcase Cards Matching Store Design */}
      <section className="section" style={{ paddingTop: '18px', paddingBottom: '10px' }}>
        <div className="container">
          <div className="category-banner-grid" style={{ marginBottom: 0 }}>
            {HOME_TILES.map((tile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() => handleTileClick(tile.id)}
                className="category-banner-card"
                style={{ background: tile.baseColor }}
              >
                <CardWaveBackdrop fill={tile.waveColor} />
                {tile.badgeText && <div className="category-ribbon">{tile.badgeText}</div>}

                <div style={{ position: 'relative', zIndex: 2, maxWidth: '62%' }}>
                  <h2
                    className="font-display"
                    style={{
                      margin: '0 0 6px',
                      fontSize: 'clamp(1.3rem, 2.3vw, 1.65rem)',
                      fontWeight: 900,
                      color: '#ffffff',
                    }}
                  >
                    {tile.title}
                  </h2>
                  <p
                    style={{
                      margin: '0 0 10px',
                      fontSize: '0.84rem',
                      color: 'rgba(255, 255, 255, 0.88)',
                      lineHeight: 1.45,
                    }}
                  >
                    {tile.subtitle}
                  </p>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      color: '#ffe4ba',
                    }}
                  >
                    <span>{tile.hint}</span>
                    <ArrowRight size={13} />
                  </span>
                </div>

                <div style={{ position: 'relative', zIndex: 2, flexShrink: 0 }}>
                  <StoreArtwork kind={tile.art} size={126} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Core Server Pillars */}
      <section className="section" style={{ paddingTop: '24px', paddingBottom: '12px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '16px' }}>
            <div>
              <h2 className="section-title">Core Server Pillars</h2>
              <p className="section-desc">
                Built for competitive 1.21+ LifeSteal, Java &amp; Bedrock crossplay, and high-stakes economy.
              </p>
            </div>
          </div>

          <div className="pillars-grid">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="pillar-card"
                style={{ borderTop: `3px solid ${pillar.accentColor}` }}
              >
                <div>
                  <span
                    className="pixel-tag"
                    style={{
                      marginBottom: '10px',
                      color: pillar.accentColor,
                      borderColor: `${pillar.accentColor}55`,
                      background: `${pillar.accentColor}18`,
                    }}
                  >
                    {pillar.badge}
                  </span>
                  <h3
                    className="font-display"
                    style={{
                      margin: '0 0 8px',
                      fontSize: '1.05rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.83rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handlePillarAction(pillar.actionTarget)}
                  className="btn-voxel btn-voxel-secondary"
                  style={{
                    width: '100%',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    fontSize: '0.8rem',
                  }}
                >
                  <span>{pillar.actionLabel}</span>
                  <ArrowRight size={14} color={pillar.accentColor} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Item Upgrader Specialty Showcase */}
      <UpgraderShowcase />

      {/* Popular Store Picks & Active Promo Callout */}
      <section className="section" style={{ paddingTop: '24px', paddingBottom: '12px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '14px' }}>
            <div>
              <h2 className="section-title">Popular Store Picks</h2>
              <p className="section-desc">
                Player favorites for ranks, LifeSteal crates, /tokenshop shards, and starter bundles.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                onGoToStore(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="btn-voxel btn-voxel-primary"
              style={{ padding: '8px 14px', fontSize: '0.82rem' }}
            >
              <Store size={15} />
              <span>Open Full Store</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Big Featured Christmas Sale Banner */}
          <ChristmasSaleBanner
            appliedCoupon={appliedCoupon}
            onSelectCoupon={(coupon) => {
              onApplyCoupon?.(coupon.code);
              onCopyIp(coupon.code);
            }}
            onShopNow={() => {
              onGoToStore(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          <div className="store-featured-grid" style={{ marginBottom: 0 }}>
            {popularPicks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onGoToStore(item.category);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="package-card"
                style={{ textAlign: 'left', cursor: 'pointer', padding: 0 }}
              >
                <div
                  className="package-art-stage"
                  style={{ height: '146px', background: item.cardBg }}
                >
                  <CardWaveBackdrop fill={item.cardWave} />
                  {item.badge && (
                    <span
                      className="pixel-tag"
                      style={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        zIndex: 2,
                        background: 'rgba(13, 16, 24, 0.85)',
                        color: '#ffe159',
                        borderColor: 'rgba(255, 225, 89, 0.4)',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                  <div style={{ position: 'relative', zIndex: 2 }}>
                    <StoreArtwork kind={item.artKind} size={96} />
                  </div>
                </div>

                <div className="package-body" style={{ padding: '14px 16px' }}>
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px',
                      }}
                    >
                      <h3
                        className="font-display"
                        style={{
                          margin: 0,
                          fontSize: '1rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)',
                        }}
                      >
                        {item.name}
                      </h3>
                      <span
                        className="font-mono"
                        style={{
                          fontWeight: 700,
                          fontSize: '0.88rem',
                          color: 'var(--citrus-300)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {formatPrice(item.priceUsd, currency)}
                      </span>
                    </div>
                    <p className="package-tagline" style={{ marginBottom: 0 }}>
                      {item.tagline}
                    </p>
                  </div>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: item.accentColor,
                    }}
                  >
                    <span>Browse in {item.category.toUpperCase()}</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Rank Chat Preview & Store Link */}
      <section className="section" style={{ paddingTop: '18px', paddingBottom: '12px' }}>
        <div className="container">
          <div className="voxel-card" style={{ padding: '22px' }}>
            <div className="two-col-grid" style={{ alignItems: 'center', gap: '20px' }}>
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    marginBottom: 6,
                  }}
                >
                  <h2 className="font-display" style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800 }}>
                    Rank Chat Preview
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      onGoToStore('ranks');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="btn-voxel btn-voxel-primary"
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  >
                    <Store size={13} />
                    <span>View Ranks</span>
                  </button>
                </div>
                <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  Preview chat tags, /sethome counts, and /ah listing limits (use <code className="font-mono">.Name</code> for Bedrock).
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input
                    type="text"
                    value={playerIgn}
                    onChange={(e) => onChangeIgn(e.target.value)}
                    placeholder="Enter Minecraft IGN..."
                    aria-label="Minecraft username preview"
                    style={{
                      width: '100%',
                      padding: '8px 12px',
                      borderRadius: '9px',
                      background: '#0a0c12',
                      border: '1px solid var(--border-medium)',
                      color: 'var(--text-primary)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.85rem',
                    }}
                  />
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {ranks.map((r) => {
                      const active = r.id === selectedRank.id;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setSelectedRankId(r.id)}
                          className="btn-voxel"
                          style={{
                            padding: '7px 11px',
                            fontSize: '0.78rem',
                            background: active ? `${r.accentColor}24` : '#171a27',
                            color: active ? r.accentColor : 'var(--text-secondary)',
                            borderColor: active ? r.accentColor : 'var(--border-subtle)',
                          }}
                        >
                          {r.chatTag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mc-chat-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img
                    src={getMinecraftAvatarUrl(validIgn, 36)}
                    onError={(e) => {
                      e.currentTarget.src = '/images/logo.webp';
                    }}
                    alt={`${previewName} avatar`}
                    className="pixelated"
                    style={{ width: 32, height: 32, borderRadius: 6 }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      {selectedRank.homesLimit} Homes · {selectedRank.ahSlots} /ah Slots ·{' '}
                      {formatPrice(selectedRank.priceUsd, currency)}
                    </div>
                    <div style={{ fontSize: '0.88rem' }}>
                      <span
                        className="font-pixel"
                        style={{ color: selectedRank.chatTagColor, fontSize: '0.72rem', marginRight: 6 }}
                      >
                        {selectedRank.chatTag}
                      </span>
                      <span style={{ color: selectedRank.nameColor, fontWeight: 700 }}>
                        {previewName}
                      </span>
                      <span style={{ color: '#6f788f' }}>: </span>
                      <span style={{ color: '#f6f7fb' }}>gg, meet at /warp pvp</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Player FAQ & Quick Start Accordion */}
      <section className="section" style={{ paddingTop: '20px', paddingBottom: '42px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 6 }}>
                <span className="pixel-tag">
                  <HelpCircle size={12} />
                  <span>Quick Start</span>
                </span>
              </div>
              <h2 className="section-title">Player FAQ &amp; Quick Start</h2>
              <p className="section-desc">
                Everything you need to connect on Java or Bedrock, play LifeSteal, and use /upgrader.
              </p>
            </div>
          </div>

          <div className="faq-list">
            {HOME_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div key={faq.id} className="faq-item" data-open={isOpen ? 'true' : 'false'}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqId((curr) => (curr === faq.id ? null : faq.id))}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        color: isOpen ? 'var(--citrus-400)' : 'var(--text-muted)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.16s ease',
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} role="region" className="faq-panel">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
