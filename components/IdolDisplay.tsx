'use client';

import { useGameStore } from '@/store/gameStore';
import { useEffect, useState } from 'react';

export default function IdolDisplay() {
  const isLive = useGameStore((state) => state.liveState.isLive);
  const personality = useGameStore((state) => state.personality);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isLive) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isLive]);

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div
        className={`relative w-64 h-64 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center transition-transform duration-300 ${
          isAnimating ? 'scale-110' : 'scale-100'
        } ${isLive ? 'animate-pulse' : ''}`}
      >
        {/* Placeholder for idol image */}
        <div className="text-6xl">🎤</div>
        {isLive && (
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-ping" />
        )}
      </div>
      <div className="mt-4 text-center">
        <h2 className="text-2xl font-bold">{personality.name}</h2>
        <p className="text-sm text-gray-400">{personality.archetype}</p>
        {isLive && (
          <p className="text-green-400 text-sm mt-2">● LIVE</p>
        )}
      </div>
    </div>
  );
}

