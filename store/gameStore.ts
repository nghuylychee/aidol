import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { GameState, GearItem, ContentCard, Personality, EquippedGear } from './types';

interface GameStore extends GameState {
  // Actions
  startLive: (content: ContentCard) => void;
  stopLive: () => void;
  buyGear: (gear: GearItem) => void;
  equipGear: (gear: GearItem) => void;
  unequipGear: (slot: keyof EquippedGear) => void;
  selectContent: (content: ContentCard) => void;
  rest: () => void;
  updateStats: (updates: Partial<GameState['stats']>) => void;
  updateViewers: (viewers: number) => void;
  setLastPlayTime: (time: number) => void;
  initializePersonality: (personality: Personality) => void;
  unlockContent: (contentId: string) => void;
  reset: () => void;
}

const initialStats = {
  fame: 0,
  cash: 1000, // starting cash
  stamina: 100, // max stamina
  reputation: 50, // starting reputation
};

const initialPersonality: Personality = {
  name: 'AIdol',
  archetype: 'Tsundere gamer',
  catchphrase: 'Nya~',
  traits: ['wholesome', 'savage', 'flirty'],
  taboos: ['politics', 'swearing'],
};

const initialEquippedGear: EquippedGear = {
  mic: null,
  camera: null,
  lighting: null,
  outfit: null,
  pc: null,
  decor: null,
};

const initialState: GameState = {
  stats: initialStats,
  liveState: {
    isLive: false,
    currentContent: null,
    viewers: 0,
    startTime: null,
    lastTickTime: null,
  },
  equippedGear: initialEquippedGear,
  unlockedContent: [], // Will be populated from data
  personality: initialPersonality,
  lastPlayTime: Date.now(),
};

export const useGameStore = create<GameStore>()(
  immer((set) => ({
    ...initialState,

    startLive: (content) =>
      set((state) => {
        if (state.liveState.isLive) return;
        if (!state.unlockedContent.includes(content.id)) return;
        if (state.stats.stamina < content.staminaCost) return;

        state.liveState.isLive = true;
        state.liveState.currentContent = content;
        state.liveState.viewers = 0;
        state.liveState.startTime = Date.now();
        state.liveState.lastTickTime = Date.now();
      }),

    stopLive: () =>
      set((state) => {
        state.liveState.isLive = false;
        state.liveState.currentContent = null;
        state.liveState.viewers = 0;
        state.liveState.startTime = null;
        state.liveState.lastTickTime = null;
      }),

    buyGear: (gear) =>
      set((state) => {
        if (state.stats.cash < gear.price) return;
        state.stats.cash -= gear.price;
        // Gear is automatically equipped when purchased
        state.equippedGear[gear.slot] = gear;
      }),

    equipGear: (gear) =>
      set((state) => {
        state.equippedGear[gear.slot] = gear;
      }),

    unequipGear: (slot) =>
      set((state) => {
        state.equippedGear[slot] = null;
      }),

    selectContent: (content) =>
      set((state) => {
        if (!state.unlockedContent.includes(content.id)) return;
        // Content is selected when starting live
      }),

    rest: () =>
      set((state) => {
        if (state.liveState.isLive) return;
        // Rest restores stamina over time (handled by offline progress or manual rest)
        const staminaRestore = 10;
        state.stats.stamina = Math.min(100, state.stats.stamina + staminaRestore);
      }),

    updateStats: (updates) =>
      set((state) => {
        Object.assign(state.stats, updates);
      }),

    updateViewers: (viewers) =>
      set((state) => {
        state.liveState.viewers = Math.max(0, viewers);
      }),

    setLastPlayTime: (time) =>
      set((state) => {
        state.lastPlayTime = time;
      }),

    initializePersonality: (personality) =>
      set((state) => {
        state.personality = personality;
      }),

    unlockContent: (contentId) =>
      set((state) => {
        if (!state.unlockedContent.includes(contentId)) {
          state.unlockedContent.push(contentId);
        }
      }),

    reset: () =>
      set(() => ({
        ...initialState,
      })),
  }))
);

