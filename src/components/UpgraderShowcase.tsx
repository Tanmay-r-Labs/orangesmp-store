import { useEffect, useState } from 'react';
import { Award, Flame, Info, Layers, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { UPGRADER_MOD_FACTS } from '../config/serverConfig';
import { McGuiItemIcon, type McGuiIconId } from './PixelArt';

interface CatalogueItem {
  id: string;
  name: string;
  value: number;
  icon: McGuiIconId;
  stackable: boolean;
  maxCount: number;
}

const CATALOGUE_ITEMS: CatalogueItem[] = [
  { id: 'diamond_sword', name: 'Diamond Sword', value: 100, icon: 'diamond-sword', stackable: false, maxCount: 1 },
  { id: 'diamond_pickaxe', name: 'Diamond Pickaxe', value: 100, icon: 'diamond-pickaxe', stackable: false, maxCount: 1 },
  { id: 'diamond_chestplate', name: 'Diamond Chestplate', value: 150, icon: 'diamond-chest', stackable: false, maxCount: 1 },
  { id: 'enchanted_golden_apple', name: 'Enchanted Golden Apple', value: 200, icon: 'egapple', stackable: true, maxCount: 64 },
  { id: 'netherite_sword', name: 'Netherite Sword', value: 500, icon: 'netherite-sword', stackable: false, maxCount: 1 },
  { id: 'netherite_chestplate', name: 'Netherite Chestplate', value: 750, icon: 'netherite-chest', stackable: false, maxCount: 1 },
  { id: 'elytra', name: 'Elytra', value: 1000, icon: 'elytra', stackable: false, maxCount: 1 },
];

const ROULETTE_SLOTS = [2, 3, 4, 5, 6, 15, 24, 23, 22, 21, 20, 11];
const GAUGE_SLOTS = [20, 21, 22, 23, 24];
const TOTAL_ROULETTE_FRAMES = 14;
const INPUT_STACK_OPTIONS = [1, 2, 4] as const;

interface HallOfFameSampleEntry {
  rank: number;
  slot: number;
  player: string;
  highestWin: number;
  bestStreak: number;
  totalUpgrades: number;
  winRate: number;
}

const HALL_OF_FAME_SAMPLE: HallOfFameSampleEntry[] = [
  { rank: 1, slot: 13, player: 'CitrusKing', highestWin: 4000, bestStreak: 6, totalUpgrades: 84, winRate: 54.8 },
  { rank: 2, slot: 21, player: 'NetherBlaze', highestWin: 2000, bestStreak: 5, totalUpgrades: 67, winRate: 49.3 },
  { rank: 3, slot: 22, player: 'MaceRunner', highestWin: 1600, bestStreak: 4, totalUpgrades: 52, winRate: 46.2 },
  { rank: 4, slot: 23, player: '.BedrockAce', highestWin: 1000, bestStreak: 4, totalUpgrades: 48, winRate: 43.8 },
  { rank: 5, slot: 29, player: 'CrystalVex', highestWin: 1000, bestStreak: 3, totalUpgrades: 41, winRate: 41.5 },
  { rank: 6, slot: 30, player: 'HeartThief', highestWin: 750, bestStreak: 3, totalUpgrades: 39, winRate: 38.5 },
  { rank: 7, slot: 31, player: 'GappleRisk', highestWin: 750, bestStreak: 2, totalUpgrades: 33, winRate: 39.4 },
  { rank: 8, slot: 32, player: 'OrangePvP', highestWin: 500, bestStreak: 2, totalUpgrades: 29, winRate: 37.9 },
  { rank: 9, slot: 33, player: 'AnchorDuo', highestWin: 500, bestStreak: 2, totalUpgrades: 24, winRate: 37.5 },
];

function calculateUpgradeChance(inputValue: number, targetValue: number, multiplier: number): number {
  if (targetValue <= 0) return 0;
  let chance: number;
  if (multiplier < 0) {
    chance = Math.abs(multiplier);
  } else {
    const effMult = Math.max(1, multiplier);
    chance = (inputValue / (targetValue * effMult)) * 100.0;
  }
  return Math.max(1.0, Math.min(95.0, chance));
}

function rollUpgradeOutcome(chance: number): boolean {
  return Math.random() * 100.0 < chance;
}

interface SlotMeta {
  label: string;
  detail: string;
  content: React.ReactNode;
  bg: string;
  border: string;
  action?: () => void;
}

export function UpgraderShowcase() {
  const [activeTab, setActiveTab] = useState<'station' | 'hof'>('station');
  const [inputIdx, setInputIdx] = useState(3); // Enchanted Golden Apple (200, stackable)
  const [inputStack, setInputStack] = useState<1 | 2 | 4>(1);
  const [targetIdx, setTargetIdx] = useState(4); // Netherite Sword (500)
  const [multiplier, setMultiplier] = useState(1); // 1, 2, 4, 8 or -30, -50, -70
  const [rollingFrame, setRollingFrame] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [inspectedSlot, setInspectedSlot] = useState<number>(10);
  const [selectedHofRank, setSelectedHofRank] = useState<number>(1);
  const [lastResult, setLastResult] = useState<{
    win: boolean;
    message: string;
    jackpot: boolean;
  } | null>(null);

  const inputItem = CATALOGUE_ITEMS[inputIdx];
  const targetItem = CATALOGUE_ITEMS[targetIdx];
  const effectiveInputStack = inputItem.stackable ? inputStack : 1;
  const effectiveInputValue = inputItem.value * effectiveInputStack;
  const chance = calculateUpgradeChance(effectiveInputValue, targetItem.value, multiplier);
  const greenCount = Math.round((chance / 100.0) * GAUGE_SLOTS.length);
  const rewardCount =
    targetItem.stackable && multiplier > 1 ? Math.min(multiplier, 64) : 1;

  const selectInputIndex = (nextIdx: number) => {
    setInputIdx(nextIdx);
    if (!CATALOGUE_ITEMS[nextIdx].stackable) {
      setInputStack(1);
    }
  };

  useEffect(() => {
    if (rollingFrame === null) return;

    const timer = window.setTimeout(() => {
      if (rollingFrame + 1 < TOTAL_ROULETTE_FRAMES) {
        setRollingFrame(rollingFrame + 1);
      } else {
        setRollingFrame(null);
        const win = rollUpgradeOutcome(chance);
        if (win) {
          const isJackpot = chance <= 25.0;
          setStreak((s) => s + 1);
          setLastResult({
            win: true,
            jackpot: isJackpot,
            message: isJackpot
              ? `JACKPOT! Won ${targetItem.name} x${rewardCount} at ${chance.toFixed(1)}% odds! (Firework + Discord webhook)`
              : `UPGRADE SUCCESS! Received ${targetItem.name} x${rewardCount}`,
          });
        } else {
          setStreak(0);
          setLastResult({
            win: false,
            jackpot: false,
            message: `UPGRADE FAILED! ${inputItem.name} x${effectiveInputStack} was consumed.`,
          });
        }
      }
    }, 105);

    return () => window.clearTimeout(timer);
  }, [
    rollingFrame,
    chance,
    targetItem.name,
    inputItem.name,
    effectiveInputStack,
    rewardCount,
  ]);

  const toggleMult = (m: number) => {
    if (rollingFrame !== null) return;
    setMultiplier((curr) => (curr === m ? 1 : m));
  };

  const handleRoll = () => {
    if (rollingFrame !== null) return;
    setLastResult(null);
    setRollingFrame(0);
  };

  const chanceIcon: McGuiIconId =
    chance >= 70 ? 'dye-lime' : chance >= 40 ? 'dye-yellow' : 'dye-red';

  const activeRouletteSlot =
    rollingFrame !== null ? ROULETTE_SLOTS[rollingFrame % ROULETTE_SLOTS.length] : null;

  const getSlotMeta = (slot: number): SlotMeta => {
    const isRollingSlot = rollingFrame !== null && ROULETTE_SLOTS.includes(slot);
    const isActiveSpin = activeRouletteSlot === slot;
    const gaugePos = GAUGE_SLOTS.indexOf(slot);

    if (isRollingSlot) {
      return {
        label: isActiveSpin ? 'Roulette Active Frame' : 'Roulette Ring Slot',
        detail: '14-frame animated ring around the gauge with rising-pitch note-block ticks.',
        bg: isActiveSpin ? '#806300' : '#171b29',
        border: isActiveSpin ? '1px solid #FFE159' : '1px solid #2b3248',
        content: (
          <span
            className="font-pixel"
            style={{ fontSize: '0.58rem', color: isActiveSpin ? '#FFE159' : '#58627a' }}
          >
            {isActiveSpin ? '★' : '•'}
          </span>
        ),
      };
    }

    if (slot === 4) {
      return {
        label: 'ITEM UPGRADER Title (Slot 4)',
        detail: 'Nether Star header for the 9x6 /upgrader station GUI.',
        bg: '#0f121b',
        border: '1px solid #212638',
        content: <McGuiItemIcon icon="nether-star" size={22} />,
      };
    }

    if (slot === 10) {
      return {
        label: `Input: ${inputItem.name} x${effectiveInputStack}`,
        detail: `Value ${effectiveInputValue} (${inputItem.stackable ? 'stackable up to 64x' : 'gear max stack: 1x'}). Click to cycle item.`,
        bg: '#1b1615',
        border: '1px solid #ff8c1a',
        content: <McGuiItemIcon icon={inputItem.icon} size={22} />,
        action: () => selectInputIndex((inputIdx + 1) % CATALOGUE_ITEMS.length),
      };
    }

    if (slot === 13) {
      return {
        label: `Win Chance: ${chance.toFixed(2)}%`,
        detail: 'Clamped between 1.0% and 95.0%. Wins at <= 25.0% trigger jackpot fireworks & broadcast.',
        bg: '#0f121b',
        border: '1px solid #212638',
        content: <McGuiItemIcon icon={chanceIcon} size={22} />,
      };
    }

    if (slot === 16) {
      return {
        label: `Target: ${targetItem.name} x${rewardCount}`,
        detail: `Base value ${targetItem.value}. ${
          targetItem.stackable
            ? 'Stackable target scales up to x64 with multipliers.'
            : 'Non-stackable gear caps reward count at 1x.'
        } Click to cycle target.`,
        bg: '#121d17',
        border: '1px solid #5ce63a',
        content: <McGuiItemIcon icon={targetItem.icon} size={22} />,
        action: () => setTargetIdx((i) => (i + 1) % CATALOGUE_ITEMS.length),
      };
    }

    if (slot === 19) {
      return {
        label: `Input Value: ${effectiveInputValue}`,
        detail: `Calculated from base value (${inputItem.value}) x stack (${effectiveInputStack}).`,
        bg: '#0f121b',
        border: '1px solid #212638',
        content: <McGuiItemIcon icon="paper" size={20} />,
      };
    }

    if (slot === 25) {
      return {
        label: `Target Value: ${targetItem.value}`,
        detail: `Reward output: ${targetItem.name} x${rewardCount}.`,
        bg: '#0f121b',
        border: '1px solid #212638',
        content: <McGuiItemIcon icon="paper" size={20} />,
      };
    }

    if (gaugePos !== -1) {
      const lit = gaugePos < greenCount;
      return {
        label: lit ? `Probability Gauge (${chance.toFixed(1)}% Odds)` : 'Probability Gauge (Risk)',
        detail: `${greenCount}/${GAUGE_SLOTS.length} green panes lit based on current win chance.`,
        bg: lit ? '#163812' : '#3a1414',
        border: lit ? '1px solid #5ce63a' : '1px solid #ff4b3a',
        content: null,
      };
    }

    if (slot === 27) {
      return {
        label: 'UPGRADE Button (Slot 27)',
        detail: 'Click to lock session, consume sacrifice item, and run the 14-frame roulette roll.',
        bg: '#183b14',
        border: '1px solid #5ce63a',
        content: <McGuiItemIcon icon="upgrade-lime" size={22} />,
        action: handleRoll,
      };
    }

    if (slot === 30 || slot === 31 || slot === 32) {
      const mult = slot === 30 ? 2 : slot === 31 ? 4 : 8;
      const active = multiplier === mult;
      return {
        label: `x${mult} Multiplier (${active ? 'Active' : 'Click to toggle'})`,
        detail: `Divides odds by ${mult}x and multiplies stackable rewards up to max stack (64).`,
        bg: active ? '#4a3808' : '#141824',
        border: active ? '1px solid #FFD447' : '1px solid #262d42',
        content: <McGuiItemIcon icon={active ? 'gold-nugget' : 'iron-nugget'} size={20} />,
        action: () => toggleMult(mult),
      };
    }

    if (slot === 33 || slot === 34 || slot === 35) {
      const pct = slot === 33 ? 30 : slot === 34 ? 50 : 70;
      const active = multiplier === -pct;
      return {
        label: `${pct}% Preset (${active ? 'Active' : 'Click to toggle'})`,
        detail: `Overrides ratio formula to fixed ${pct}% win odds for 1x target item.`,
        bg: active ? '#4a3808' : '#141824',
        border: active ? '1px solid #5ce63a' : '1px solid #262d42',
        content: <McGuiItemIcon icon={active ? 'gold-nugget' : 'iron-nugget'} size={20} />,
        action: () => toggleMult(-pct),
      };
    }

    if (slot === 40) {
      return streak > 0
        ? {
            label: `${streak}x Win Streak (Slot 40)`,
            detail: 'Blaze Powder streak counter persists across restarts in itemupgrader_stats.json.',
            bg: '#331c0d',
            border: '1px solid #ff8c1a',
            content: <McGuiItemIcon icon="blaze-powder" size={22} />,
          }
        : {
            label: 'Win Streak Slot (Slot 40)',
            detail: 'Lights up with Blaze Powder once you hit consecutive /upgrader wins.',
            bg: '#0f121b',
            border: '1px solid #212638',
            content: null,
          };
    }

    return {
      label: `Filler Pane (Slot ${slot})`,
      detail: 'Protected GUI glass slot — drag/swap/clone exploits are blocked in-game.',
      bg: '#0f121b',
      border: '1px solid #212638',
      content: null,
    };
  };

  const inspectedMeta = getSlotMeta(inspectedSlot);
  const selectedHofEntry =
    HALL_OF_FAME_SAMPLE.find((e) => e.rank === selectedHofRank) ?? HALL_OF_FAME_SAMPLE[0];

  return (
    <section
      id="upgrader-showcase"
      className="section"
      style={{ paddingTop: '24px', paddingBottom: '12px' }}
    >
      <div className="container">
        <div className="voxel-card" style={{ padding: '22px' }}>
          <div className="section-header" style={{ marginBottom: '18px' }}>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap',
                  marginBottom: 6,
                }}
              >
                <span
                  className="pixel-tag"
                  style={{ color: '#FF8524', borderColor: 'rgba(255,107,0,0.4)' }}
                >
                  Custom Fabric Mod
                </span>
                <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  /upgrader · /upgrader top
                </span>
              </div>
              <h2 className="section-title">Item Upgrader — Risk &amp; Upgrade Gear</h2>
              <p className="section-desc">
                Sacrifice swords, armor, or Enchanted Golden Apples for a shot at Netherite &amp; Elytra upgrades, stack{' '}
                <code className="font-mono">x2/x4/x8</code> multipliers, and climb <code className="font-mono">/upgrader top</code>.
              </p>
            </div>

            {/* Mode Toggle Tabs */}
            <div className="upgrader-tabs" role="tablist" aria-label="Upgrader showcase modes">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'station'}
                className={`upgrader-tab ${activeTab === 'station' ? 'active' : ''}`}
                onClick={() => setActiveTab('station')}
              >
                <Sparkles size={14} />
                <span>/upgrader Station (9x6)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'hof'}
                className={`upgrader-tab ${activeTab === 'hof' ? 'active' : ''}`}
                onClick={() => setActiveTab('hof')}
              >
                <Trophy size={14} />
                <span>/upgrader top Hall of Fame</span>
              </button>
            </div>
          </div>

          {activeTab === 'station' ? (
            <div className="two-col-grid" style={{ alignItems: 'start', gap: '22px' }}>
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <span className="font-pixel" style={{ fontSize: '0.76rem', color: '#FF4B3A' }}>
                    ITEM UPGRADER (9x6 GUI)
                  </span>
                  <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Hover, focus, or tap any slot
                  </span>
                </div>

                <div
                  style={{
                    background: '#1a1e2e',
                    border: '2px solid #2c334a',
                    borderRadius: '10px',
                    padding: '8px',
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(9, minmax(0, 1fr))',
                      gap: '4px',
                    }}
                  >
                    {Array.from({ length: 54 }, (_, slot) => {
                      const meta = getSlotMeta(slot);
                      const isInspected = inspectedSlot === slot;

                      return (
                        <button
                          key={slot}
                          type="button"
                          title={meta.label}
                          aria-label={meta.label}
                          disabled={rollingFrame !== null}
                          onMouseEnter={() => setInspectedSlot(slot)}
                          onFocus={() => setInspectedSlot(slot)}
                          onClick={() => {
                            setInspectedSlot(slot);
                            if (meta.action) {
                              meta.action();
                            }
                          }}
                          style={{
                            aspectRatio: '1 / 1',
                            padding: 0,
                            borderRadius: '4px',
                            background: meta.bg,
                            border: isInspected ? '1px solid #ffffff' : meta.border,
                            display: 'grid',
                            placeItems: 'center',
                            cursor: meta.action ? 'pointer' : 'help',
                          }}
                        >
                          {meta.content}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slot Inspector Bar for Desktop, Keyboard & Mobile */}
                <div className="upgrader-slot-inspector" aria-live="polite">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
                    <Info size={14} color="var(--citrus-300)" style={{ flexShrink: 0 }} />
                    <span
                      className="font-mono"
                      style={{ color: 'var(--text-primary)', fontWeight: 700 }}
                    >
                      Slot {inspectedSlot}: {inspectedMeta.label}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {inspectedMeta.detail}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                  }}
                >
                  <div>
                    <label
                      htmlFor="upgrader-input-select"
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        color: 'var(--text-muted)',
                        marginBottom: 4,
                      }}
                    >
                      Sacrifice Item (Slot 10)
                    </label>
                    <select
                      id="upgrader-input-select"
                      value={inputIdx}
                      disabled={rollingFrame !== null}
                      onChange={(e) => selectInputIndex(Number(e.target.value))}
                      style={{
                        width: '100%',
                        padding: '9px 10px',
                        borderRadius: '8px',
                        background: '#0a0c12',
                        border: '1px solid var(--border-medium)',
                        color: 'var(--text-primary)',
                        fontSize: '0.84rem',
                      }}
                    >
                      {CATALOGUE_ITEMS.map((item, idx) => (
                        <option key={item.id} value={idx}>
                          {item.name} ({item.value})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="upgrader-target-select"
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        color: 'var(--text-muted)',
                        marginBottom: 4,
                      }}
                    >
                      Target Item (Slot 16)
                    </label>
                    <select
                      id="upgrader-target-select"
                      value={targetIdx}
                      disabled={rollingFrame !== null}
                      onChange={(e) => setTargetIdx(Number(e.target.value))}
                      style={{
                        width: '100%',
                        padding: '9px 10px',
                        borderRadius: '8px',
                        background: '#0a0c12',
                        border: '1px solid var(--border-medium)',
                        color: 'var(--text-primary)',
                        fontSize: '0.84rem',
                      }}
                    >
                      {CATALOGUE_ITEMS.map((item, idx) => (
                        <option key={item.id} value={idx}>
                          {item.name} ({item.value})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Input Stack Quantity Control */}
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: '#0f121b',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Layers size={13} color="var(--citrus-300)" />
                      <span>Input Stack Quantity</span>
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                      {inputItem.stackable
                        ? `Value scales: ${inputItem.value} × ${effectiveInputStack} = ${effectiveInputValue}`
                        : 'Gear max stack: 1x (Enchanted Golden Apples support 2x / 4x)'}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {INPUT_STACK_OPTIONS.map((qty) => {
                      const disabled = rollingFrame !== null || (!inputItem.stackable && qty > 1);
                      const active = effectiveInputStack === qty;
                      return (
                        <button
                          key={qty}
                          type="button"
                          disabled={disabled}
                          onClick={() => setInputStack(qty)}
                          className="btn-voxel"
                          style={{
                            padding: '5px 10px',
                            fontSize: '0.76rem',
                            background: active ? 'var(--citrus-500)' : '#171a27',
                            color: active ? '#140700' : 'var(--text-secondary)',
                            borderColor: active ? '#ff9c42' : 'var(--border-subtle)',
                          }}
                        >
                          {qty}x
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                    Multipliers &amp; Chance Presets (Target reward:{' '}
                    <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                      {targetItem.name} x{rewardCount}
                    </span>
                    {!targetItem.stackable && multiplier > 1 ? ' · capped at 1x gear max' : ''})
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {[
                      { val: 2, label: 'x2' },
                      { val: 4, label: 'x4' },
                      { val: 8, label: 'x8' },
                      { val: -30, label: '30%' },
                      { val: -50, label: '50%' },
                      { val: -70, label: '70%' },
                    ].map((btn) => {
                      const active = multiplier === btn.val;
                      return (
                        <button
                          key={btn.label}
                          type="button"
                          disabled={rollingFrame !== null}
                          onClick={() => toggleMult(btn.val)}
                          className="btn-voxel"
                          style={{
                            padding: '6px 11px',
                            fontSize: '0.8rem',
                            background: active ? 'var(--citrus-500)' : '#171a27',
                            color: active ? '#140700' : 'var(--text-secondary)',
                            borderColor: active ? '#ff9c42' : 'var(--border-subtle)',
                          }}
                        >
                          {btn.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: '#0a0c12',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Win Odds · Reward x{rewardCount} {streak > 0 ? `· 🔥 ${streak} Streak` : ''}
                    </div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        color: chance >= 70 ? '#5ce63a' : chance >= 40 ? '#FFD447' : '#FF4B3A',
                      }}
                    >
                      {chance.toFixed(2)}%
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={rollingFrame !== null}
                    onClick={handleRoll}
                    className="btn-voxel btn-voxel-leaf"
                  >
                    <span>{rollingFrame !== null ? 'Rolling...' : 'Test Roll'}</span>
                  </button>
                </div>

                {lastResult && (
                  <div
                    className="font-mono"
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      background: lastResult.win
                        ? 'rgba(56, 209, 23, 0.12)'
                        : 'rgba(255, 75, 58, 0.12)',
                      border: `1px solid ${
                        lastResult.win ? 'rgba(56, 209, 23, 0.45)' : 'rgba(255, 75, 58, 0.45)'
                      }`,
                      color: lastResult.win
                        ? lastResult.jackpot
                          ? '#FFE159'
                          : '#5ce63a'
                        : '#ff6b5e',
                    }}
                  >
                    {lastResult.message}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* /upgrader top Hall of Fame Tab */
            <div className="two-col-grid" style={{ alignItems: 'start', gap: '22px' }}>
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    marginBottom: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="font-pixel" style={{ fontSize: '0.74rem', color: '#FFD447' }}>
                    🏆 UPGRADER HALL OF FAME (/upgrader top)
                  </span>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Illustrative sample layout
                  </span>
                </div>

                <div className="upgrader-hof-list">
                  {HALL_OF_FAME_SAMPLE.map((entry) => {
                    const active = selectedHofEntry.rank === entry.rank;
                    const rankColor =
                      entry.rank === 1 ? '#FFD447' : entry.rank === 2 ? '#FF8C1A' : '#E2E6F0';
                    return (
                      <button
                        key={entry.rank}
                        type="button"
                        onClick={() => setSelectedHofRank(entry.rank)}
                        className="upgrader-hof-row"
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          cursor: 'pointer',
                          borderColor: active ? 'var(--citrus-400)' : 'var(--border-subtle)',
                          background: active ? 'rgba(255, 107, 0, 0.1)' : '#0f121b',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                          <span
                            className="font-mono"
                            style={{
                              fontWeight: 800,
                              color: rankColor,
                              minWidth: '28px',
                            }}
                          >
                            #{entry.rank}
                          </span>
                          <span
                            className="font-display"
                            style={{
                              fontWeight: 800,
                              color: 'var(--text-primary)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {entry.player}
                          </span>
                          <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            Slot {entry.slot}
                          </span>
                        </div>

                        <div
                          className="font-mono"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            fontSize: '0.76rem',
                            flexShrink: 0,
                          }}
                        >
                          <span style={{ color: '#5ce63a' }}>{entry.highestWin} Val</span>
                          <span style={{ color: '#57F2EA' }}>{entry.bestStreak}🔥</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p
                  style={{
                    margin: '10px 0 0',
                    fontSize: '0.76rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  Note: Entries above are illustrative sample figures representing the in-game 9-slot{' '}
                  <code className="font-mono">/upgrader top</code> leaderboard layout sorted by Highest Win.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Selected Player Lore Card (Matches LeaderboardGui.java lore lines) */}
                <div
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    background: '#0b0d14',
                    border: '1px solid rgba(255, 212, 71, 0.35)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      marginBottom: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Award size={18} color="#FFD447" />
                      <span className="font-display" style={{ fontWeight: 800, fontSize: '1.05rem', color: '#FFD447' }}>
                        #{selectedHofEntry.rank} {selectedHofEntry.player}
                      </span>
                    </div>
                    <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      GUI Slot {selectedHofEntry.slot}
                    </span>
                  </div>

                  <div
                    className="font-mono"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '10px',
                      fontSize: '0.8rem',
                    }}
                  >
                    <div style={{ padding: '9px 10px', borderRadius: '8px', background: '#131622' }}>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Highest Win</div>
                      <div style={{ color: '#5ce63a', fontWeight: 700 }}>
                        {selectedHofEntry.highestWin.toLocaleString()} Value
                      </div>
                    </div>
                    <div style={{ padding: '9px 10px', borderRadius: '8px', background: '#131622' }}>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Best Streak</div>
                      <div style={{ color: '#57F2EA', fontWeight: 700 }}>
                        {selectedHofEntry.bestStreak} Wins in a Row
                      </div>
                    </div>
                    <div style={{ padding: '9px 10px', borderRadius: '8px', background: '#131622' }}>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Total Upgrades</div>
                      <div style={{ color: '#ffffff', fontWeight: 700 }}>
                        {selectedHofEntry.totalUpgrades}
                      </div>
                    </div>
                    <div style={{ padding: '9px 10px', borderRadius: '8px', background: '#131622' }}>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Win Rate %</div>
                      <div style={{ color: '#d7a6ff', fontWeight: 700 }}>
                        {selectedHofEntry.winRate.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mod Mechanics & Safeguards from UPGRADER_MOD_FACTS */}
                <div className="upgrader-facts-grid" style={{ marginTop: 0 }}>
                  {UPGRADER_MOD_FACTS.map((fact) => (
                    <div key={fact.label} className="upgrader-fact-card">
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '0.72rem',
                          color: 'var(--text-muted)',
                          marginBottom: 4,
                        }}
                      >
                        {fact.label.includes('Disconnect') ? (
                          <ShieldCheck size={13} color="#5ce63a" />
                        ) : (
                          <Flame size={13} color="#ff8c1a" />
                        )}
                        <span>{fact.label}</span>
                      </div>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '0.84rem',
                          fontWeight: 700,
                          color: 'var(--citrus-200)',
                          marginBottom: 4,
                        }}
                      >
                        {fact.value}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                        {fact.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
