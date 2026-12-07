import { useEffect } from 'react';
import { X, ShoppingBag, CheckCircle2, Sparkles, Home, Store, ShieldCheck } from 'lucide-react';
import {
  formatPrice,
  type CrateDrop,
  type CurrencyCode,
  type StoreItem,
} from '../config/serverConfig';
import { StoreArtwork } from './StoreArtwork';

interface StoreInfoModalProps {
  item: StoreItem | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToCart: (item: StoreItem) => void;
}

const RARITY_COLORS: Record<CrateDrop['rarity'], string> = {
  Common: '#A8B0C4',
  Uncommon: '#5CE63A',
  Rare: '#4CC2FF',
  Epic: '#FF8524',
  Mythic: '#FFE159',
};

export function StoreInfoModal({
  item,
  currency,
  onClose,
  onAddToCart,
}: StoreInfoModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const hasRankChips = Boolean(item.homesLimit || item.ahSlots || item.chatTag);
  const totalDropOdds = item.dropTable
    ? item.dropTable.reduce((sum, drop) => sum + drop.chance, 0)
    : 0;

  return (
    <div
      className="backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} details`}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '12px',
                background: item.cardBg,
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <StoreArtwork kind={item.artKind} size={52} />
            </div>
            <div>
              <h2 className="font-display" style={{ margin: 0, fontSize: '1.35rem' }}>
                {item.name}
              </h2>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                {item.tagline}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn-voxel btn-voxel-secondary"
            style={{ padding: '7px' }}
            onClick={onClose}
            aria-label="Close package info"
          >
            <X size={16} />
          </button>
        </div>

        {/* Rank Limits & Tag Chips */}
        {hasRankChips && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
            {item.homesLimit !== undefined && (
              <span
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 10px',
                  borderRadius: '8px',
                  background: '#0f121c',
                  border: '1px solid var(--border-medium)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: 'var(--citrus-200)',
                }}
              >
                <Home size={13} />
                <span>{item.homesLimit} /sethome</span>
              </span>
            )}
            {item.ahSlots !== undefined && (
              <span
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 10px',
                  borderRadius: '8px',
                  background: '#0f121c',
                  border: '1px solid var(--border-medium)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: 'var(--leaf-400)',
                }}
              >
                <Store size={13} />
                <span>{item.ahSlots} /ah Slots</span>
              </span>
            )}
            {item.chatTag && (
              <span
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '5px 10px',
                  borderRadius: '8px',
                  background: '#0f121c',
                  border: '1px solid var(--border-medium)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: item.chatTagColor ?? item.accentColor,
                }}
              >
                Tag: {item.chatTag}
              </span>
            )}
          </div>
        )}

        {/* Included Perks */}
        <div style={{ marginBottom: item.dropTable ? '18px' : '20px' }}>
          <div
            className="font-display"
            style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}
          >
            Included In Package
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {item.perks.map((perk) => (
              <div
                key={perk}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  padding: '9px 12px',
                  borderRadius: '9px',
                  background: '#0f121c',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.88rem',
                }}
              >
                <CheckCircle2 size={15} color="var(--leaf-400)" style={{ flexShrink: 0 }} />
                <span>{perk}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Crate Drop Table if applicable */}
        {item.dropTable && (
          <div style={{ marginBottom: '20px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                flexWrap: 'wrap',
                marginBottom: 8,
              }}
            >
              <div
                className="font-display"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: 'var(--citrus-300)',
                  textTransform: 'uppercase',
                }}
              >
                <Sparkles size={14} />
                <span>Crate Drop Table ({item.dropTable.length} Rewards)</span>
              </div>
              <span
                className="font-mono"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '3px 8px',
                  borderRadius: '999px',
                  background: 'rgba(56, 209, 23, 0.12)',
                  border: '1px solid rgba(92, 230, 58, 0.35)',
                  color: 'var(--leaf-400)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                }}
              >
                <ShieldCheck size={12} />
                <span>{totalDropOdds}% Verified Odds</span>
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {item.dropTable.map((drop) => {
                const color = RARITY_COLORS[drop.rarity];
                return (
                  <div
                    key={drop.name}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '9px',
                      background: '#0f121c',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                        <span
                          className="font-pixel"
                          style={{
                            fontSize: '0.58rem',
                            color,
                            border: `1px solid ${color}44`,
                            padding: '2px 6px',
                            borderRadius: 4,
                          }}
                        >
                          {drop.rarity}
                        </span>
                        <strong style={{ fontSize: '0.9rem' }}>{drop.name}</strong>
                      </div>
                      <span className="font-mono" style={{ fontSize: '0.84rem', fontWeight: 700, color }}>
                        {drop.chance}%
                      </span>
                    </div>
                    <div style={{ height: 4, borderRadius: 999, background: '#1e2334', overflow: 'hidden', marginBottom: 4 }}>
                      <div style={{ width: `${drop.chance}%`, height: '100%', background: color }} />
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {drop.description}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '14px',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div>
            <span className="font-display" style={{ fontSize: '1.38rem', fontWeight: 800, color: item.accentColor }}>
              {formatPrice(item.priceUsd, currency)}
            </span>
            {item.monthlyLabel && (
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: 4 }}>
                /mo
              </span>
            )}
          </div>

          <button
            type="button"
            className="btn-voxel btn-voxel-primary"
            onClick={() => {
              onAddToCart(item);
              onClose();
            }}
          >
            <ShoppingBag size={15} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
