import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageSquare,
  CreditCard,
  QrCode,
  Tag,
  ExternalLink,
  Copy,
  Check,
  ShoppingBag,
  ArrowLeft,
  Info,
  Maximize2,
  X,
  Lock,
  Coins,
  Smartphone,
  Wallet,
} from 'lucide-react';
import {
  COUPONS,
  SERVER_INFO,
  STORE_ITEMS,
  calculateCartPricing,
  formatPrice,
  type CurrencyCode,
  type StoreItem,
} from '../config/serverConfig';
import { createTebexOrPreviewCheckout, isTebexLiveConfigured } from '../services/tebexService';
import { isValidMinecraftIgn } from '../utils/mcAvatar';
import type { CartEntry } from './CartDrawer';
import { StoreArtwork } from './StoreArtwork';

interface CheckoutViewProps {
  entries: CartEntry[];
  currency: CurrencyCode;
  playerIgn: string;
  discordTag: string;
  onChangeDiscordTag: (tag: string) => void;
  appliedCoupon: string;
  onApplyCoupon: (code: string) => void;
  onAddUpsell: (item: StoreItem) => void;
  onCancelCheckout: () => void;
  onOrderCompleted: (ign: string, packageName: string) => void;
}

export function CheckoutView({
  entries,
  currency,
  playerIgn,
  discordTag,
  onChangeDiscordTag,
  appliedCoupon,
  onApplyCoupon,
  onAddUpsell,
  onCancelCheckout,
  onOrderCompleted,
}: CheckoutViewProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [couponDraft, setCouponDraft] = useState(appliedCoupon);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'tebex' | 'card' | 'upi'>('upi');
  const [upiUtr, setUpiUtr] = useState('');
  const [copiedReceipt, setCopiedReceipt] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [completedInfo, setCompletedInfo] = useState<{
    orderId: string;
    ign: string;
    discordTag: string;
    mode: 'live-tebex' | 'preview';
    paymentType: 'tebex' | 'card' | 'upi';
    upiUtr: string;
    checkoutUrl?: string;
    items: CartEntry[];
    subtotalFormatted: string;
    discountFormatted: string | null;
    totalFormatted: string;
    totalInrFormatted: string;
  } | null>(null);

  const [qrZoomOpen, setQrZoomOpen] = useState(false);

  useEffect(() => {
    if (!qrZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQrZoomOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrZoomOpen]);

  // Empty Cart Guard
  if (entries.length === 0 && !completedInfo) {
    return (
      <section className="section" style={{ paddingTop: '28px' }}>
        <div className="container">
          <div className="empty-checkout-card">
            <ShoppingBag size={36} color="var(--citrus-300)" style={{ margin: '0 auto 12px' }} />
            <h1 className="font-display" style={{ margin: '0 0 8px', fontSize: '1.45rem', fontWeight: 800 }}>
              Your checkout basket is empty
            </h1>
            <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Add a Rank, Crate Key, Token vault, or Starter Bundle from the store before checking out.
            </p>
            <button
              type="button"
              className="btn-voxel btn-voxel-primary"
              onClick={onCancelCheckout}
            >
              <ArrowLeft size={15} />
              <span>Browse Store</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const tebexLive = isTebexLiveConfigured();
  const subtotalUsd = entries.reduce((sum, e) => sum + e.item.priceUsd * e.quantity, 0);
  const { activeCoupon, discountUsd, totalUsd } = calculateCartPricing(subtotalUsd, appliedCoupon);
  const totalInrFormatted = formatPrice(totalUsd, 'INR');

  const displayItems = completedInfo ? completedInfo.items : entries;

  const upsellCandidates = ['key-prime', 'key-party', 'rank-vip']
    .map((id) => STORE_ITEMS.find((i) => i.id === id))
    .filter((item): item is StoreItem => Boolean(item && !entries.some((e) => e.item.id === item.id)));

  const handleCouponApply = (explicitCode?: string) => {
    const code = (explicitCode ?? couponDraft).trim().toUpperCase();
    setCouponDraft(code);
    if (!code) {
      onApplyCoupon('');
      setCouponError(null);
      return;
    }
    const found = COUPONS.find((c) => c.code === code);
    if (!found) {
      setCouponError('Unknown code (try XMAS25, VIP15, or ORANGE10)');
      return;
    }
    setCouponError(null);
    onApplyCoupon(found.code);
  };

  const handleClearCoupon = () => {
    setCouponDraft('');
    setCouponError(null);
    onApplyCoupon('');
  };

  const handleFinalizeOrder = async () => {
    const cleanIgn = playerIgn.trim();
    if (!isValidMinecraftIgn(cleanIgn)) {
      setOrderError('Please sign in with a valid Minecraft IGN before placing an order.');
      return;
    }
    setSubmitting(true);
    setOrderError(null);
    try {
      const res = await createTebexOrPreviewCheckout({
        username: cleanIgn,
        discordTag: discordTag.trim() || undefined,
        entries,
        couponCode: activeCoupon?.code,
      });

      if (paymentMethod !== 'upi' && res.mode === 'live-tebex' && res.checkoutUrl) {
        window.location.assign(res.checkoutUrl);
        return;
      }

      const mainItemName = entries[0]?.item.name ?? 'Store Package';
      const orderSummaryLabel =
        entries.length > 1 ? `${mainItemName} (+${entries.length - 1})` : mainItemName;
      const cleanDiscord = discordTag.trim();
      setCompletedInfo({
        orderId: res.orderId,
        ign: cleanIgn,
        discordTag: cleanDiscord,
        mode: res.mode,
        paymentType: paymentMethod,
        upiUtr: upiUtr.trim(),
        items: [...entries],
        subtotalFormatted: formatPrice(subtotalUsd, currency),
        discountFormatted: discountUsd > 0 ? formatPrice(discountUsd, currency) : null,
        totalFormatted: formatPrice(totalUsd, currency),
        totalInrFormatted,
      });
      setStep(3);
      onOrderCompleted(cleanIgn, orderSummaryLabel);
    } catch (err) {
      setOrderError(err instanceof Error ? err.message : 'Checkout error');
    } finally {
      setSubmitting(false);
    }
  };

  const copyReceiptText = async () => {
    if (!completedInfo) return;
    const itemList = completedInfo.items
      .map((e) => `${e.item.name} x${e.quantity}`)
      .join(', ');
    const summary = [
      `Order: ${completedInfo.orderId}`,
      `IGN: ${completedInfo.ign}`,
      completedInfo.discordTag ? `Discord: ${completedInfo.discordTag}` : null,
      `Items: ${itemList}`,
      `Amount: ${
        completedInfo.paymentType === 'upi'
          ? `${completedInfo.totalInrFormatted} (UPI / FamPay)`
          : completedInfo.totalFormatted
      }`,
      completedInfo.upiUtr ? `UTR: ${completedInfo.upiUtr}` : null,
    ]
      .filter(Boolean)
      .join(' | ');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedReceipt(true);
      window.setTimeout(() => setCopiedReceipt(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="section" style={{ paddingTop: '28px' }}>
      <div className="container">
        <div className="checkout-layout">
          {/* Left Order Summary Column */}
          <aside className="voxel-card" style={{ padding: '20px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px',
              }}
            >
              <strong className="font-display" style={{ fontSize: '1.05rem' }}>
                {(completedInfo ? completedInfo.ign : playerIgn) || 'Guest'}&apos;s order
              </strong>
              <button
                type="button"
                onClick={onCancelCheckout}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: '0.84rem',
                }}
              >
                Back to Store
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '18px' }}>
              {displayItems.map((entry) => (
                <div
                  key={entry.item.id}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '8px',
                      background: entry.item.cardBg,
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <StoreArtwork kind={entry.item.artKind} size={32} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="font-display" style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      {entry.item.name} {entry.quantity > 1 ? `x${entry.quantity}` : ''}
                    </div>
                    <div className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {formatPrice(entry.item.priceUsd * entry.quantity, currency)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {step < 3 && (
              <div style={{ marginBottom: '18px' }}>
                <label
                  htmlFor="checkout-coupon"
                  style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}
                >
                  Coupon / Promo Code
                </label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <input
                    id="checkout-coupon"
                    type="text"
                    value={couponDraft}
                    onChange={(e) => setCouponDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleCouponApply();
                      }
                    }}
                    placeholder="XMAS25, VIP15, or ORANGE10"
                    style={{
                      flex: 1,
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: '#0a0c12',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.84rem',
                    }}
                  />
                  <button
                    type="button"
                    className="btn-voxel btn-voxel-secondary"
                    style={{ padding: '7px 11px', fontSize: '0.78rem' }}
                    onClick={() => handleCouponApply()}
                  >
                    <Tag size={13} />
                    <span>Apply</span>
                  </button>
                </div>

                {/* Clickable Quick-Apply Coupon Chips */}
                <div className="coupon-chip-row">
                  {COUPONS.map((coupon) => {
                    const isActive = activeCoupon?.code === coupon.code;
                    return (
                      <button
                        key={coupon.code}
                        type="button"
                        className={`coupon-chip${isActive ? ' active' : ''}`}
                        onClick={() =>
                          isActive ? handleClearCoupon() : handleCouponApply(coupon.code)
                        }
                      >
                        {isActive ? '✓ ' : '+ '}
                        {coupon.code} ({coupon.label})
                      </button>
                    );
                  })}
                </div>

                {couponError && (
                  <div style={{ fontSize: '0.74rem', color: 'var(--danger-500)', marginTop: 6 }}>
                    {couponError}
                  </div>
                )}
                {activeCoupon && !couponError && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      marginTop: 6,
                      padding: '5px 8px',
                      borderRadius: '7px',
                      background: 'rgba(56, 209, 23, 0.12)',
                      border: '1px solid rgba(92, 230, 58, 0.35)',
                      fontSize: '0.74rem',
                      color: 'var(--leaf-400)',
                    }}
                  >
                    <span>
                      Applied <strong>{activeCoupon.code}</strong> ({activeCoupon.label})
                    </span>
                    <button
                      type="button"
                      onClick={handleClearCoupon}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer',
                        fontSize: '0.72rem',
                        textDecoration: 'underline',
                        padding: 0,
                      }}
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            )}

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                <span>Subtotal:</span>
                <span className="font-mono">{completedInfo ? completedInfo.subtotalFormatted : formatPrice(subtotalUsd, currency)}</span>
              </div>
              {(completedInfo ? completedInfo.discountFormatted : discountUsd > 0) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', color: 'var(--leaf-400)' }}>
                  <span>Discount:</span>
                  <span className="font-mono">-{completedInfo ? completedInfo.discountFormatted : formatPrice(discountUsd, currency)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: '6px' }}>
                <span className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  Total Price:
                </span>
                <span className="font-display" style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--citrus-300)' }}>
                  {completedInfo ? completedInfo.totalFormatted : formatPrice(totalUsd, currency)}
                </span>
              </div>
              {currency !== 'INR' && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  <span>UPI / INR Equivalent:</span>
                  <span className="font-mono" style={{ color: 'var(--text-secondary)' }}>
                    {completedInfo ? completedInfo.totalInrFormatted : totalInrFormatted}
                  </span>
                </div>
              )}
            </div>
          </aside>

          {/* Right 3-Step Checkout Panel */}
          <div className="voxel-card" style={{ padding: '24px' }}>
            {/* Numbered 3-Step Indicator */}
            <div className="checkout-steps" role="list" aria-label="Checkout progress">
              <button
                type="button"
                className={`checkout-step${step === 1 ? ' active' : ' done'}`}
                onClick={() => {
                  if (step === 2) setStep(1);
                }}
                disabled={step !== 2}
                style={{
                  cursor: step === 2 ? 'pointer' : 'default',
                  textAlign: 'left',
                }}
              >
                <span className="font-mono" style={{ fontWeight: 800 }}>
                  {step > 1 ? '✓' : '1.'}
                </span>
                <span>1. Add-ons</span>
              </button>

              <div className={`checkout-step${step === 2 ? ' active' : step === 3 ? ' done' : ''}`}>
                <span className="font-mono" style={{ fontWeight: 800 }}>
                  {step === 3 ? '✓' : '2.'}
                </span>
                <span>2. Payment &amp; Sync</span>
              </div>

              <div className={`checkout-step${step === 3 ? ' active done' : ''}`}>
                <span className="font-mono" style={{ fontWeight: 800 }}>
                  {step === 3 ? '✓' : '3.'}
                </span>
                <span>3. Confirmed</span>
              </div>
            </div>

            {step === 1 && (
              <div>
                <h2 className="font-display" style={{ margin: '0 0 14px', fontSize: '1.18rem' }}>
                  You might like
                </h2>

                {upsellCandidates.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px' }}>
                    {upsellCandidates.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          padding: '12px 14px',
                          borderRadius: '10px',
                          background: '#0f121b',
                          border: '1px solid var(--border-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div
                            style={{
                              width: 44,
                              height: 44,
                              borderRadius: '8px',
                              background: item.cardBg,
                              display: 'grid',
                              placeItems: 'center',
                            }}
                          >
                            <StoreArtwork kind={item.artKind} size={36} />
                          </div>
                          <div>
                            <div className="font-display" style={{ fontWeight: 700 }}>
                              {item.name}
                            </div>
                            <div className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                              {formatPrice(item.priceUsd, currency)}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="btn-voxel btn-voxel-secondary"
                          style={{ padding: '7px 15px', fontSize: '0.82rem' }}
                          onClick={() => onAddUpsell(item)}
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
                    Your basket looks ready. Continue to link Discord and finish checkout.
                  </p>
                )}

                <button
                  type="button"
                  className="btn-voxel btn-voxel-primary"
                  onClick={() => setStep(2)}
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div
                  style={{
                    padding: '14px',
                    borderRadius: '10px',
                    background: '#0f121b',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: 8, flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.9rem' }}>
                      <MessageSquare size={15} color="var(--citrus-400)" />
                      <span>Discord Role Sync ({SERVER_INFO.discordHandle})</span>
                    </span>
                    <a
                      href={SERVER_INFO.discordUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: '0.78rem', color: 'var(--citrus-300)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    >
                      <span>Join Server</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                  <input
                    type="text"
                    value={discordTag}
                    onChange={(e) => onChangeDiscordTag(e.target.value)}
                    placeholder="Discord username for role sync & ticket receipt..."
                    aria-label="Discord username"
                    style={{
                      width: '100%',
                      padding: '9px 11px',
                      borderRadius: '8px',
                      background: '#0a0c12',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.84rem',
                    }}
                  />
                </div>

                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: 8 }}>
                    Payment Method
                  </div>
                  <div className="payment-methods-grid">
                    {(
                      [
                        { id: 'upi', label: 'UPI / FamPay', icon: QrCode, available: true },
                        {
                          id: 'tebex',
                          label: tebexLive ? 'Tebex Live' : 'Tebex Checkout',
                          icon: CreditCard,
                          available: true,
                        },
                        { id: 'card', label: 'Debit / Credit Card', icon: CreditCard, available: true },
                        { id: 'paypal', label: 'PayPal', icon: Wallet, available: false },
                        { id: 'crypto', label: 'Crypto (BTC / USDT)', icon: Coins, available: false },
                        { id: 'nepali', label: 'Nepali (eSewa / Khalti)', icon: Smartphone, available: false },
                      ] as const
                    ).map((opt) => {
                      const Icon = opt.icon;
                      const active = opt.available && paymentMethod === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={!opt.available}
                          aria-disabled={!opt.available}
                          title={!opt.available ? `${opt.label} is currently not available` : opt.label}
                          className={`payment-method-btn${active ? ' active' : ''}`}
                          onClick={() => {
                            if (opt.available) {
                              setPaymentMethod(opt.id);
                            }
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                            <Icon size={14} />
                            <span>{opt.label}</span>
                          </span>
                          {!opt.available && (
                            <span className="payment-method-badge-off">
                              <Lock size={10} />
                              <span>Not Available</span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8 }}>
                    PayPal, Crypto, and Nepali (eSewa / Khalti) payments are currently <strong style={{ color: '#ff7b6e' }}>not available</strong>. Use <strong style={{ color: 'var(--text-secondary)' }}>UPI / FamPay</strong> or <strong style={{ color: 'var(--text-secondary)' }}>Tebex</strong> above.
                  </div>
                </div>

                {/* Live FamPay UPI QR Payment Panel */}
                {paymentMethod === 'upi' && (
                  <div className="upi-qr-panel">
                    <div className="upi-qr-card">
                      <button
                        type="button"
                        className="upi-qr-frame"
                        onClick={() => setQrZoomOpen(true)}
                        title="Click to enlarge FamPay QR"
                        aria-label="Enlarge FamPay UPI QR Code"
                      >
                        <img
                          src="/images/upi-fampay.jpg"
                          alt="FamPay UPI QR Code for OrangeSMP"
                          className="upi-qr-img"
                        />
                      </button>
                      <button
                        type="button"
                        className="upi-qr-zoom-btn"
                        onClick={() => setQrZoomOpen(true)}
                      >
                        <Maximize2 size={13} />
                        <span>Enlarge QR</span>
                      </button>
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                        <span style={{ fontSize: '0.74rem', color: 'var(--citrus-300)', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                          Scan with FamPay / GPay / PhonePe / Paytm
                        </span>
                        <span
                          className="font-mono"
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            padding: '2px 8px',
                            borderRadius: '999px',
                            background: 'rgba(56, 209, 23, 0.14)',
                            border: '1px solid rgba(92, 230, 58, 0.4)',
                            color: 'var(--leaf-400)',
                          }}
                        >
                          INR {totalInrFormatted}
                        </span>
                      </div>
                      <div className="font-display" style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff', marginBottom: 6 }}>
                        Pay {totalInrFormatted}
                      </div>
                      <ol style={{ margin: '0 0 10px', paddingLeft: '16px', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                        <li>Scan this FamPay QR and send exact amount <strong>{totalInrFormatted}</strong>.</li>
                        <li>Enter your 12-digit UPI UTR / Ref ID from your payment receipt below (recommended for faster verification).</li>
                        <li>Submit, make a ticket with the screenshot of the payment, and ping <code className="font-mono" style={{ color: 'var(--citrus-300)' }}>maxwell0901</code> on Discord for instant activation.</li>
                      </ol>

                      <input
                        type="text"
                        value={upiUtr}
                        onChange={(e) => setUpiUtr(e.target.value)}
                        placeholder="12-digit UPI UTR / Ref No. (e.g. 4329xxxxxxxx)"
                        aria-label="UPI UTR reference number"
                        style={{
                          width: '100%',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          background: '#0a0c12',
                          border: '1px solid var(--border-medium)',
                          color: 'var(--text-primary)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.82rem',
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Tebex / Card Mode Clarity Banner */}
                {paymentMethod !== 'upi' && (
                  <div
                    style={{
                      padding: '14px',
                      borderRadius: '10px',
                      background: '#0f121b',
                      border: `1px solid ${tebexLive ? 'rgba(92, 230, 58, 0.4)' : 'rgba(255, 133, 36, 0.4)'}`,
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      fontSize: '0.82rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Info
                      size={17}
                      color={tebexLive ? 'var(--leaf-400)' : 'var(--citrus-300)'}
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <div>
                      <div className="font-display" style={{ fontWeight: 800, color: 'var(--text-primary)', marginBottom: 3 }}>
                        {tebexLive
                          ? 'Live Tebex Headless Redirect Ready'
                          : 'Preview / Manual Discord Ticket Mode'}
                      </div>
                      {tebexLive ? (
                        <span>
                          Clicking submit creates a live Tebex basket for{' '}
                          <code className="font-mono">{playerIgn}</code> and redirects straight to{' '}
                          <strong>{SERVER_INFO.tebexStoreDomain}</strong> hosted checkout.
                        </span>
                      ) : (
                        <span>
                          Live Tebex token is not configured in this build, so this flow creates an order receipt in preview mode. Copy your receipt on the next step and open a ticket in{' '}
                          <strong>{SERVER_INFO.discordHandle}</strong> (or switch to <strong>UPI / FamPay</strong> above).
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {orderError && (
                  <div style={{ fontSize: '0.82rem', color: 'var(--danger-500)' }}>{orderError}</div>
                )}

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-voxel btn-voxel-secondary"
                    onClick={() => setStep(1)}
                  >
                    Back to Add-ons
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    className="btn-voxel btn-voxel-primary"
                    onClick={() => void handleFinalizeOrder()}
                  >
                    <span>
                      {submitting
                        ? 'Processing...'
                        : paymentMethod === 'upi'
                          ? `I've Paid ${totalInrFormatted} — Submit Order`
                          : tebexLive
                            ? 'Proceed to Tebex Payment'
                            : 'Complete Preview Order'}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && completedInfo && (
              <div
                style={{
                  padding: '20px',
                  borderRadius: '12px',
                  background: 'rgba(56, 209, 23, 0.08)',
                  border: '1px solid rgba(56, 209, 23, 0.4)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: 10 }}>
                  <CheckCircle2 size={24} color="var(--leaf-400)" />
                  <h2 className="font-display" style={{ margin: 0, fontSize: '1.25rem' }}>
                    Order Confirmed
                  </h2>
                </div>
                <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Order <code className="font-mono">{completedInfo.orderId}</code> queued for{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>{completedInfo.ign}</strong> on{' '}
                  <code className="font-mono">{SERVER_INFO.ip}</code>.
                  {completedInfo.paymentType === 'upi'
                    ? ` FamPay UPI amount: ${completedInfo.totalInrFormatted}${completedInfo.upiUtr ? ` (UTR: ${completedInfo.upiUtr})` : ''}.`
                    : ''}
                  {completedInfo.discordTag ? ` Discord synced to @${completedInfo.discordTag}.` : ''}
                </p>

                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'rgba(255, 107, 0, 0.14)',
                    border: '1px solid rgba(255, 133, 36, 0.5)',
                    marginBottom: '16px',
                    fontSize: '0.9rem',
                    color: '#ffffff',
                    fontWeight: 600,
                    lineHeight: 1.5,
                  }}
                >
                  Make a ticket with the screenshot of the payment and ping{' '}
                  <code className="font-mono" style={{ color: 'var(--citrus-300)', fontWeight: 800 }}>
                    maxwell0901
                  </code>
                  !
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-voxel btn-voxel-leaf"
                    onClick={() => void copyReceiptText()}
                  >
                    {copiedReceipt ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copiedReceipt ? 'Copied Receipt' : 'Copy Order Details'}</span>
                  </button>
                  <a
                    href={SERVER_INFO.discordUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-voxel btn-voxel-primary"
                  >
                    <MessageSquare size={15} />
                    <span>Open Discord Ticket</span>
                  </a>
                  <button
                    type="button"
                    className="btn-voxel btn-voxel-secondary"
                    onClick={onCancelCheckout}
                  >
                    Back to Store
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {qrZoomOpen && (
        <div
          className="backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged FamPay UPI QR Code"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setQrZoomOpen(false);
            }
          }}
        >
          <div
            className="voxel-card"
            style={{
              width: 'min(92vw, 460px)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              borderColor: 'rgba(255, 133, 36, 0.7)',
            }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--citrus-300)', fontWeight: 800, letterSpacing: '0.06em' }}>
                  FAMPAY / UPI SCANNER
                </div>
                <div className="font-display" style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>
                  Pay {totalInrFormatted}
                </div>
              </div>
              <button
                type="button"
                aria-label="Close enlarged QR modal"
                onClick={() => setQrZoomOpen(false)}
                className="btn-voxel btn-voxel-secondary"
                style={{ padding: '7px 10px' }}
              >
                <X size={16} />
              </button>
            </div>

            <div
              className="upi-qr-frame"
              style={{
                width: 'min(82vw, 410px)',
                cursor: 'default',
              }}
            >
              <img
                src="/images/upi-fampay.jpg"
                alt="Enlarged FamPay UPI QR Code for OrangeSMP"
                className="upi-qr-img"
              />
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
              Scan with FamPay, Google Pay, PhonePe, or Paytm and enter your UTR number below.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
