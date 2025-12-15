import { useGameStore } from '@/store/gameStore';
import { applyGearBonuses, calculateViewerGrowth, calculateEarnings, calculateStaminaDrain, checkBurnout } from './calculations';
import { rollEvent } from './events';
import type { ContentCard } from '@/store/types';

let tickInterval: NodeJS.Timeout | null = null;
let lastTickTime: number = 0;

export const startTickLoop = () => {
  if (tickInterval) {
    return; // Already running
  }

  lastTickTime = Date.now();
  
  tickInterval = setInterval(() => {
    const state = useGameStore.getState();
    
    if (!state.liveState.isLive || !state.liveState.currentContent) {
      stopTickLoop();
      return;
    }

    const now = Date.now();
    const deltaTime = now - lastTickTime;
    lastTickTime = now;

    // Process tick
    processTick(state.liveState.currentContent);
  }, 500); // 500ms = 0.5s per tick
};

export const stopTickLoop = () => {
  if (tickInterval) {
    clearInterval(tickInterval);
    tickInterval = null;
  }
};

const processTick = (content: ContentCard) => {
  const state = useGameStore.getState();
  
  if (!state.liveState.isLive || !content) {
    return;
  }

  // Get gear bonuses
  const gearBonuses = applyGearBonuses(state.equippedGear);

  // Calculate viewer growth
  const viewerGrowth = calculateViewerGrowth(
    state.liveState.viewers,
    content,
    gearBonuses,
    state.stats.stamina
  );
  
  let newViewers = state.liveState.viewers + viewerGrowth;
  
  // Roll for random events
  const event = rollEvent(
    content.risk,
    state.stats.reputation,
    state.stats.stamina
  );

  if (event) {
    // Apply event effects
    if (event.effects.viewers !== undefined) {
      newViewers += event.effects.viewers;
    }
    if (event.effects.cash !== undefined) {
      useGameStore.getState().updateStats({
        cash: state.stats.cash + event.effects.cash,
      });
    }
    if (event.effects.fame !== undefined) {
      useGameStore.getState().updateStats({
        fame: state.stats.fame + event.effects.fame,
      });
    }
    if (event.effects.reputation !== undefined) {
      useGameStore.getState().updateStats({
        reputation: Math.max(0, Math.min(100, state.stats.reputation + event.effects.reputation)),
      });
    }
    if (event.effects.stamina !== undefined) {
      useGameStore.getState().updateStats({
        stamina: Math.max(0, Math.min(100, state.stats.stamina + event.effects.stamina)),
      });
    }

    // Trigger event notification (can be handled by UI)
    // For now, we'll just log it
    console.log(`Event: ${event.name} - ${event.description}`);
  }

  // Update viewers
  useGameStore.getState().updateViewers(Math.max(0, newViewers));

  // Calculate earnings
  const earnings = calculateEarnings(
    newViewers,
    content,
    gearBonuses,
    state.stats.reputation
  );

  // Update cash
  useGameStore.getState().updateStats({
    cash: state.stats.cash + earnings.total,
  });

  // Update reputation based on content
  const repChange = content.repDelta;
  useGameStore.getState().updateStats({
    reputation: Math.max(0, Math.min(100, state.stats.reputation + repChange)),
  });

  // Drain stamina
  const staminaDrain = calculateStaminaDrain(content, gearBonuses);
  const newStamina = Math.max(0, state.stats.stamina - staminaDrain);
  useGameStore.getState().updateStats({
    stamina: newStamina,
  });

  // Check for burnout
  if (checkBurnout(newStamina)) {
    // Force stop live if stamina is too low
    if (newStamina < 5) {
      useGameStore.getState().stopLive();
      console.log('Burnout! Live stopped due to exhaustion.');
    }
  }

  // Update last tick time
  useGameStore.getState().setLastPlayTime(Date.now());
};

// Process offline progress
export const processOfflineProgress = () => {
  const state = useGameStore.getState();
  const now = Date.now();
  const deltaSeconds = (now - state.lastPlayTime) / 1000;

  if (deltaSeconds < 1) {
    return; // Less than 1 second, skip
  }

  if (state.liveState.isLive && state.liveState.currentContent) {
    // If was live, process ticks
    const ticks = Math.floor(deltaSeconds / 0.5); // 0.5s per tick
    const maxTicks = Math.min(ticks, 240); // Cap at 2 minutes offline (240 ticks)
    
    for (let i = 0; i < maxTicks; i++) {
      processTick(state.liveState.currentContent);
    }
  } else {
    // If not live, restore stamina
    const staminaRestoreRate = 0.5; // per second
    const staminaRestored = deltaSeconds * staminaRestoreRate;
    const newStamina = Math.min(100, state.stats.stamina + staminaRestored);
    
    useGameStore.getState().updateStats({
      stamina: newStamina,
    });
  }

  // Update last play time
  useGameStore.getState().setLastPlayTime(now);
};

