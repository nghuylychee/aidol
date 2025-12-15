import { useGameStore } from '@/store/gameStore';
import { processOfflineProgress } from './tickEngine';
import { contentCards } from '@/data/content';
import { gearItems } from '@/data/gear';

const SAVE_KEY = 'aidol_save';

export interface SaveData {
  stats: {
    fame: number;
    cash: number;
    stamina: number;
    reputation: number;
  };
  liveState: {
    isLive: boolean;
    currentContentId: string | null;
    viewers: number;
    startTime: number | null;
    lastTickTime: number | null;
  };
  equippedGear: {
    mic: string | null;
    camera: string | null;
    lighting: string | null;
    outfit: string | null;
    pc: string | null;
    decor: string | null;
  };
  unlockedContent: string[];
  personality: {
    name: string;
    archetype: string;
    catchphrase: string;
    traits: string[];
    taboos: string[];
  };
  lastPlayTime: number;
}

export const saveGame = (): void => {
  try {
    const state = useGameStore.getState();
    
    const saveData: SaveData = {
      stats: { ...state.stats },
      liveState: {
        isLive: state.liveState.isLive,
        currentContentId: state.liveState.currentContent?.id || null,
        viewers: state.liveState.viewers,
        startTime: state.liveState.startTime,
        lastTickTime: state.liveState.lastTickTime,
      },
      equippedGear: {
        mic: state.equippedGear.mic?.id || null,
        camera: state.equippedGear.camera?.id || null,
        lighting: state.equippedGear.lighting?.id || null,
        outfit: state.equippedGear.outfit?.id || null,
        pc: state.equippedGear.pc?.id || null,
        decor: state.equippedGear.decor?.id || null,
      },
      unlockedContent: [...state.unlockedContent],
      personality: { ...state.personality },
      lastPlayTime: state.lastPlayTime,
    };

    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch (error) {
    console.error('Failed to save game:', error);
  }
};

export const loadGame = (): boolean => {
  try {
    const saveDataStr = localStorage.getItem(SAVE_KEY);
    if (!saveDataStr) {
      return false;
    }

    const saveData: SaveData = JSON.parse(saveDataStr);
    const state = useGameStore.getState();

    // Restore stats
    state.updateStats(saveData.stats);

    // Restore personality
    state.initializePersonality(saveData.personality);

    // Restore unlocked content
    saveData.unlockedContent.forEach((contentId) => {
      state.unlockContent(contentId);
    });

    // Restore equipped gear
    const gearSlots: (keyof typeof saveData.equippedGear)[] = ['mic', 'camera', 'lighting', 'outfit', 'pc', 'decor'];
    gearSlots.forEach((slot) => {
      const gearId = saveData.equippedGear[slot];
      if (gearId) {
        const gear = gearItems.find((g) => g.id === gearId);
        if (gear) {
          state.equipGear(gear);
        }
      }
    });

    // Restore live state
    if (saveData.liveState.currentContentId) {
      const content = contentCards.find((c) => c.id === saveData.liveState.currentContentId);
      if (content && saveData.liveState.isLive) {
        // Note: We'll need to restore live state properly
        // For now, we'll stop the live and let user restart
        state.stopLive();
      }
    }

    // Restore last play time
    state.setLastPlayTime(saveData.lastPlayTime);

    // Process offline progress
    processOfflineProgress();

    return true;
  } catch (error) {
    console.error('Failed to load game:', error);
    return false;
  }
};

export const deleteSave = (): void => {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (error) {
    console.error('Failed to delete save:', error);
  }
};

// Auto-save hook (call this periodically or on state changes)
export const setupAutoSave = (): (() => void) => {
  const interval = setInterval(() => {
    saveGame();
  }, 10000); // Auto-save every 10 seconds

  return () => {
    clearInterval(interval);
  };
};

