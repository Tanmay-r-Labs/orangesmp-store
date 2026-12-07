import { useEffect, useState } from 'react';
import {
  ShoppingBag,
  Home,
  Store,
  Vote,
  ScrollText,
  Menu,
  X,
  Globe,
} from 'lucide-react';
import {
  CURRENCIES,
  SERVER_INFO,
  VOTING_STATUS,
  type CurrencyCode,
} from '../config/serverConfig';
import { getMinecraftAvatarUrl, isValidMinecraftIgn } from '../utils/mcAvatar';

export type ActiveTab = 'home' | 'store' | 'vote' | 'rules';

interface NavbarProps {
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
  cartCount: number;
  onOpenCart: () => void;
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  playerIgn: string;
  onOpenSignIn: () => void;
  serverOnline: boolean;
}

export function Navbar({
  activeTab,
  onNavigate,
  cartCount,
  onOpenCart,
  currency,
  onChangeCurrency,
  playerIgn,
  onOpenSignIn,
  serverOnline,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems: { id: ActiveTab; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'store', label: 'Store', icon: Store },
    { id: 'vote', label: 'Vote', icon: Vote },
    { id: 'rules', label: 'Rules', icon: ScrollText },
  ];

  const handleNav = (tab: ActiveTab) => {
    onNavigate(tab);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const validIgn = isValidMinecraftIgn(playerIgn) ? playerIgn.trim() : '';

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
          <button
            type="button"
            className="nav-brand"
            style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', minWidth: 0 }}
            onClick={() => handleNav('home')}
          >
            <div className="nav-logo-frame">
              <img
                src="/images/logo.webp"
                alt="OrangeSMP"
                className="pixelated"
              />
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                className="font-display"
                style={{
                  fontWeight: 800,
                  fontSize: 'clamp(0.92rem, 3.6vw, 1.08rem)',
                  lineHeight: 1.1,
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>ORANGE</span>
                <span style={{ color: 'var(--citrus-500)' }}>SMP</span>
                <span
                  className={`status-dot ${serverOnline ? 'online' : 'offline'}`}
                  title={serverOnline ? 'Server Online' : 'Server Offline'}
                />
              </div>
              <div
                className="font-mono nav-brand-sub"
                style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}
              >
                {SERVER_INFO.ip} · {SERVER_INFO.supportedVersions} Java/Bedrock
              </div>
            </div>
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  title={item.id === 'vote' && !VOTING_STATUS.enabled ? VOTING_STATUS.noticeTitle : undefined}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                  {item.id === 'vote' && !VOTING_STATUS.enabled && (
                    <span
                      style={{
                        fontSize: '0.58rem',
                        fontWeight: 800,
                        padding: '1px 5px',
                        borderRadius: '4px',
                        background: isActive ? 'rgba(20, 7, 0, 0.22)' : 'rgba(255, 75, 58, 0.16)',
                        border: isActive ? '1px solid rgba(20, 7, 0, 0.35)' : '1px solid rgba(255, 75, 58, 0.4)',
                        color: isActive ? '#140700' : '#FF7B6E',
                      }}
                    >
                      {VOTING_STATUS.navTag}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="nav-actions">
          <div className="nav-currency-desktop">
            <Globe size={13} color="var(--text-secondary)" />
            <label
              htmlFor="currency-select"
              style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}
            >
              Currency
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
              style={{
                background: 'transparent',
                color: 'var(--text-primary)',
                border: 'none',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code} style={{ background: '#131622' }}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="btn-voxel btn-voxel-secondary"
            style={{ padding: '6px 11px', height: '38px', fontSize: '0.82rem' }}
            onClick={onOpenSignIn}
          >
            <img
              src={getMinecraftAvatarUrl(validIgn || 'MHF_Steve', 28)}
              onError={(e) => {
                e.currentTarget.src = '/images/logo.webp';
              }}
              alt="Player head"
              className="pixelated"
              style={{ width: 20, height: 20, borderRadius: 4 }}
            />
            <span className="nav-signin-label">{validIgn || 'Sign in'}</span>
          </button>

          <button
            type="button"
            className="btn-voxel btn-voxel-primary"
            style={{ padding: '0 12px', height: '38px', fontSize: '0.84rem' }}
            onClick={onOpenCart}
          >
            <ShoppingBag size={15} />
            <span className="nav-cart-label">Cart</span>
            <span
              className="font-mono"
              style={{
                background: 'rgba(20, 7, 0, 0.25)',
                padding: '1px 7px',
                borderRadius: '999px',
                fontSize: '0.75rem',
                fontWeight: 700,
              }}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            className="btn-voxel btn-voxel-secondary mobile-menu-toggle"
            style={{ padding: '8px', height: '38px' }}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="region"
          aria-label="Mobile navigation"
          style={{
            background: '#11141e',
            borderBottom: '1px solid var(--border-medium)',
            padding: '12px 16px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link-btn ${isActive ? 'active' : ''}`}
                style={{ width: '100%', justifyContent: 'flex-start' }}
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={15} />
                <span>{item.label}</span>
                {item.id === 'vote' && !VOTING_STATUS.enabled && (
                  <span
                    style={{
                      marginLeft: 'auto',
                      fontSize: '0.62rem',
                      fontWeight: 800,
                      padding: '2px 6px',
                      borderRadius: '4px',
                      background: isActive ? 'rgba(20, 7, 0, 0.22)' : 'rgba(255, 75, 58, 0.16)',
                      border: isActive ? '1px solid rgba(20, 7, 0, 0.35)' : '1px solid rgba(255, 75, 58, 0.4)',
                      color: isActive ? '#140700' : '#FF7B6E',
                    }}
                  >
                    Not Working
                  </span>
                )}
              </button>
            );
          })}
          <div
            className="font-mono"
            style={{
              fontSize: '0.74rem',
              color: 'var(--citrus-200)',
              background: 'rgba(255, 107, 0, 0.08)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              padding: '7px 10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}
          >
            <span>{SERVER_INFO.ip}</span>
            <span style={{ color: 'var(--text-secondary)' }}>
              {SERVER_INFO.supportedVersions} · Bedrock :{SERVER_INFO.bedrockPort}
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '8px',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Currency</span>
            <select
              aria-label="Mobile currency"
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
              style={{
                background: '#171a27',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-medium)',
                borderRadius: '7px',
                padding: '6px 10px',
                fontSize: '0.82rem',
                fontWeight: 700,
              }}
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </header>
  );
}
