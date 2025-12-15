'use client';

import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { startTickLoop, stopTickLoop, processOfflineProgress } from '@/lib/tickEngine';
import { loadGame, setupAutoSave } from '@/lib/persistence';
import { contentCards } from '@/data/content';
import StatsBar from '@/components/StatsBar';
import IdolDisplay from '@/components/IdolDisplay';
import ChatPanel from '@/components/ChatPanel';
import LiveRoom from '@/components/LiveRoom';
import ShopModal from '@/components/ShopModal';
import ContentSelectModal from '@/components/ContentSelectModal';

export default function Home() {
  const [shopOpen, setShopOpen] = useState(false);
  const [contentOpen, setContentOpen] = useState(false);
  const isLive = useGameStore((state) => state.liveState.isLive);
  const stopLive = useGameStore((state) => state.stopLive);
  const rest = useGameStore((state) => state.rest);
  const unlockContent = useGameStore((state) => state.unlockContent);
  const fame = useGameStore((state) => state.stats.fame);
  const unlockedContent = useGameStore((state) => state.unlockedContent);

  // Initialize game
  useEffect(() => {
    // Load save or initialize
    const loaded = loadGame();
    if (!loaded) {
      // Unlock starting content
      const startingContent = contentCards.filter((c) => c.unlockFame === 0);
      startingContent.forEach((c) => unlockContent(c.id));
    } else {
      // Process offline progress
      processOfflineProgress();
    }

    // Setup auto-save
    const cleanup = setupAutoSave();
    return cleanup;
  }, [unlockContent]);

  // Watch for live state changes to start/stop tick loop
  useEffect(() => {
    if (isLive) {
      startTickLoop();
    } else {
      stopTickLoop();
    }
    return () => {
      stopTickLoop();
    };
  }, [isLive]);

  // Unlock content based on fame
  useEffect(() => {
    contentCards.forEach((content) => {
      if (fame >= content.unlockFame && !unlockedContent.includes(content.id)) {
        unlockContent(content.id);
      }
    });
  }, [fame, unlockedContent, unlockContent]);

  const handleStopLive = () => {
    stopLive();
    stopTickLoop();
  };

  return (
    <main className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">AIdol - Livestream Tycoon</h1>

        <StatsBar />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          {/* Left: Idol Display */}
          <div className="lg:col-span-1 flex items-center justify-center">
            <IdolDisplay />
          </div>

          {/* Center: Live Room */}
          <div className="lg:col-span-1">
            <LiveRoom />
          </div>

          {/* Right: Chat Panel */}
          <div className="lg:col-span-1">
            <ChatPanel />
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 justify-center">
          {isLive ? (
            <button
              onClick={handleStopLive}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold text-lg"
            >
              Stop Live
            </button>
          ) : (
            <>
              <button
                onClick={() => setContentOpen(true)}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-lg"
              >
                Choose Content
              </button>
              <button
                onClick={() => setShopOpen(true)}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold text-lg"
              >
                Shop
              </button>
              <button
                onClick={rest}
                className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg font-bold text-lg"
              >
                Rest
              </button>
            </>
          )}
        </div>

        <ShopModal isOpen={shopOpen} onClose={() => setShopOpen(false)} />
        <ContentSelectModal
          isOpen={contentOpen}
          onClose={() => setContentOpen(false)}
        />
      </div>
    </main>
  );
}
