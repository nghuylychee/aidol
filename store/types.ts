export type GearSlot = 'mic' | 'camera' | 'lighting' | 'outfit' | 'pc' | 'decor';
export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';
export type Theme = 'cute' | 'cool' | 'sexy' | 'gamer' | 'luxury';

export interface GearItem {
  id: string;
  name: string;
  slot: GearSlot;
  rarity: Rarity;
  stats: {
    viewBonus: number; // percentage
    giftRate: number; // percentage
    donationRate: number; // percentage
    staminaReduction: number; // percentage reduction
  };
  price: number;
  theme: Theme;
}

export interface EquippedGear {
  mic: GearItem | null;
  camera: GearItem | null;
  lighting: GearItem | null;
  outfit: GearItem | null;
  pc: GearItem | null;
  decor: GearItem | null;
}

export interface ContentCard {
  id: string;
  name: string;
  viewRate: number; // base viewers per tick
  giftRate: number; // percentage
  donateRate: number; // percentage
  repDelta: number; // reputation change per tick
  staminaCost: number; // stamina drain per tick
  risk: number; // 0-1, probability of drama events
  unlockFame: number; // fame required to unlock
}

export interface Personality {
  name: string;
  archetype: string;
  catchphrase: string;
  traits: string[];
  taboos: string[];
}

export interface GameStats {
  fame: number;
  cash: number;
  stamina: number;
  reputation: number;
}

export interface LiveState {
  isLive: boolean;
  currentContent: ContentCard | null;
  viewers: number;
  startTime: number | null; // timestamp when live started
  lastTickTime: number | null; // timestamp of last tick
}

export interface GameState {
  stats: GameStats;
  liveState: LiveState;
  equippedGear: EquippedGear;
  unlockedContent: string[]; // content IDs
  personality: Personality;
  lastPlayTime: number; // timestamp for offline progress
}

