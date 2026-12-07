import { useEffect, useState } from 'react';
import { ArrowRight, Check, Clock, Copy, Gift } from 'lucide-react';
import { COUPONS, SEASONAL_SALE, type CouponCode } from '../config/serverConfig';

interface ChristmasSaleBannerProps {
  appliedCoupon?: string;
  onSelectCoupon: (coupon: CouponCode) => void;
  onShopNow?: () => void;
}

function formatRemainingTime(targetMs: number, nowMs: number): string {
  const diff = targetMs - nowMs;
  if (diff <= 0) return 'Final hours';
  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  return days > 0 ? `${days}d ${hours}h left` : `${hours}h left`;
}

/**
 * Large featured Christmas Sale banner displaying seasonal codes,
 * the December 30 deadline, and live remaining time.
 */
export function ChristmasSaleBanner({
  appliedCoupon = '',
  onSelectCoupon,
  onShopNow,
}: ChristmasSaleBannerProps) {
  const [countdown, setCountdown] = useState<string | null>(null);

  useEffect(() => {
    const targetMs = Date.parse(SEASONAL_SALE.endsAtIso);
    if (Number.isNaN(targetMs)) return;

    const tick = () => {
      setCountdown(formatRemainingTime(targetMs, Date.now()));
    };

    const initialTimer = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 60_000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  const normalizedApplied = appliedCoupon.trim().toUpperCase();

  return (
    <div className="store-promo-bar">
      <div className="store-promo-left">
        <div className="store-promo-badges">
          <span className="store-promo-badge font-display">
            <Gift size={14} />
            <span>{SEASONAL_SALE.badge}</span>
          </span>
          <span className="store-promo-deadline">
            <Clock size={13} />
            <span>
              {SEASONAL_SALE.endsLabel}
              {countdown ? ` · ${countdown}` : ''}
            </span>
          </span>
        </div>

        <h2 className="store-promo-title font-display">{SEASONAL_SALE.headline}</h2>
        <p className="store-promo-sub">{SEASONAL_SALE.description}</p>
      </div>

      <div className="store-promo-right">
        <div className="store-promo-actions">
          {COUPONS.map((coupon) => {
            const isActive = normalizedApplied === coupon.code;
            return (
              <button
                key={coupon.code}
                type="button"
                className={`store-promo-chip${coupon.highlight ? ' featured' : ''}${isActive ? ' active' : ''}`}
                onClick={() => onSelectCoupon(coupon)}
                title={`Apply & copy ${coupon.code} (${coupon.label})`}
              >
                {isActive ? <Check size={14} /> : <Copy size={14} />}
                <span>
                  <strong>{coupon.code}</strong> · {coupon.label}
                </span>
              </button>
            );
          })}
        </div>

        {onShopNow && (
          <button
            type="button"
            className="btn-voxel btn-voxel-primary store-promo-cta"
            onClick={onShopNow}
          >
            <span>Shop Christmas Sale</span>
            <ArrowRight size={15} />
          </button>
        )}
      </div>
    </div>
  );
}
