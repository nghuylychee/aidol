'use client';

import { useGameStore } from '@/store/gameStore';
import { useEffect, useState } from 'react';
import { calculateEarnings, applyGearBonuses } from '@/lib/calculations';

export default function LiveRoom() {
  const isLive = useGameStore((state) => state.liveState.isLive);
  const viewers = useGameStore((state) => state.liveState.viewers);
  const currentContent = useGameStore((state) => state.liveState.currentContent);
  const equippedGear = useGameStore((state) => state.equippedGear);
  const reputation = useGameStore((state) => state.stats.reputation);
  const [earnings, setEarnings] = useState({ ads: 0, gifts: 0, donations: 0, total: 0 });

  useEffect(() => {
    if (!isLive || !currentContent) {
      setEarnings({ ads: 0, gifts: 0, donations: 0, total: 0 });
      return;
    }

    const updateEarnings = () => {
      const gearBonuses = applyGearBonuses(equippedGear);
      const calcEarnings = calculateEarnings(viewers, currentContent, gearBonuses, reputation);
      setEarnings(calcEarnings);
    };

    updateEarnings();
    const interval = setInterval(updateEarnings, 1000);
    return () => clearInterval(interval);
  }, [isLive, viewers, currentContent, equippedGear, reputation]);

  if (!isLive) {
    return null;
  }

  return (
    <div className="bg-gray-800 rounded-lg p-4 mb-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold">Live Stats</span>
          <span className="text-red-500 animate-pulse">● LIVE</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-gray-400">Viewers</div>
            <div className="text-2xl font-bold">{viewers.toFixed(0)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Content</div>
            <div className="text-lg font-semibold">{currentContent?.name}</div>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-gray-700">
          <div className="text-sm font-semibold mb-1">Earnings (per tick)</div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <span className="text-gray-400">Ads:</span>{' '}
              <span className="text-green-400">${earnings.ads.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-gray-400">Gifts:</span>{' '}
              <span className="text-yellow-400">${earnings.gifts.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-gray-400">Donations:</span>{' '}
              <span className="text-purple-400">${earnings.donations.toFixed(2)}</span>
            </div>
          </div>
          <div className="mt-1 text-sm">
            <span className="text-gray-400">Total:</span>{' '}
            <span className="text-green-400 font-bold">${earnings.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

