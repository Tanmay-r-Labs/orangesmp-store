import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  INITIAL_RECENT_PAYMENTS,
  SERVER_INFO,
  STORE_ITEMS,
  type CurrencyCode,
  type RecentPaymentRecord,
  type StoreCategory,
  type StoreItem,
} from './config/serverConfig';
import { useServerStatus } from './hooks/useServerStatus';
import { useDiscordStatus } from './hooks/useDiscordStatus';
import { Navbar, type ActiveTab } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { StoreView } from './components/StoreView';
import { CheckoutView } from './components/CheckoutView';
import { VoteView } from './components/VoteView';
import { RulesView } from './components/RulesView';
import { JoinModal } from './components/JoinModal';
import { SignInModal } from './components/SignInModal';
import { StoreInfoModal } from './components/StoreInfoModal';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { Footer } from './components/Footer';

interface RouteState {
  tab: ActiveTab;
  category: StoreCategory | null;
}

function readRoute(): RouteState {
  const pathParts = window.location.pathname
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase()
    .split('/')
    .filter(Boolean);

  if (pathParts[0] === 'store') {
    const sub = pathParts[1];
    const validCat =
      sub === 'ranks' || sub === 'crates' || sub === 'tokens' || sub === 'giftcards'
        ? sub
        : null;
    return { tab: 'store', category: validCat };
  }
  if (pathParts[0] === 'vote') return { tab: 'vote', category: null };
  if (pathParts[0] === 'rules') return { tab: 'rules', category: null };

  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'store') return { tab: 'store', category: null };
  if (hash === 'vote') return { tab: 'vote', category: null };
  if (hash === 'rules') return { tab: 'rules', category: null };

  return { tab: 'home', category: null };
}

export function App() {
  const { status, refresh } = useServerStatus();
  const discord = useDiscordStatus();

  const [route, setRoute] = useState<RouteState>(readRoute);
  const [checkoutMode, setCheckoutMode] = useState(false);

  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem('orangesmp_currency') as CurrencyCode | null;
      return saved === 'USD' || saved === 'INR' || saved === 'EUR' ? saved : 'USD';
    } catch {
      return 'USD';
    }
  });

  const [playerIgn, setPlayerIgn] = useState<string>(() => {
    try {
      return localStorage.getItem('orangesmp_ign') ?? '';
    } catch {
      return '';
    }
  });

  const [discordTag, setDiscordTag] = useState<string>(() => {
    try {
      return localStorage.getItem('orangesmp_discord') ?? '';
    } catch {
      return '';
    }
  });

  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const raw = localStorage.getItem('orangesmp_cart');
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.reduce<CartEntry[]>((acc, entry) => {
        const candidate = entry as Partial<CartEntry> | null;
        const liveItem = STORE_ITEMS.find((s) => s.id === candidate?.item?.id);
        const rawQty = typeof candidate?.quantity === 'number' ? candidate.quantity : 1;
        const quantity = Number.isFinite(rawQty) ? Math.max(1, Math.floor(rawQty)) : 1;
        if (liveItem) {
          acc.push({ item: liveItem, quantity });
        }
        return acc;
      }, []);
    } catch {
      return [];
    }
  });

  const [recentPayments, setRecentPayments] = useState<RecentPaymentRecord[]>(
    INITIAL_RECENT_PAYMENTS,
  );
  const [appliedCoupon, setAppliedCoupon] = useState<string>('');
  const [cartOpen, setCartOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [inspectedItem, setInspectedItem] = useState<StoreItem | null>(null);
  const [copiedIp, setCopiedIp] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
      toastTimerRef.current = null;
    }, 2300);
  };

  useEffect(() => {
    const syncRoute = () => {
      setRoute(readRoute());
      setCheckoutMode(false);
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('orangesmp_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('orangesmp_ign', playerIgn);
    } catch {
      // ignore
    }
  }, [playerIgn]);

  useEffect(() => {
    try {
      localStorage.setItem('orangesmp_discord', discordTag);
    } catch {
      // ignore
    }
  }, [discordTag]);

  useEffect(() => {
    try {
      localStorage.setItem('orangesmp_currency', currency);
    } catch {
      // ignore
    }
  }, [currency]);

  const navigate = (tab: ActiveTab, category: StoreCategory | null = null) => {
    setRoute({ tab, category });
    setCheckoutMode(false);
    let targetPath = '/';
    if (tab === 'store') {
      targetPath = category ? `/store/${category}` : '/store';
    } else if (tab !== 'home') {
      targetPath = `/${tab}`;
    }
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
  };

  const handleCopyIp = async (value = SERVER_INFO.ip) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // fallback
    }
    setCopiedIp(true);
    showToast(`Copied ${value}`);
    window.setTimeout(() => setCopiedIp(false), 1800);
  };

  const handleAddToCart = (item: StoreItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((e) => e.item.id === item.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { item, quantity: 1 }];
    });
    showToast(`Added ${item.name} to cart`);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.item.id === itemId ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0),
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((e) => e.item.id !== itemId));
  };

  const totalItemsInCart = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activeTab={route.tab}
        onNavigate={(tab) => navigate(tab)}
        cartCount={totalItemsInCart}
        onOpenCart={() => setCartOpen(true)}
        currency={currency}
        onChangeCurrency={setCurrency}
        playerIgn={playerIgn}
        onOpenSignIn={() => setSignInOpen(true)}
        serverOnline={status.online}
      />

      <main style={{ flex: 1 }}>
        {route.tab === 'home' && (
          <HomeView
            status={status}
            discord={discord}
            copiedIp={copiedIp}
            onCopyIp={(val?: string) => void handleCopyIp(val)}
            onRefreshStatus={() => void refresh()}
            onGoToStore={(cat = null) => {
              navigate('store', cat);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoToRules={() => {
              navigate('rules');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenJoinModal={() => setJoinOpen(true)}
            currency={currency}
            playerIgn={playerIgn}
            onChangeIgn={setPlayerIgn}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={setAppliedCoupon}
          />
        )}

        {route.tab === 'store' && !checkoutMode && (
          <StoreView
            currency={currency}
            status={status}
            discord={discord}
            copiedIp={copiedIp}
            onCopyIp={() => void handleCopyIp(SERVER_INFO.ip)}
            activeCategory={route.category}
            onSelectCategory={(cat) => navigate('store', cat)}
            onAddToCart={handleAddToCart}
            onInspectItem={setInspectedItem}
            recentPayments={recentPayments}
            playerIgn={playerIgn}
            onOpenSignIn={() => setSignInOpen(true)}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={setAppliedCoupon}
            onShowToast={showToast}
          />
        )}

        {route.tab === 'store' && checkoutMode && (
          <CheckoutView
            entries={cart}
            currency={currency}
            playerIgn={playerIgn}
            discordTag={discordTag}
            onChangeDiscordTag={setDiscordTag}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={setAppliedCoupon}
            onAddUpsell={handleAddToCart}
            onCancelCheckout={() => {
              setCheckoutMode(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOrderCompleted={(ign, pkgName) => {
              setRecentPayments((prev) => [
                { ign, packageName: pkgName, timeAgo: 'just now' },
                ...prev,
              ]);
              setCart([]);
            }}
          />
        )}

        {route.tab === 'vote' && <VoteView />}

        {route.tab === 'rules' && <RulesView />}
      </main>

      <Footer onNavigate={(tab) => navigate(tab)} />

      <JoinModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        onCopyIp={(val) => void handleCopyIp(val)}
      />

      {signInOpen && (
        <SignInModal
          open={signInOpen}
          onClose={() => setSignInOpen(false)}
          playerIgn={playerIgn}
          discordTag={discordTag}
          onSaveAccount={(ign, dTag) => {
            setPlayerIgn(ign);
            setDiscordTag(dTag);
            showToast(ign ? `Signed in as ${ign}` : 'Signed out');
          }}
        />
      )}

      <StoreInfoModal
        item={inspectedItem}
        currency={currency}
        onClose={() => setInspectedItem(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        entries={cart}
        currency={currency}
        playerIgn={playerIgn}
        discordTag={discordTag}
        appliedCoupon={appliedCoupon}
        onOpenSignIn={() => setSignInOpen(true)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onContinueToCheckout={() => {
          setCartOpen(false);
          navigate('store');
          setCheckoutMode(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {toastMsg && (
        <div
          className="toast-banner"
          role="status"
          aria-live="polite"
          style={cartOpen ? { right: 'auto', left: '20px' } : undefined}
        >
          <CheckCircle2 size={17} color="var(--leaf-400)" />
          <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

export default App;
