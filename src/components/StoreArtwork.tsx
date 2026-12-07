export type StoreArtKind =
  | 'cat-ranks'
  | 'cat-keys'
  | 'cat-tokens'
  | 'cat-giftcards'
  | 'medal-vip'
  | 'medal-titan'
  | 'medal-xavien'
  | 'medal-god'
  | 'medal-upgrade'
  | 'key-vote'
  | 'key-party'
  | 'key-noble'
  | 'key-prime'
  | 'key-monthly'
  | 'tokens-small'
  | 'tokens-medium'
  | 'tokens-large'
  | 'tokens-mega'
  | 'giftcard-10'
  | 'giftcard-25'
  | 'bundle-starter'
  | 'booster-xp'
  | 'mode-lifesteal'
  | 'mode-pvp'
  | 'mode-upgrader';

interface StoreArtworkProps {
  kind: StoreArtKind;
  size?: number;
  className?: string;
}

const ART_SOURCES: Record<StoreArtKind, string> = {
  'cat-ranks': '/images/art-crown.jpg',
  'medal-vip': '/images/art-crown.jpg',
  'medal-titan': '/images/art-pickaxe.jpg',
  'medal-xavien': '/images/art-crystal.jpg',
  'medal-god': '/images/art-mace.jpg',
  'medal-upgrade': '/images/art-mace.jpg',

  'cat-keys': '/images/art-crate.jpg',
  'key-vote': '/images/art-crate.jpg',
  'key-party': '/images/art-crate.jpg',
  'key-noble': '/images/art-crystal.jpg',
  'key-prime': '/images/art-crystal.jpg',
  'key-monthly': '/images/art-mace.jpg',

  'cat-tokens': '/images/art-obsidian.jpg',
  'tokens-small': '/images/art-obsidian.jpg',
  'tokens-medium': '/images/art-obsidian.jpg',
  'tokens-large': '/images/art-obsidian.jpg',
  'tokens-mega': '/images/art-obsidian.jpg',

  'cat-giftcards': '/images/art-pickaxe.jpg',
  'giftcard-10': '/images/art-pickaxe.jpg',
  'giftcard-25': '/images/art-pickaxe.jpg',
  'bundle-starter': '/images/art-mace.jpg',
  'booster-xp': '/images/art-obsidian.jpg',

  'mode-lifesteal': '/images/art-crystal.jpg',
  'mode-pvp': '/images/art-mace.jpg',
  'mode-upgrader': '/images/art-crate.jpg',
};

/**
 * Realistic 3D Minecraft shader renders blended seamlessly via radial vignette masks.
 */
export function StoreArtwork({ kind, size = 148, className = '' }: StoreArtworkProps) {
  const src = ART_SOURCES[kind];

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      width={size}
      height={size}
      className={`store-art-img ${className}`.trim()}
      style={{
        width: size,
        height: size,
        maxWidth: '100%',
        maxHeight: '100%',
      }}
    />
  );
}

/**
 * Smooth SVG wave layer kept for Home showcase cards.
 */
export function CardWaveBackdrop({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 600 240"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <path
        d="M310,0 C255,68 338,142 260,240 L600,240 L600,0 Z"
        fill={fill}
        opacity="0.34"
      />
    </svg>
  );
}
