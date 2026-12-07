import { useEffect } from 'react';
import { X, Trash2, Plus, Minus, ArrowUpRight, ShoppingBag, Tag } from 'lucide-react';
import {
  SEASONAL_SALE,
  calculateCartPricing,
  formatPrice,
  type CurrencyCode,
  type StoreItem,
} from '../config/serverConfig';
import { getMinecraftAvatarUrl, isValidMinecraftIgn } from '../utils/mcAvatar';
import { StoreArtwork } from './StoreArtwork';

export interface CartEntry {
  item: StoreItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: CartEntry[];
  currency: CurrencyCode;
  playerIgn: string;
  discordTag: string;
  appliedCoupon?: string;
  onOpenSignIn: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onContinueToCheckout: () => void;
}

export function CartDrawer({
  open,
  onClose,
  entries,
  currency,
  playerIgn,
  discordTag,
  appliedCoupon = '',
  onOpenSignIn,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onContinueToCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotalUsd = entries.reduce(
    (sum, entry) => sum + entry.item.priceUsd * entry.quantity,
    0,
  );
  const { activeCoupon, discountUsd, totalUsd } = calculateCartPricing(subtotalUsd, appliedCoupon);
  const totalCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const validIgn = isValidMinecraftIgn(playerIgn) ? playerIgn.trim() : '';

  return (
    <div
      className="cart-drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Vibrant Orange Header */}
        <div className="cart-drawer-header-orange">
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
            <div>
              <span
                className="font-display"
                style={{
                  display: 'inline-block',
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: '#190a00',
                  color: '#ffd46b',
                  fontSize: '0.66rem',
                  fontWeight: 800,
                  letterSpacing: '0.07em',
                  marginBottom: '6px',
                }}
              >
                YOUR NEXT UPGRADE
              </span>
              <h2 className="font-display" style={{ margin: '0 0 4px', fontSize: '1.75rem', lineHeight: 1.05, fontWeight: 800 }}>
                Your cart.
              </h2>
              <div
                style={{
                  display: 'inline-block',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  background: 'rgba(20, 8, 0, 0.3)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                }}
              >
                {totalCount === 0
                  ? 'No upgrades queued yet'
                  : `${totalCount} upgrade${totalCount > 1 ? 's' : ''} ready for your adventure`}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '999px',
                  border: 'none',
                  background: 'rgba(255, 255, 255, 0.25)',
                  color: '#ffffff',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
              <img
                src="/images/logo.webp"
                alt="OrangeSMP"
                className="pixelated"
                style={{ width: 42, height: 42, borderRadius: 8, border: '2px solid rgba(255,255,255,0.4)' }}
              />
            </div>
          </div>
        </div>

        {/* Cart Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px' }}>
          {entries.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '44px 12px', color: 'var(--text-muted)' }}>
              <ShoppingBag size={34} style={{ margin: '0 auto 10px', opacity: 0.4 }} />
              <p style={{ margin: 0, fontSize: '0.92rem' }}>
                Your cart is empty. Browse Ranks, Keys, or Tokens to add items.
              </p>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {entries.length} package{entries.length > 1 ? 's' : ''} in basket
                </span>
                <button
                  type="button"
                  onClick={onClearCart}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '2px 4px',
                    color: 'var(--text-muted)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textDecoration: 'underline',
                    cursor: 'pointer',
                  }}
                >
                  Clear cart
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                {entries.map((entry) => {
                  const lineTotalUsd = entry.item.priceUsd * entry.quantity;
                  return (
                    <div
                      key={entry.item.id}
                      style={{
                        padding: '12px',
                        borderRadius: '12px',
                        background: '#171a26',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                      }}
                    >
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: '10px',
                          background: entry.item.cardBg,
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <StoreArtwork kind={entry.item.artKind} size={36} />
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          className="font-display"
                          style={{
                            fontWeight: 700,
                            fontSize: '0.95rem',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {entry.item.name}
                        </div>
                        <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--citrus-300)', fontWeight: 700 }}>
                          {formatPrice(lineTotalUsd, currency)}
                          {entry.item.monthlyLabel ? '/mo' : ''}
                          {entry.quantity > 1 && (
                            <span style={{ color: 'var(--text-muted)', fontWeight: 500, marginLeft: 5 }}>
                              ({formatPrice(entry.item.priceUsd, currency)} ea)
                            </span>
                          )}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.item.id, -1)}
                          aria-label="Decrease quantity"
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 6,
                            border: '1px solid var(--border-medium)',
                            background: '#10131c',
                            color: 'var(--text-primary)',
                            cursor: 'pointer',
                            display: 'grid',
                            placeItems: 'center',
                          }}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-mono" style={{ minWidth: 20, textAlign: 'center', fontSize: '0.84rem' }}>
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.item.id, 1)}
                          aria-label="Increase quantity"
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 6,
                            border: '1px solid var(--border-medium)',
                            background: '#10131c',
                            color: 'var(--text-primary)',
                            cursor: 'pointer',
                            display: 'grid',
                            placeItems: 'center',
                          }}
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.item.id)}
                          aria-label="Remove item"
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 6,
                            border: '1px solid var(--border-subtle)',
                            background: '#10131c',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            display: 'grid',
                            placeItems: 'center',
                          }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* Delivering To Box */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: '12px',
              background: '#171a26',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
              <img
                src={getMinecraftAvatarUrl(validIgn || 'MHF_Steve', 40)}
                onError={(e) => {
                  e.currentTarget.src = '/images/logo.webp';
                }}
                alt="Account head"
                className="pixelated"
                style={{ width: 32, height: 32, borderRadius: 6, flexShrink: 0 }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  Delivering to
                </div>
                <div
                  className="font-display"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.94rem',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {validIgn || 'Not signed in'}
                  {discordTag ? (
                    <span style={{ fontSize: '0.74rem', color: 'var(--citrus-300)', marginLeft: 6 }}>
                      (@{discordTag})
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSignIn}
              style={{
                padding: '5px 9px',
                borderRadius: '6px',
                border: '1px solid rgba(255, 107, 0, 0.45)',
                background: 'rgba(255, 107, 0, 0.16)',
                color: 'var(--citrus-300)',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {validIgn ? 'Change account' : 'Sign in'}
            </button>
          </div>
        </div>

        {/* Footer Totals */}
        <div
          style={{
            padding: '16px 18px 20px',
            borderTop: '1px solid var(--border-subtle)',
            background: '#0f111a',
          }}
        >
          {activeCoupon && discountUsd > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <span>Subtotal</span>
              <span className="font-mono">{formatPrice(subtotalUsd, currency)}</span>
            </div>
          )}
          {activeCoupon && discountUsd > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px', fontSize: '0.82rem', color: 'var(--leaf-400)' }}>
              <span>Coupon ({activeCoupon.code} · -{activeCoupon.discountPercent}%)</span>
              <span className="font-mono">-{formatPrice(discountUsd, currency)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
              {activeCoupon && discountUsd > 0 ? 'Estimated Total' : 'Subtotal'}
            </span>
            <span className="font-display" style={{ fontSize: '1.38rem', fontWeight: 800 }}>
              {formatPrice(activeCoupon && discountUsd > 0 ? totalUsd : subtotalUsd, currency)}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '6px 10px',
              marginBottom: '12px',
              borderRadius: '8px',
              background: activeCoupon ? 'rgba(56, 209, 23, 0.12)' : 'rgba(255, 107, 0, 0.1)',
              border: `1px solid ${activeCoupon ? 'rgba(92, 230, 58, 0.35)' : 'rgba(255, 133, 36, 0.28)'}`,
              fontSize: '0.75rem',
              color: activeCoupon ? 'var(--leaf-400)' : 'var(--citrus-200)',
            }}
          >
            <Tag size={12} />
            <span>
              {activeCoupon ? (
                <>
                  Promo <code className="font-mono">{activeCoupon.code}</code> applied ({activeCoupon.discountPercent}% Off)
                </>
              ) : (
                <>
                  Christmas Sale (Till Dec 30): use <code className="font-mono">{SEASONAL_SALE.featuredCode}</code> (25% Off)
                </>
              )}
            </span>
          </div>

          <button
            type="button"
            disabled={entries.length === 0}
            className="btn-voxel btn-voxel-primary"
            style={{ width: '100%', padding: '12px 16px', fontSize: '0.88rem', letterSpacing: '0.03em' }}
            onClick={() => {
              if (!validIgn) {
                onOpenSignIn();
                return;
              }
              onContinueToCheckout();
            }}
          >
            <span>{validIgn ? 'CONTINUE TO CHECKOUT' : 'SIGN IN TO CHECKOUT'}</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </aside>
    </div>
  );
}
