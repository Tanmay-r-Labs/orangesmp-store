export type PixelIconKey =
  | 'rank-zest'
  | 'rank-tangerine'
  | 'rank-blood'
  | 'rank-solaris'
  | 'key-citrus'
  | 'key-blossom'
  | 'key-amber'
  | 'key-harvest'
  | 'coins-small'
  | 'coins-medium'
  | 'coins-large'
  | 'coins-mega'
  | 'booster-mcmmo'
  | 'booster-crops'
  | 'bundle-starter';

interface PixelArtProps {
  iconKey: PixelIconKey;
  size?: number;
  className?: string;
}

/**
 * Crisp 16x16 pixel-art SVGs (`shapeRendering="crispEdges"`) styled to match
 * the OrangeSMP pixel-art citrus emblem.
 */
export function PixelStoreIcon({ iconKey, size = 56, className = '' }: PixelArtProps) {
  switch (iconKey) {
    case 'rank-zest':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Citrus slice badge */}
          <rect x="4" y="2" width="8" height="2" fill="#3B1A00" />
          <rect x="2" y="4" width="2" height="8" fill="#3B1A00" />
          <rect x="12" y="4" width="2" height="8" fill="#3B1A00" />
          <rect x="4" y="12" width="8" height="2" fill="#3B1A00" />
          <rect x="4" y="4" width="8" height="8" fill="#FF981A" />
          <rect x="5" y="5" width="6" height="6" fill="#FFD147" />
          <rect x="7" y="5" width="2" height="6" fill="#FFF3C4" />
          <rect x="5" y="7" width="6" height="2" fill="#FFF3C4" />
          <rect x="10" y="2" width="3" height="2" fill="#38D117" />
          <rect x="11" y="1" width="2" height="1" fill="#63F23E" />
        </svg>
      );

    case 'rank-tangerine':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Tangerine shield crest */}
          <rect x="3" y="2" width="10" height="2" fill="#3B1A00" />
          <rect x="2" y="4" width="2" height="6" fill="#3B1A00" />
          <rect x="12" y="4" width="2" height="6" fill="#3B1A00" />
          <rect x="4" y="10" width="2" height="2" fill="#3B1A00" />
          <rect x="10" y="10" width="2" height="2" fill="#3B1A00" />
          <rect x="6" y="12" width="4" height="2" fill="#3B1A00" />
          <rect x="4" y="4" width="8" height="6" fill="#FF6B00" />
          <rect x="6" y="10" width="4" height="2" fill="#E04E00" />
          <rect x="5" y="5" width="3" height="3" fill="#FFB340" />
          <rect x="5" y="5" width="1" height="1" fill="#FFF5DF" />
          <rect x="7" y="1" width="2" height="2" fill="#38D117" />
          <rect x="9" y="1" width="2" height="1" fill="#63F23E" />
        </svg>
      );

    case 'rank-blood':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Crimson-citrus winged crown */}
          <rect x="2" y="4" width="2" height="7" fill="#2E0B05" />
          <rect x="12" y="4" width="2" height="7" fill="#2E0B05" />
          <rect x="4" y="11" width="8" height="2" fill="#2E0B05" />
          <rect x="3" y="3" width="2" height="2" fill="#FF3B1F" />
          <rect x="7" y="2" width="2" height="3" fill="#FF6B00" />
          <rect x="11" y="3" width="2" height="2" fill="#FF3B1F" />
          <rect x="4" y="5" width="8" height="6" fill="#FF4924" />
          <rect x="5" y="6" width="6" height="4" fill="#FF7A00" />
          <rect x="7" y="7" width="2" height="2" fill="#FFF3C4" />
          <rect x="7" y="3" width="2" height="1" fill="#FFD447" />
        </svg>
      );

    case 'rank-solaris':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Radiant golden sun crown */}
          <rect x="7" y="1" width="2" height="2" fill="#FFD447" />
          <rect x="2" y="3" width="2" height="2" fill="#FFD447" />
          <rect x="12" y="3" width="2" height="2" fill="#FFD447" />
          <rect x="2" y="5" width="12" height="7" fill="#3B1A00" />
          <rect x="3" y="5" width="2" height="5" fill="#FF981A" />
          <rect x="7" y="4" width="2" height="6" fill="#FFE159" />
          <rect x="11" y="5" width="2" height="5" fill="#FF981A" />
          <rect x="5" y="6" width="2" height="4" fill="#FFD447" />
          <rect x="9" y="6" width="2" height="4" fill="#FFD447" />
          <rect x="4" y="10" width="8" height="2" fill="#FF6B00" />
          <rect x="7" y="7" width="2" height="2" fill="#FFFDF5" />
          <rect x="5" y="12" width="6" height="2" fill="#38D117" />
        </svg>
      );

    case 'key-citrus':
    case 'key-blossom':
    case 'key-amber':
    case 'key-harvest': {
      const palette = {
        'key-citrus': { bow: '#FF981A', gem: '#FFF3C4', shaft: '#FFB830', edge: '#8C3B00' },
        'key-blossom': { bow: '#38D117', gem: '#E8FFCE', shaft: '#75F054', edge: '#144D08' },
        'key-amber': { bow: '#FF531A', gem: '#FFE159', shaft: '#FF8C1A', edge: '#4D1200' },
        'key-harvest': { bow: '#FFE159', gem: '#FFFFFF', shaft: '#FF981A', edge: '#5C2C00' },
      }[iconKey];
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Pixel Crate Key angled */}
          <rect x="9" y="2" width="5" height="5" fill={palette.edge} />
          <rect x="10" y="3" width="3" height="3" fill={palette.bow} />
          <rect x="11" y="4" width="1" height="1" fill={palette.gem} />
          <rect x="8" y="6" width="2" height="2" fill={palette.shaft} />
          <rect x="6" y="8" width="2" height="2" fill={palette.shaft} />
          <rect x="4" y="10" width="2" height="2" fill={palette.shaft} />
          <rect x="2" y="12" width="2" height="2" fill={palette.bow} />
          <rect x="4" y="12" width="2" height="2" fill={palette.edge} />
          <rect x="6" y="10" width="2" height="2" fill={palette.bow} />
        </svg>
      );
    }

    case 'coins-small':
    case 'coins-medium':
    case 'coins-large':
    case 'coins-mega': {
      const stacks =
        iconKey === 'coins-small' ? 1 : iconKey === 'coins-medium' ? 2 : iconKey === 'coins-large' ? 3 : 4;
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Base coin */}
          <rect x="4" y="9" width="8" height="5" fill="#7A3200" />
          <rect x="5" y="10" width="6" height="3" fill="#FF8C1A" />
          <rect x="6" y="10" width="4" height="1" fill="#FFD447" />
          {stacks >= 2 && (
            <>
              <rect x="3" y="6" width="8" height="4" fill="#7A3200" />
              <rect x="4" y="7" width="6" height="2" fill="#FFB340" />
              <rect x="5" y="7" width="2" height="1" fill="#FFF5DF" />
            </>
          )}
          {stacks >= 3 && (
            <>
              <rect x="5" y="3" width="8" height="4" fill="#7A3200" />
              <rect x="6" y="4" width="6" height="2" fill="#FFE159" />
              <rect x="7" y="4" width="2" height="1" fill="#FFFFFF" />
            </>
          )}
          {stacks >= 4 && (
            <>
              <rect x="2" y="2" width="2" height="2" fill="#38D117" />
              <rect x="12" y="1" width="2" height="2" fill="#FFF5DF" />
              <rect x="13" y="7" width="2" height="2" fill="#FFE159" />
            </>
          )}
        </svg>
      );
    }

    case 'bundle-starter':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Treasure crate */}
          <rect x="2" y="3" width="12" height="11" fill="#3B1A00" />
          <rect x="3" y="4" width="10" height="4" fill="#FF7A00" />
          <rect x="3" y="8" width="10" height="5" fill="#B85214" />
          <rect x="2" y="7" width="12" height="1" fill="#FFE159" />
          <rect x="7" y="6" width="2" height="3" fill="#FFF5DF" />
          <rect x="5" y="4" width="2" height="2" fill="#38D117" />
          <rect x="9" y="4" width="2" height="2" fill="#38D117" />
        </svg>
      );

    case 'booster-mcmmo':
    case 'booster-crops': {
      const liquid = iconKey === 'booster-mcmmo' ? '#5EE640' : '#FF8C1A';
      const shine = iconKey === 'booster-mcmmo' ? '#D6FFCC' : '#FFF5DF';
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Glowing pixel potion */}
          <rect x="6" y="1" width="4" height="2" fill="#9E6236" />
          <rect x="5" y="3" width="6" height="2" fill="#B8D4E3" />
          <rect x="4" y="5" width="8" height="2" fill="#D5ECF7" />
          <rect x="3" y="7" width="10" height="6" fill="#2A1C15" />
          <rect x="4" y="8" width="8" height="4" fill={liquid} />
          <rect x="5" y="9" width="2" height="2" fill={shine} />
          <rect x="11" y="4" width="2" height="2" fill="#FFE159" />
        </svg>
      );
    }
  }
}

export type McGuiIconId =
  | 'nether-star'
  | 'diamond-sword'
  | 'diamond-pickaxe'
  | 'diamond-chest'
  | 'egapple'
  | 'netherite-sword'
  | 'netherite-chest'
  | 'elytra'
  | 'blaze-powder'
  | 'gold-nugget'
  | 'iron-nugget'
  | 'paper'
  | 'dye-lime'
  | 'dye-yellow'
  | 'dye-red'
  | 'upgrade-lime';

export function McGuiItemIcon({
  icon,
  size = 24,
}: {
  icon: McGuiIconId;
  size?: number;
}) {
  switch (icon) {
    case 'nether-star':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="1" width="2" height="14" fill="#FFF7DF" />
          <rect x="1" y="7" width="14" height="2" fill="#FFF7DF" />
          <rect x="5" y="3" width="6" height="10" fill="#E3D7FF" />
          <rect x="3" y="5" width="10" height="6" fill="#E3D7FF" />
          <rect x="6" y="6" width="4" height="4" fill="#FFFFFF" />
        </svg>
      );
    case 'diamond-sword':
    case 'netherite-sword': {
      const blade = icon === 'diamond-sword' ? '#57F2EA' : '#584B53';
      const edge = icon === 'diamond-sword' ? '#189FA6' : '#31292E';
      const guard = icon === 'diamond-sword' ? '#146F75' : '#806A75';
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="11" y="2" width="3" height="3" fill={blade} />
          <rect x="9" y="4" width="3" height="3" fill={blade} />
          <rect x="7" y="6" width="3" height="3" fill={blade} />
          <rect x="6" y="7" width="2" height="2" fill={edge} />
          <rect x="4" y="8" width="2" height="4" fill={guard} />
          <rect x="5" y="10" width="4" height="2" fill={guard} />
          <rect x="2" y="12" width="3" height="2" fill="#7A4924" />
        </svg>
      );
    }
    case 'diamond-pickaxe':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="2" width="7" height="2" fill="#57F2EA" />
          <rect x="10" y="3" width="3" height="3" fill="#57F2EA" />
          <rect x="12" y="5" width="2" height="5" fill="#189FA6" />
          <rect x="9" y="5" width="2" height="2" fill="#7A4924" />
          <rect x="7" y="7" width="2" height="2" fill="#7A4924" />
          <rect x="5" y="9" width="2" height="2" fill="#7A4924" />
          <rect x="3" y="11" width="2" height="3" fill="#7A4924" />
        </svg>
      );
    case 'diamond-chest':
    case 'netherite-chest': {
      const main = icon === 'diamond-chest' ? '#4CE3DC' : '#4C4047';
      const trim = icon === 'diamond-chest' ? '#189FA6' : '#2C2429';
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="3" width="4" height="5" fill={main} />
          <rect x="10" y="3" width="4" height="5" fill={main} />
          <rect x="4" y="5" width="8" height="8" fill={main} />
          <rect x="6" y="4" width="4" height="2" fill={trim} />
          <rect x="5" y="7" width="6" height="4" fill={trim} />
        </svg>
      );
    }
    case 'egapple':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="2" width="2" height="2" fill="#6E441A" />
          <rect x="9" y="2" width="2" height="2" fill="#5EE640" />
          <rect x="4" y="4" width="8" height="9" fill="#FFCA28" />
          <rect x="3" y="5" width="10" height="6" fill="#FFD95E" />
          <rect x="5" y="6" width="2" height="2" fill="#FFF7D6" />
        </svg>
      );
    case 'elytra':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="2" width="2" height="3" fill="#8C899E" />
          <rect x="9" y="2" width="2" height="3" fill="#8C899E" />
          <rect x="3" y="4" width="4" height="8" fill="#B2AFC4" />
          <rect x="9" y="4" width="4" height="8" fill="#B2AFC4" />
          <rect x="2" y="8" width="4" height="5" fill="#706C82" />
          <rect x="10" y="8" width="4" height="5" fill="#706C82" />
        </svg>
      );
    case 'blaze-powder':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="6" y="3" width="4" height="3" fill="#FFE159" />
          <rect x="4" y="6" width="8" height="5" fill="#FF8C1A" />
          <rect x="3" y="9" width="10" height="4" fill="#FF531A" />
          <rect x="7" y="8" width="2" height="3" fill="#FFF7DF" />
        </svg>
      );
    case 'gold-nugget':
    case 'iron-nugget': {
      const fill = icon === 'gold-nugget' ? '#FFD447' : '#B8B8C2';
      const shade = icon === 'gold-nugget' ? '#C27A00' : '#73737C';
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="5" y="4" width="6" height="8" fill={fill} />
          <rect x="4" y="6" width="8" height="4" fill={fill} />
          <rect x="6" y="10" width="5" height="2" fill={shade} />
          <rect x="6" y="5" width="2" height="2" fill="#FFFFFF" />
        </svg>
      );
    }
    case 'paper':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="3" width="10" height="10" fill="#EDE6DA" />
          <rect x="5" y="5" width="6" height="1" fill="#8C8074" />
          <rect x="5" y="8" width="6" height="1" fill="#8C8074" />
          <rect x="5" y="11" width="4" height="1" fill="#8C8074" />
        </svg>
      );
    case 'dye-lime':
    case 'upgrade-lime':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="4" width="8" height="8" fill="#5CE63A" />
          <rect x="5" y="5" width="3" height="2" fill="#D5FFCA" />
        </svg>
      );
    case 'dye-yellow':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="4" width="8" height="8" fill="#FFD447" />
          <rect x="5" y="5" width="3" height="2" fill="#FFF7DF" />
        </svg>
      );
    case 'dye-red':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="4" width="8" height="8" fill="#FF4B3A" />
          <rect x="5" y="5" width="3" height="2" fill="#FFD4CE" />
        </svg>
      );
  }
}
