import type { StoreArtKind } from '../components/StoreArtwork';

export type CurrencyCode = 'USD' | 'INR' | 'EUR';

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  label: string;
}

export type StoreCategory = 'ranks' | 'crates' | 'tokens' | 'giftcards';

export interface CategoryMeta {
  id: StoreCategory;
  title: string;
  subtitle: string;
  badgeText?: string;
  baseColor: string;
  waveColor: string;
  art: StoreArtKind;
}

export interface CrateDrop {
  name: string;
  chance: number;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Mythic';
  description: string;
}

export interface StoreItem {
  id: string;
  name: string;
  category: StoreCategory;
  tagline: string;
  priceUsd: number;
  monthlyLabel?: boolean;
  badge?: string;
  popular?: boolean;
  accentColor: string;
  cardBg: string;
  cardWave: string;
  artKind: StoreArtKind;
  perks: string[];
  chatTag?: string;
  chatTagColor?: string;
  nameColor?: string;
  homesLimit?: number;
  ahSlots?: number;
  dropTable?: CrateDrop[];
  tebexPackageId?: number;
}

export interface CouponCode {
  code: string;
  discountPercent: number;
  label: string;
  highlight?: boolean;
}

export interface VoteSite {
  id: string;
  name: string;
  url: string;
  cooldownHours: number;
  rewardSummary: string;
}

export interface RuleGroup {
  id: string;
  title: string;
  severity: 'Ban' | 'Mute / Warn' | 'Strict';
  rules: {
    code: string;
    title: string;
    detail: string;
  }[];
}

export interface OfficialGuidelineLink {
  label: string;
  url: string;
}

export interface OfficialGuidelineReminder {
  id: string;
  text: string;
  supportLinkLabel?: string;
}

export interface OfficialGuidelineItem {
  number: number;
  id: string;
  title: string;
  description: string;
  links?: OfficialGuidelineLink[];
}

export interface RecentPaymentRecord {
  ign: string;
  packageName: string;
  timeAgo: string;
}

export interface CorePillar {
  id: string;
  title: string;
  badge: string;
  description: string;
  accentColor: string;
  actionLabel: string;
  actionTarget: 'store' | 'rules' | 'join' | 'upgrader';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface UpgraderModFact {
  label: string;
  value: string;
  detail: string;
}

export const SERVER_INFO = {
  name: 'OrangeSMP',
  subtitle: '1.21+ LifeSteal & PvP Network',
  description:
    'Java & Bedrock LifeSteal SMP. Steal hearts in PvP, trade on /ah, and compete in weekly events & giveaways.',
  ip: 'play.orangesmp.fun',
  bedrockIp: 'play.orangesmp.fun',
  bedrockPort: '19132',
  supportedVersions: '1.21+',
  discordUrl: 'https://discord.gg/QUWdsxqKVj',
  discordInviteCode: 'QUWdsxqKVj',
  discordHandle: 'discord.gg/QUWdsxqKVj',
  fallbackDiscordMembers: 1790,
  fallbackDiscordOnline: 127,
  supportEmail: 'support@orangesmp.fun',
  tebexStoreDomain: 'store.orangesmp.fun',
  tebexPublicToken: import.meta.env.VITE_TEBEX_PUBLIC_TOKEN ?? '',
};

export const CURRENCIES: Record<CurrencyCode, CurrencyOption> = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'USD' },
  INR: { code: 'INR', symbol: '₹', rate: 85, label: 'INR' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, label: 'EUR' },
};

export function formatPrice(usdAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = usdAmount * cfg.rate;
  if (currency === 'INR') {
    return `${cfg.symbol}${Math.round(converted).toLocaleString('en-IN')}`;
  }
  return `${cfg.symbol}${converted.toFixed(2)}`;
}

export function calculateCartPricing(subtotalUsd: number, appliedCoupon: string) {
  const normalized = appliedCoupon.trim().toUpperCase();
  const activeCoupon = COUPONS.find((c) => c.code.toUpperCase() === normalized) ?? null;
  const discountUsd = activeCoupon ? (subtotalUsd * activeCoupon.discountPercent) / 100 : 0;
  const totalUsd = Math.max(0, subtotalUsd - discountUsd);
  return {
    activeCoupon,
    discountUsd,
    totalUsd,
  };
}

export const STORE_CATEGORIES: CategoryMeta[] = [
  {
    id: 'ranks',
    title: 'RANKS',
    subtitle: 'Buy our permanent ranks here! You keep rank perks across Season resets.',
    baseColor: '#B84B00',
    waveColor: '#FF8424',
    art: 'cat-ranks',
  },
  {
    id: 'crates',
    title: 'CRATE KEYS',
    subtitle: 'Unlock LifeSteal Hearts, Revive Beacons, Netherite gear & Maces at /warp crates.',
    badgeText: 'NEW KEYS',
    baseColor: '#8F1E18',
    waveColor: '#D6382C',
    art: 'cat-keys',
  },
  {
    id: 'tokens',
    title: 'SHARDS & TOKENS',
    subtitle: 'Spend Tokens in /tokenshop on tags, cosmetics, extra claims & seasonal items.',
    baseColor: '#522178',
    waveColor: '#8B42C7',
    art: 'cat-tokens',
  },
  {
    id: 'giftcards',
    title: 'GIFTCARDS & BUNDLES',
    subtitle: 'Send store credit to friends or grab starter packs & server-wide boosters.',
    baseColor: '#855612',
    waveColor: '#C4841D',
    art: 'cat-giftcards',
  },
];

export const INITIAL_RECENT_PAYMENTS: RecentPaymentRecord[] = [];

export const SEASONAL_SALE = {
  badge: 'CHRISTMAS SALE',
  headline: 'Christmas Sale — Up to 25% Off!',
  description: 'Holiday savings on all Ranks, Crate Keys, Tokens & Bundles until December 30.',
  endsLabel: 'Till 30 December',
  endsAtIso: '2026-12-30T23:59:59+05:30',
  featuredCode: 'XMAS25',
} as const;

export const COUPONS: CouponCode[] = [
  { code: 'XMAS25', discountPercent: 25, label: '25% Off · Christmas', highlight: true },
  { code: 'VIP15', discountPercent: 15, label: '15% Off' },
  { code: 'ORANGE10', discountPercent: 10, label: '10% Off' },
];

export const STORE_ITEMS: StoreItem[] = [
  // RANKS
  {
    id: 'rank-vip',
    name: 'VIP',
    category: 'ranks',
    tagline: 'Starter LifeSteal perks, chat tag & extra /sethome waypoints.',
    priceUsd: 4.99,
    monthlyLabel: true,
    accentColor: '#FFB830',
    cardBg: '#995809',
    cardWave: '#D98614',
    artKind: 'medal-vip',
    chatTag: '[VIP]',
    chatTagColor: '#FFB830',
    nameColor: '#FFF3D6',
    homesLimit: 4,
    ahSlots: 4,
    perks: [
      '[VIP] chat, tab & Discord synced role',
      '4 /sethome waypoints',
      'Portable /craft & /hat commands',
      '4 /ah auction house slots',
      '1x Party Key included on purchase',
    ],
  },
  {
    id: 'rank-titan',
    name: 'Titan',
    category: 'ranks',
    tagline: 'Permanent mid-tier rank with /ec, /anvil & /nick.',
    priceUsd: 9.99,
    accentColor: '#FF8C1A',
    cardBg: '#B84B00',
    cardWave: '#FF8424',
    artKind: 'medal-titan',
    chatTag: '[Titan]',
    chatTagColor: '#FF8C1A',
    nameColor: '#FFE2BA',
    homesLimit: 7,
    ahSlots: 6,
    perks: [
      '[Titan] chat, tab & Discord synced role',
      '7 /sethome waypoints',
      'Portable /ec & /anvil access',
      'Color /nick & /feed (5m cooldown)',
      '6 /ah slots + 2x Party Keys',
    ],
  },
  {
    id: 'rank-xavien',
    name: 'Xavien',
    category: 'ranks',
    tagline: 'Priority queue, /repair & custom kill lightning effects.',
    priceUsd: 19.99,
    badge: 'POPULAR',
    popular: true,
    accentColor: '#FF5330',
    cardBg: '#942818',
    cardWave: '#DB4832',
    artKind: 'medal-xavien',
    chatTag: '[Xavien]',
    chatTagColor: '#FF5330',
    nameColor: '#FFD6CC',
    homesLimit: 12,
    ahSlots: 10,
    perks: [
      '[Xavien] chat, tab & Discord synced role',
      '12 /sethome waypoints + /back',
      'Priority server queue bypass',
      '/repair (15m CD) & /ptime cosmetics',
      '10 /ah slots + Kill lightning effect',
    ],
  },
  {
    id: 'rank-god',
    name: 'God',
    category: 'ranks',
    tagline: 'Permanent flagship network rank with hex gradients & /repair all.',
    priceUsd: 34.99,
    badge: 'TOP TIER',
    accentColor: '#FF6B00',
    cardBg: '#B84B00',
    cardWave: '#FF8424',
    artKind: 'medal-god',
    chatTag: '[God]',
    chatTagColor: '#FFE159',
    nameColor: '#FFF8D6',
    homesLimit: 20,
    ahSlots: 15,
    perks: [
      '[God] tag, hex /nick & Discord VIP channel',
      '20 /sethome waypoints + 3 player warps',
      '/repair all (30m CD) & /stonecutter',
      '15 /ah listings (0% tax)',
      'Monthly 1x Monthly Key + Spawn /fly',
    ],
  },
  {
    id: 'rank-upgrade-god',
    name: 'Upgrade Xavien -> God',
    category: 'ranks',
    tagline: 'Already own Xavien? Upgrade permanently and save $15.',
    priceUsd: 19.99,
    badge: 'SAVE $15',
    accentColor: '#FFE159',
    cardBg: '#8F480B',
    cardWave: '#D97B1E',
    artKind: 'medal-upgrade',
    perks: [
      'Upgrades existing Xavien rank to God',
      'Retains all homes, warps & Discord sync',
      'Unlocks /repair all, hex /nick & 0% /ah tax',
    ],
  },

  // CRATE KEYS
  {
    id: 'key-vote',
    name: 'Vote Key (x5)',
    category: 'crates',
    tagline: 'Entry crate for starter PvP kits, gapples, totems & tokens.',
    priceUsd: 1.99,
    accentColor: '#38D117',
    cardBg: '#1D5C10',
    cardWave: '#30961B',
    artKind: 'key-vote',
    perks: ['Redeem at /warp crates', '5x tradable physical keys', 'Full drop odds below'],
    dropTable: [
      { name: '350 Tokens', chance: 30, rarity: 'Common', description: 'Spend in /tokenshop.' },
      { name: '6x Golden Apples + Totem', chance: 25, rarity: 'Common', description: 'Starter PvP sustain.' },
      { name: 'Iron -> Diamond PvP Kit', chance: 20, rarity: 'Uncommon', description: 'Prot III enchanted gear.' },
      { name: '+1 Extra Heart', chance: 15, rarity: 'Rare', description: 'Consumable LifeSteal Heart.' },
      { name: 'VIP Rank Voucher', chance: 7, rarity: 'Epic', description: 'Redeem or trade on /ah.' },
      { name: '1x Party Key', chance: 3, rarity: 'Mythic', description: 'Bonus mid-tier crate key.' },
    ],
  },
  {
    id: 'key-party',
    name: 'Party Key (x3)',
    category: 'crates',
    tagline: 'Starter LifeSteal loot, Enchanted Gapples & extra hearts.',
    priceUsd: 4.99,
    accentColor: '#FF981A',
    cardBg: '#8F1E18',
    cardWave: '#C9382C',
    artKind: 'key-party',
    perks: ['Redeem at /warp crates', '3x tradable physical keys', 'Full drop odds below'],
    dropTable: [
      { name: '750 Tokens', chance: 30, rarity: 'Common', description: 'Token pouch.' },
      { name: '4x Netherite Ingots', chance: 24, rarity: 'Uncommon', description: 'Fast gear upgrade.' },
      { name: 'Enchanted Golden Apple (x2)', chance: 20, rarity: 'Rare', description: 'Crystal & raid sustain.' },
      { name: '+2 Heart Pack', chance: 15, rarity: 'Rare', description: 'Two LifeSteal Hearts.' },
      { name: 'Wind Burst / Breach Book', chance: 8, rarity: 'Epic', description: '1.21 Mace PvP enchant.' },
      { name: 'Titan Rank Voucher', chance: 3, rarity: 'Mythic', description: 'Tradable Titan voucher.' },
    ],
  },
  {
    id: 'key-noble',
    name: 'Noble Key (x3)',
    category: 'crates',
    tagline: 'Netherite sets, Revive Beacons, Hearts & Noble PvP loot.',
    priceUsd: 7.99,
    accentColor: '#B57DFF',
    cardBg: '#461C69',
    cardWave: '#7636AD',
    artKind: 'key-noble',
    perks: ['Guaranteed Rare+ drop', '3x tradable physical keys', 'Full drop odds below'],
    dropTable: [
      { name: '1,500 Tokens', chance: 30, rarity: 'Common', description: 'Large token pouch.' },
      { name: '+2 Heart Items', chance: 24, rarity: 'Rare', description: 'Boost max HP immediately.' },
      { name: 'Revive Beacon', chance: 20, rarity: 'Rare', description: 'Bring back an eliminated teammate.' },
      { name: 'Maxed Netherite Armor Piece', chance: 15, rarity: 'Epic', description: 'Prot IV Unbreaking III.' },
      { name: 'Xavien Rank Voucher', chance: 8, rarity: 'Epic', description: 'Tradable Xavien voucher.' },
      { name: 'Heavy Core (Mace)', chance: 3, rarity: 'Mythic', description: 'Craft the 1.21 Mace.' },
    ],
  },
  {
    id: 'key-prime',
    name: 'Prime Key (x2)',
    category: 'crates',
    tagline: 'High odds on Extra Hearts, Revive Beacons & Heavy Cores.',
    priceUsd: 9.99,
    popular: true,
    badge: 'BEST SELLER',
    accentColor: '#FF5330',
    cardBg: '#8A1717',
    cardWave: '#C92B2B',
    artKind: 'key-prime',
    perks: ['Guaranteed Rare+ drop', 'Hearts, Beacons & Heavy Cores', 'Full drop odds below'],
    dropTable: [
      { name: '+3 Heart Pack', chance: 32, rarity: 'Rare', description: 'Boost max HP immediately.' },
      { name: 'Revive Beacon', chance: 24, rarity: 'Rare', description: 'Unban an eliminated player.' },
      { name: 'Maxed Netherite Sword', chance: 20, rarity: 'Epic', description: 'Sharpness V, Fire Aspect II.' },
      { name: 'Xavien Rank Voucher', chance: 14, rarity: 'Epic', description: 'Tradable Xavien voucher.' },
      { name: 'Heavy Core (Mace)', chance: 7, rarity: 'Mythic', description: 'Craft the 1.21 Mace.' },
      { name: 'God Rank Voucher', chance: 3, rarity: 'Mythic', description: 'Top rank voucher.' },
    ],
  },
  {
    id: 'key-monthly',
    name: 'Monthly Key (x1)',
    category: 'crates',
    tagline: 'Guaranteed Epic+ seasonal reward: Mace, God rank or 4x Hearts.',
    priceUsd: 12.99,
    badge: 'LIMITED',
    accentColor: '#FFE159',
    cardBg: '#7A5409',
    cardWave: '#C28A14',
    artKind: 'key-monthly',
    perks: ['100% Epic or Mythic pool', 'Server-wide broadcast on pull', 'Seasonal rotating table'],
    dropTable: [
      { name: '5,000 Tokens', chance: 30, rarity: 'Epic', description: 'Large /tokenshop balance.' },
      { name: '4x LifeSteal Hearts', chance: 26, rarity: 'Epic', description: 'Instant +4 heart boost.' },
      { name: '2x Revive Beacons', chance: 20, rarity: 'Epic', description: 'Revive two teammates.' },
      { name: 'Heavy Core + Elytra', chance: 14, rarity: 'Mythic', description: 'Aerial Mace PvP kit.' },
      { name: 'God Rank Voucher', chance: 10, rarity: 'Mythic', description: 'Top network rank voucher.' },
    ],
  },

  // SHARDS & TOKENS
  {
    id: 'tokens-500',
    name: '500 Tokens',
    category: 'tokens',
    tagline: 'Starter shard pack for tags & /tokenshop items.',
    priceUsd: 2.49,
    accentColor: '#B57DFF',
    cardBg: '#461C69',
    cardWave: '#7636AD',
    artKind: 'tokens-small',
    perks: ['Instant token balance credit', 'Usable in /tokenshop'],
  },
  {
    id: 'tokens-1500',
    name: '1,500 Tokens',
    category: 'tokens',
    tagline: 'Includes +250 bonus tokens.',
    priceUsd: 5.99,
    badge: '+20% BONUS',
    accentColor: '#B57DFF',
    cardBg: '#461C69',
    cardWave: '#7636AD',
    artKind: 'tokens-medium',
    perks: ['1,250 Base + 250 Bonus Tokens', 'Instant delivery'],
  },
  {
    id: 'tokens-3500',
    name: '3,500 Tokens',
    category: 'tokens',
    tagline: 'Best seller token vault for clan gear & tags.',
    priceUsd: 11.99,
    popular: true,
    badge: '+40% BONUS',
    accentColor: '#FF8C1A',
    cardBg: '#522178',
    cardWave: '#8B42C7',
    artKind: 'tokens-large',
    perks: ['2,500 Base + 1,000 Bonus Tokens', 'Instant delivery'],
  },
  {
    id: 'tokens-8000',
    name: '8,000 Tokens',
    category: 'tokens',
    tagline: 'Mega vault pack + 1x free Party Key.',
    priceUsd: 24.99,
    badge: '+60% BONUS',
    accentColor: '#FFE159',
    cardBg: '#632985',
    cardWave: '#9E4ED1',
    artKind: 'tokens-mega',
    perks: ['5,000 Base + 3,000 Bonus Tokens', 'Includes 1x Party Key'],
  },

  // GIFTCARDS & BUNDLES
  {
    id: 'giftcard-10',
    name: '$10 Store Giftcard',
    category: 'giftcards',
    tagline: 'Redeemable gift code usable on any rank, key or bundle.',
    priceUsd: 10.0,
    accentColor: '#FFB830',
    cardBg: '#855612',
    cardWave: '#C4841D',
    artKind: 'giftcard-10',
    perks: ['Generates a shareable gift card code', 'Never expires on OrangeSMP'],
  },
  {
    id: 'giftcard-25',
    name: '$25 Store Giftcard',
    category: 'giftcards',
    tagline: 'Great for giveaways, clan prizes, or gifting friends.',
    priceUsd: 25.0,
    badge: 'GIVEAWAY PICK',
    accentColor: '#FFE159',
    cardBg: '#855612',
    cardWave: '#C4841D',
    artKind: 'giftcard-25',
    perks: ['Generates a $25 Tebex-style store code', 'Combine with seasonal promos'],
  },
  {
    id: 'bundle-starter',
    name: 'LifeSteal Starter Bundle',
    category: 'giftcards',
    tagline: 'VIP Rank + 2x Vote Keys + 500 Tokens.',
    priceUsd: 6.99,
    popular: true,
    badge: 'SAVE 30%',
    accentColor: '#FF6B00',
    cardBg: '#994000',
    cardWave: '#E06814',
    artKind: 'bundle-starter',
    perks: ['VIP Rank', '2x Vote Crate Keys', '500 Server Tokens'],
  },
  {
    id: 'booster-xp',
    name: 'Global 2x XP & Drops (1 Hr)',
    category: 'giftcards',
    tagline: 'Server-wide 2.0x XP & mob drops for all online players.',
    priceUsd: 4.99,
    badge: 'SERVER-WIDE',
    accentColor: '#38D117',
    cardBg: '#1D5C10',
    cardWave: '#30961B',
    artKind: 'booster-xp',
    perks: ['2.0x global XP & drops (60 min)', 'Broadcasts your IGN in global chat'],
  },
];

export const VOTING_STATUS = {
  enabled: false,
  navTag: 'Offline',
  badge: 'VOTING NOT WORKING',
  noticeTitle: 'Voting is Currently Not Working',
  noticeDetail:
    'External voting links and in-game Vote Key rewards are not active right now. Do not use these links expecting rewards yet — check Discord announcements for when daily voting opens.',
} as const;

export const VOTE_SITES: VoteSite[] = [
  { id: 'vote-1', name: 'Minecraft-MP', url: 'https://minecraft-mp.com/', cooldownHours: 24, rewardSummary: '1x Vote Key + 150 Tokens' },
  { id: 'vote-2', name: 'PlanetMinecraft', url: 'https://www.planetminecraft.com/', cooldownHours: 24, rewardSummary: '1x Vote Key + 150 Tokens' },
  { id: 'vote-3', name: 'MinecraftServers.org', url: 'https://minecraftservers.org/', cooldownHours: 24, rewardSummary: '1x Vote Key + 150 Tokens' },
  { id: 'vote-4', name: 'TopG', url: 'https://topg.org/', cooldownHours: 12, rewardSummary: '1x Vote Key + 150 Tokens' },
];

export const SERVER_RULES: RuleGroup[] = [
  {
    id: 'clients',
    title: 'Clients & Exploits',
    severity: 'Ban',
    rules: [
      {
        code: '1.1',
        title: 'No Hacked Clients or Combat Macros',
        detail:
          'KillAura, Reach, Velocity, Triggerbot, AutoTotem, Crystal-Aura, Freecam, and X-Ray packs result in an immediate ban. Sodium/Iris, ReplayMod, and HUD mods without player radar are fine.',
      },
      {
        code: '1.2',
        title: 'No Dupes or Glitch Abuse',
        detail:
          'Duplicating hearts, totems, or items and exploiting chunk bugs will wipe your base and ban involved accounts. Report bugs in Discord.',
      },
    ],
  },
  {
    id: 'lifesteal-pvp',
    title: 'LifeSteal & PvP Rules',
    severity: 'Strict',
    rules: [
      {
        code: '2.1',
        title: 'No Combat Logging or Alt Heart Farming',
        detail:
          'Disconnecting during combat triggers an instant combat-log death drop. Killing alt accounts or friends repeatedly to farm hearts is strictly bannable.',
      },
      {
        code: '2.2',
        title: 'Raiding & PvP Are Allowed',
        detail:
          'This is LifeSteal SMP: trapping, raiding, crystal/anchor PvP, and base hunting are legal. Store your valuables in Enderchests or hidden vaults.',
      },
    ],
  },
  {
    id: 'trading',
    title: 'Economy & RMT',
    severity: 'Ban',
    rules: [
      {
        code: '3.1',
        title: 'No IRL / Real-Money Trading',
        detail:
          'Buying or selling hearts, kits, bases, or accounts for real money outside the official store is prohibited.',
      },
      {
        code: '3.2',
        title: 'No Store Chargebacks',
        detail:
          'Disputing or charging back any store purchase automatically blacklists the account from the network.',
      },
    ],
  },
  {
    id: 'chat',
    title: 'Chat & Discord',
    severity: 'Mute / Warn',
    rules: [
      {
        code: '4.1',
        title: 'No Slurs, Doxxing, or Server Advertising',
        detail:
          'Trash-talk is normal in PvP, but slurs, threats, doxxing, and advertising other Minecraft servers/IPs result in mutes or permanent bans.',
      },
      {
        code: '4.2',
        title: 'English / Hinglish in Global Chat',
        detail:
          'Keep global chat readable; avoid spam flooding and keep giveaway/trade promos in designated channels.',
      },
    ],
  },
];

export const OFFICIAL_GUIDELINE_INTRO = {
  title: 'Official OrangeSMP 🍊 Guideline Page',
  subtitle:
    "Here, you'll find our network-wide guidelines and Discord server rules. Failure to follow these rules may result in disciplinary action, including the loss of access to our community.",
} as const;

export const OFFICIAL_GUIDELINE_REMINDERS: OfficialGuidelineReminder[] = [
  {
    id: 'staff-discretion',
    text: 'Our Staff Team may take action on offenses not explicitly listed here.',
  },
  {
    id: 'account-security',
    text: 'You are solely responsible for the security and integrity of your own account.',
  },
  {
    id: 'report-support',
    text: 'If you need to report a rule violation, please visit our',
    supportLinkLabel: 'Support channel',
  },
];

export const OFFICIAL_GUIDELINES: OfficialGuidelineItem[] = [
  {
    number: 1,
    id: 'be-respectful',
    title: 'Be Respectful',
    description:
      'Treat everyone with kindness and respect. Harassment, hate speech, bullying, discrimination, and personal attacks are strictly prohibited.',
  },
  {
    number: 2,
    id: 'keep-content-sfw',
    title: 'Keep Content Safe for Work',
    description:
      'All content must be appropriate for all audiences. This includes avoiding explicit language, images, and discussions.',
  },
  {
    number: 3,
    id: 'stay-on-topic',
    title: 'Stay On Topic',
    description:
      'Keep conversations relevant to each channel’s purpose. Off-topic discussions can disrupt the community experience.',
  },
  {
    number: 4,
    id: 'no-spamming',
    title: 'No Spamming',
    description:
      'Avoid excessive messaging, emoji spam, repeated posts, advertising, or unsolicited promotions.',
  },
  {
    number: 5,
    id: 'no-trolling',
    title: 'No Trolling',
    description:
      'Provoking or deliberately inciting arguments is not allowed. Respect all opinions and engage in constructive dialogue.',
  },
  {
    number: 6,
    id: 'respect-privacy',
    title: 'Respect Privacy',
    description:
      "Do not share personal information (yours or others') without consent. This includes addresses, phone numbers, and social media accounts.",
  },
  {
    number: 7,
    id: 'no-unauthorized-links',
    title: 'No Unauthorized Links',
    description:
      'Only share relevant and safe links. Malicious, suspicious, or inappropriate links are not permitted.',
  },
  {
    number: 8,
    id: 'no-piracy-illegal',
    title: 'No Piracy or Illegal Activities',
    description:
      'Discussions or distribution of pirated content, hacking, or any illegal activities are strictly forbidden.',
  },
  {
    number: 9,
    id: 'use-proper-language',
    title: 'Use Proper Language',
    description:
      'Communicate clearly and respectfully. Excessive swearing or use of offensive language is not allowed.',
  },
  {
    number: 10,
    id: 'no-impersonation',
    title: 'No Impersonation',
    description:
      'Do not impersonate other community members, staff, or public figures.',
  },
  {
    number: 11,
    id: 'discord-tos',
    title: 'Follow Discord’s Terms of Service',
    description: 'All members must adhere to Discord’s Terms of Service and Community Guidelines.',
    links: [
      { label: 'Discord’s Terms of Service', url: 'https://discord.com/terms' },
      { label: 'Community Guidelines', url: 'https://discord.com/guidelines' },
    ],
  },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    id: 'lifesteal-hearts',
    title: 'LifeSteal Hearts & Revive Beacons',
    badge: 'CORE SMP',
    description:
      'Every PvP kill steals a permanent heart from your opponent. Lose all hearts and you are eliminated until an ally crafts or redeems a Revive Beacon.',
    accentColor: '#FF5330',
    actionLabel: 'Read SMP Rules',
    actionTarget: 'rules',
  },
  {
    id: 'crossplay-network',
    title: '1.21+ Java & Bedrock Crossplay',
    badge: 'JAVA + BEDROCK',
    description:
      'Play seamlessly on Java Edition 1.21+ and Bedrock (:19132) across PC, mobile, and console—compete together in crystal, anchor, and Mace PvP.',
    accentColor: '#FF8524',
    actionLabel: 'Connection Guide',
    actionTarget: 'join',
  },
  {
    id: 'custom-upgrader-mod',
    title: 'Custom /upgrader Fabric Mod',
    badge: 'CUSTOM MOD',
    description:
      'Risk gear inside the 9x6 /upgrader roulette GUI with x1–x8 multipliers or 30%/50%/70% presets, track win streaks, and climb the /upgrader top Hall of Fame.',
    accentColor: '#B57DFF',
    actionLabel: 'Try Simulator',
    actionTarget: 'upgrader',
  },
  {
    id: 'events-economy',
    title: 'Weekly Events, Giveaways & /ah',
    badge: 'COMMUNITY',
    description:
      'Trade items on the /ah auction house, spend tokens in /tokenshop, and join staff-hosted KOTHs, key-alls, and Discord Nitro/rank giveaways.',
    accentColor: '#38D117',
    actionLabel: 'Browse Store',
    actionTarget: 'store',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'faq-join',
    question: 'How do I join on Java 1.21+ or Bedrock (:19132)?',
    answer:
      'On Minecraft Java Edition (1.21+), add server address play.orangesmp.fun. On Bedrock (Windows, iOS, Android, or Console), enter address play.orangesmp.fun and port 19132. Bedrock players sign in to the store using a dot prefix before their gamertag (for example, .YourGamertag).',
  },
  {
    id: 'faq-lifesteal',
    question: 'How do LifeSteal hearts and Revive Beacons work?',
    answer:
      'Defeating another player steals 1 heart and adds it to your max HP. Dropping to 0 hearts eliminates you until an ally brings you back with a Revive Beacon (craftable in-game or obtainable from Noble, Prime & Monthly crates). Alt heart farming and combat logging are strictly prohibited.',
  },
  {
    id: 'faq-upgrader',
    question: 'What is /upgrader and is my gear safe if I disconnect?',
    answer:
      'Run /upgrader in-game to wager listed gear or Enchanted Golden Apples against higher-tier rewards with odds clamped between 1.0% and 95.0%. Any roll won at <= 25.0% triggers a server-wide jackpot broadcast, firework launch, and Discord webhook alert. If you disconnect mid-roll, OfflineRewardQueue saves and auto-claims your winnings next time you run /upgrader. Check the top 9 players anytime via /upgrader top.',
  },
  {
    id: 'faq-store-payments',
    question: 'How are store purchases delivered and which payments are supported?',
    answer:
      'Enter your exact Minecraft IGN (with the dot prefix for Bedrock) before checkout. Currently available methods: FamPay UPI QR (INR), Tebex Checkout, and Card; PayPal, Crypto, and Nepali (eSewa / Khalti) payments are currently not available. Automated Tebex orders queue in-game within minutes; manual FamPay UPI receipts are verified swiftly via a Discord ticket at discord.gg/QUWdsxqKVj.',
  },
  {
    id: 'faq-seasons',
    question: 'Do ranks carry over across OrangeSMP season resets?',
    answer:
      'Yes. Permanent ranks (Titan, Xavien, God) and unlocked rank upgrades persist across OrangeSMP season resets. Monthly VIP stays active for its billing cycle, while consumable crate keys, tokens, and boosters apply to the active season.',
  },
];

export const UPGRADER_MOD_FACTS: UpgraderModFact[] = [
  {
    label: 'Commands',
    value: '/upgrader & /upgrader top',
    detail: 'Opens the 9x6 Item Upgrader station or the Top 9 Hall of Fame sorted by Highest Win.',
  },
  {
    label: 'Probability Clamp',
    value: '1.0% – 95.0%',
    detail: 'Ratio odds scale by x1/x2/x4/x8 multipliers (and stack durability) or fixed 30%/50%/70% presets.',
  },
  {
    label: 'Jackpot Threshold',
    value: '<= 25.0% Win',
    detail: 'Launches a firework rocket at the winner, broadcasts [UPGRADER] in chat, and posts a Discord webhook.',
  },
  {
    label: 'Disconnect Protection',
    value: 'OfflineRewardQueue',
    detail: 'Pending rewards persist to disk if you disconnect mid-roll and auto-claim on your next /upgrader.',
  },
];
