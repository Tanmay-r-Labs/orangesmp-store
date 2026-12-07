import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Info,
  MessageSquare,
  ShoppingCart,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  SERVER_INFO,
  STORE_CATEGORIES,
  STORE_ITEMS,
  formatPrice,
  type CurrencyCode,
  type RecentPaymentRecord,
  type StoreCategory,
  type StoreItem,
} from '../config/serverConfig';
import type { ServerStatusState } from '../hooks/useServerStatus';
import type { DiscordStatusState } from '../hooks/useDiscordStatus';
import { getMinecraftAvatarUrl, isValidMinecraftIgn } from '../utils/mcAvatar';
import { StoreArtwork } from './StoreArtwork';
import { ChristmasSaleBanner } from './ChristmasSaleBanner';

interface StoreViewProps {
  currency: CurrencyCode;
  status: ServerStatusState;
  discord: DiscordStatusState;
  copiedIp: boolean;
  onCopyIp: () => void;
  activeCategory: StoreCategory | null;
  onSelectCategory: (cat: StoreCategory | null) => void;
  onAddToCart: (item: StoreItem) => void;
  onInspectItem: (item: StoreItem) => void;
  recentPayments: RecentPaymentRecord[];
  playerIgn: string;
  onOpenSignIn: () => void;
  appliedCoupon: string;
  onApplyCoupon: (code: string) => void;
  onShowToast: (msg: string) => void;
}

const FEATURED_ITEM_IDS = [
  'rank-xavien',
  'key-prime',
  'tokens-3500',
  'bundle-starter',
] as const;

const RANK_COMPARE_META: Record<string, { commands: string }> = {
  'rank-vip': { commands: '/craft, /hat' },
  'rank-titan': { commands: '/ec, /anvil, /nick, /feed' },
  'rank-xavien': { commands: '/back, /repair, /ptime, Queue' },
  'rank-god': { commands: '/repair all, Hex /nick, Spawn /fly' },
};

export function StoreView({
  currency,
  status,
  discord,
  copiedIp,
  onCopyIp,
  activeCategory,
  onSelectCategory,
  onAddToCart,
  onInspectItem,
  recentPayments,
  playerIgn,
  onOpenSignIn,
  appliedCoupon,
  onApplyCoupon,
  onShowToast,
}: StoreViewProps) {
  const currentCatMeta = activeCategory
    ? STORE_CATEGORIES.find((c) => c.id === activeCategory) ?? null
    : null;

  const categoryItems = activeCategory
    ? STORE_ITEMS.filter((item) => item.category === activeCategory)
    : [];

  const featuredItems = FEATURED_ITEM_IDS.map((id) =>
    STORE_ITEMS.find((item) => item.id === id),
  ).filter((item): item is StoreItem => Boolean(item));

  const comparisonRanks = ['rank-vip', 'rank-titan', 'rank-xavien', 'rank-god']
    .map((id) => STORE_ITEMS.find((item) => item.id === id))
    .filter((item): item is StoreItem => Boolean(item));

  const signedInIgn = isValidMinecraftIgn(playerIgn) ? playerIgn.trim() : '';
  const isBedrockIgn = signedInIgn.startsWith('.');

  const handlePromoClick = async (code: string, label: string) => {
    onApplyCoupon(code);
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // clipboard optional
    }
    onShowToast(`Applied & copied ${code} (${label})`);
  };

  const handleCategoryChange = (cat: StoreCategory | null) => {
    onSelectCategory(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPackageCard = (item: StoreItem, compact: boolean) => (
    <article key={item.id} className="package-card">
      <div
        className="package-art-stage"
        style={{
          height: compact ? 184 : 206,
          background: `radial-gradient(circle at 50% 52%, ${item.accentColor}1c 0%, #0d1018 70%)`,
        }}
      >
        {item.badge && (
          <span
            className="package-badge"
            style={{
              color: item.accentColor,
              borderColor: `${item.accentColor}44`,
            }}
          >
            {item.badge}
          </span>
        )}
        <StoreArtwork kind={item.artKind} size={compact ? 172 : 196} />
      </div>

      <div className="package-body">
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px' }}>
            <h3 className="font-display" style={{ margin: 0, fontSize: compact ? '1rem' : '1.08rem', fontWeight: 800 }}>
              {item.name}
            </h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px', flexShrink: 0 }}>
              <span className="font-display" style={{ fontSize: compact ? '1.14rem' : '1.24rem', fontWeight: 900, color: '#ffffff' }}>
                {formatPrice(item.priceUsd, currency)}
              </span>
              {item.monthlyLabel && (
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  /mo
                </span>
              )}
            </div>
          </div>

          <p className="package-tagline">{item.tagline}</p>

          {!compact && item.perks.length > 0 && (
            <ul className="package-perks-list">
              {item.perks.slice(0, 3).map((perk) => (
                <li key={perk} className="package-perk-item">
                  <CheckCircle2 size={13} color="var(--leaf-400)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          )}

          {!compact && item.dropTable && (
            <button
              type="button"
              onClick={() => onInspectItem(item)}
              className="package-odds-btn"
            >
              <Sparkles size={12} />
              <span>View Drop Odds ({item.dropTable.length})</span>
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            className="store-add-btn"
            onClick={() => onAddToCart(item)}
          >
            <ShoppingCart size={14} />
            <span>Add to Cart</span>
          </button>
          <button
            type="button"
            className="store-info-btn"
            onClick={() => onInspectItem(item)}
            aria-label={`Inspect ${item.name} details`}
            title="View details"
          >
            <Info size={15} />
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <section className="section" style={{ paddingTop: '22px' }}>
      <div className="container">
        {/* Compact Account & Server Status Strip */}
        <div className="store-account-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            <img
              src={getMinecraftAvatarUrl(signedInIgn || 'MHF_Steve', 48)}
              onError={(e) => {
                e.currentTarget.src = '/images/logo.webp';
              }}
              alt={signedInIgn ? `${signedInIgn} Minecraft head` : 'Guest avatar'}
              className="pixelated"
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                border: '1px solid var(--border-medium)',
                background: '#0a0c12',
                flexShrink: 0,
              }}
            />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="font-display" style={{ fontWeight: 800, fontSize: '0.95rem', color: '#ffffff' }}>
                  {signedInIgn || 'Sign in with Minecraft IGN'}
                </span>
                {signedInIgn && (
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: '999px',
                      background: isBedrockIgn ? 'rgba(76, 194, 255, 0.14)' : 'rgba(56, 209, 23, 0.14)',
                      border: `1px solid ${isBedrockIgn ? 'rgba(76, 194, 255, 0.35)' : 'rgba(92, 230, 58, 0.35)'}`,
                      color: isBedrockIgn ? '#7cd4ff' : 'var(--leaf-400)',
                    }}
                  >
                    {isBedrockIgn ? 'Bedrock (.prefix)' : 'Java Edition'}
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Java 1.21+ or Bedrock (<code className="font-mono">.YourGamertag</code>)
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={onCopyIp}
              className="store-ip-pill"
              title={`Copy ${SERVER_INFO.ip}`}
            >
              <span className={`status-dot ${status.online ? 'online' : 'offline'}`} />
              <span className="font-mono">{SERVER_INFO.ip}</span>
              <span style={{ color: 'var(--text-muted)' }}>
                {status.online ? `· ${status.playersOnline}` : ''}
              </span>
              {copiedIp ? <Check size={12} color="var(--leaf-400)" /> : <Copy size={12} />}
            </button>

            <button
              type="button"
              className="btn-voxel btn-voxel-primary"
              style={{ padding: '8px 14px', fontSize: '0.82rem' }}
              onClick={onOpenSignIn}
            >
              <UserCheck size={14} />
              <span>{signedInIgn ? 'Switch IGN' : 'Enter IGN'}</span>
            </button>
          </div>
        </div>

        {/* Big Featured Christmas Sale Banner */}
        <ChristmasSaleBanner
          appliedCoupon={appliedCoupon}
          onSelectCoupon={(coupon) => void handlePromoClick(coupon.code, coupon.label)}
        />

        {/* Category Navigation Tabs */}
        <div className="store-cat-pills" role="navigation" aria-label="Store categories">
          <button
            type="button"
            className={`store-cat-pill${currentCatMeta === null ? ' active' : ''}`}
            onClick={() => handleCategoryChange(null)}
          >
            Overview
          </button>
          {STORE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`store-cat-pill${cat.id === activeCategory ? ' active' : ''}`}
              onClick={() => handleCategoryChange(cat.id)}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {currentCatMeta === null ? (
          <>
            {/* Clean 2x2 Category Directory */}
            <div className="category-banner-grid">
              {STORE_CATEGORIES.map((cat) => {
                const count = STORE_ITEMS.filter((item) => item.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className="store-category-card"
                    style={{ borderTop: `3px solid ${cat.waveColor}` }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: 4 }}>
                        <h2
                          className="font-display"
                          style={{
                            margin: 0,
                            fontSize: 'clamp(1.22rem, 2vw, 1.45rem)',
                            fontWeight: 800,
                            color: '#ffffff',
                          }}
                        >
                          {cat.title}
                        </h2>
                        {cat.badgeText && (
                          <span
                            className="font-mono"
                            style={{
                              fontSize: '0.64rem',
                              fontWeight: 700,
                              padding: '2px 7px',
                              borderRadius: '999px',
                              background: `${cat.waveColor}20`,
                              border: `1px solid ${cat.waveColor}55`,
                              color: '#ffd46b',
                            }}
                          >
                            {cat.badgeText}
                          </span>
                        )}
                      </div>
                      <p style={{ margin: '0 0 10px', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                        {cat.subtitle}
                      </p>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: 'var(--citrus-300)',
                        }}
                      >
                        <span>{count} packages</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>

                    <div className="store-category-art">
                      <StoreArtwork kind={cat.art} size={156} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Clean Featured Packages */}
            <div style={{ marginBottom: '22px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginBottom: '12px',
                }}
              >
                <h2 className="font-display" style={{ margin: 0, fontSize: '1.28rem', fontWeight: 800 }}>
                  Popular Packages
                </h2>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Click any category above to browse all items
                </span>
              </div>

              <div className="store-featured-grid">
                {featuredItems.map((item) => renderPackageCard(item, true))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Clean Category Header */}
            <div
              className="category-header-banner"
              style={{ borderTop: `3px solid ${currentCatMeta.waveColor}` }}
            >
              <div>
                <h1
                  className="font-display"
                  style={{ margin: '0 0 4px', fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)', fontWeight: 900, color: '#ffffff' }}
                >
                  {currentCatMeta.title}
                </h1>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {currentCatMeta.subtitle}
                </p>
              </div>
              <div className="store-category-art" style={{ width: 118, height: 118 }}>
                <StoreArtwork kind={currentCatMeta.art} size={118} />
              </div>
            </div>

            {/* 3-Column Packages Grid */}
            <div className="store-packages-grid">
              {categoryItems.map((item) => renderPackageCard(item, false))}
            </div>

            {/* Rank Comparison Table (Ranks category only) */}
            {activeCategory === 'ranks' && comparisonRanks.length > 0 && (
              <div style={{ marginBottom: '22px' }}>
                <div style={{ marginBottom: '10px' }}>
                  <h2 className="font-display" style={{ margin: '0 0 2px', fontSize: '1.2rem', fontWeight: 800 }}>
                    Rank Comparison
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    Homes, /ah slots, commands, and chat tags at a glance.
                  </p>
                </div>

                <div className="compare-table-wrap">
                  <table className="compare-table">
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>Price</th>
                        <th>Homes</th>
                        <th>/ah Slots</th>
                        <th>Key Commands</th>
                        <th>Chat Tag</th>
                        <th style={{ textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonRanks.map((rank) => (
                        <tr key={rank.id}>
                          <td>
                            <strong className="font-display" style={{ color: rank.accentColor }}>
                              {rank.name}
                            </strong>
                          </td>
                          <td className="font-mono">
                            {formatPrice(rank.priceUsd, currency)}
                            {rank.monthlyLabel ? '/mo' : ''}
                          </td>
                          <td className="font-mono">{rank.homesLimit ?? '—'}</td>
                          <td className="font-mono">{rank.ahSlots ?? '—'}</td>
                          <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                            {RANK_COMPARE_META[rank.id]?.commands ?? rank.perks[2] ?? '—'}
                          </td>
                          <td>
                            <span
                              className="font-mono"
                              style={{
                                fontWeight: 700,
                                fontSize: '0.8rem',
                                color: rank.chatTagColor ?? rank.accentColor,
                              }}
                            >
                              {rank.chatTag ?? `[${rank.name}]`}
                            </span>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <button
                              type="button"
                              className="btn-voxel btn-voxel-primary"
                              style={{ padding: '6px 12px', fontSize: '0.76rem' }}
                              onClick={() => onAddToCart(rank)}
                            >
                              Add
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}

        {/* Quiet Store Meta Bar */}
        <div className="store-meta-strip">
          <span>Automated in-game delivery via Tebex</span>
          <span>FamPay UPI QR, Tebex &amp; Card supported</span>
          <span>Java 1.21+ &amp; Bedrock :{SERVER_INFO.bedrockPort}</span>
          <a
            href={SERVER_INFO.discordUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--citrus-300)',
              fontWeight: 700,
            }}
          >
            <MessageSquare size={14} />
            <span>Discord Support ({discord.online} online)</span>
          </a>
        </div>

        {/* Recent Payments (only shown when real payments exist) */}
        {recentPayments.length > 0 && (
          <div className="recent-payments-box" style={{ marginTop: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <h3 className="font-display" style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
                Recent Orders
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Completed in this session
              </span>
            </div>

            <div className="recent-payments-grid">
              {recentPayments.slice(0, 5).map((buyer, index) => (
                <div key={`${buyer.ign}-${index}`} className="recent-buyer-tile">
                  <img
                    src={getMinecraftAvatarUrl(buyer.ign, 48)}
                    onError={(e) => {
                      e.currentTarget.src = '/images/logo.webp';
                    }}
                    alt={`${buyer.ign} head`}
                    className="pixelated"
                    style={{ width: 38, height: 38, borderRadius: 6 }}
                  />
                  <div style={{ minWidth: 0, width: '100%' }}>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: 'var(--text-secondary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {buyer.ign}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {buyer.packageName}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
