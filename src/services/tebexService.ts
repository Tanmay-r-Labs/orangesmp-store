import { SERVER_INFO } from '../config/serverConfig';
import type { CartEntry } from '../components/CartDrawer';

const TEBEX_HEADLESS_BASE = 'https://headless.tebex.io/api';

export interface TebexCheckoutResult {
  mode: 'live-tebex' | 'preview';
  checkoutUrl?: string;
  basketIdent?: string;
  orderId: string;
}

/**
 * Checks whether a Tebex Headless Public Token is configured via VITE_TEBEX_PUBLIC_TOKEN.
 * When present, orders create a real Tebex basket, add packages, apply coupons, and
 * redirect straight to Tebex's hosted checkout URL. Without a token, it resolves cleanly
 * in storefront preview mode so UI flows can be verified safely.
 */
export function isTebexLiveConfigured(): boolean {
  return Boolean(SERVER_INFO.tebexPublicToken && SERVER_INFO.tebexPublicToken.trim().length > 0);
}

function generateOrderId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `ORG-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
  }
  const suffix = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
    .slice(-6)
    .toUpperCase();
  return `ORG-${suffix}`;
}

export async function createTebexOrPreviewCheckout(params: {
  username: string;
  discordTag?: string;
  entries: CartEntry[];
  couponCode?: string;
}): Promise<TebexCheckoutResult> {
  const token = SERVER_INFO.tebexPublicToken.trim();
  const orderId = generateOrderId();

  if (!token) {
    return {
      mode: 'preview',
      orderId,
    };
  }

  const origin = window.location.origin;
  const createRes = await fetch(`${TEBEX_HEADLESS_BASE}/accounts/${encodeURIComponent(token)}/baskets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: params.username,
      complete_url: `${origin}/store?order=confirmed`,
      cancel_url: `${origin}/store?order=cancelled`,
      complete_auto_redirect: true,
      custom: params.discordTag ? { discord: params.discordTag } : undefined,
    }),
  });

  if (!createRes.ok) {
    throw new Error(`Tebex basket error (${createRes.status})`);
  }

  const basketJson = await createRes.json();
  const ident: string = basketJson.data?.ident;
  if (!ident) {
    throw new Error('Tebex basket identifier missing');
  }

  let addedPackages = 0;
  for (const entry of params.entries) {
    if (!entry.item.tebexPackageId) continue;
    const pkgRes = await fetch(
      `${TEBEX_HEADLESS_BASE}/baskets/${encodeURIComponent(ident)}/packages`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          package_id: entry.item.tebexPackageId,
          quantity: entry.quantity,
        }),
      },
    );
    if (!pkgRes.ok) {
      throw new Error(`Unable to add ${entry.item.name} to Tebex basket (${pkgRes.status})`);
    }
    addedPackages += 1;
  }

  if (addedPackages === 0) {
    return {
      mode: 'preview',
      orderId,
    };
  }

  if (params.couponCode?.trim()) {
    const couponRes = await fetch(
      `${TEBEX_HEADLESS_BASE}/accounts/${encodeURIComponent(token)}/baskets/${encodeURIComponent(ident)}/coupons`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coupon_code: params.couponCode.trim() }),
      },
    );
    if (!couponRes.ok) {
      throw new Error(`Tebex coupon error (${couponRes.status})`);
    }
  }

  return {
    mode: 'live-tebex',
    basketIdent: ident,
    checkoutUrl: basketJson.data?.links?.checkout,
    orderId,
  };
}
