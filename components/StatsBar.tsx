'use client';

import { useGameStore } from '@/store/gameStore';
import { useEffect, useState } from 'react';

interface StatDisplayProps {
  label: string;
  value: number;
  color: string;
  icon: string;
  warning?: boolean;
}

const StatDisplay = ({ label, value, color, icon, warning }: StatDisplayProps) => {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    // Animate number changes
    const diff = value - displayValue;
    if (Math.abs(diff) > 0.01) {
      const step = diff / 10;
      const timer = setInterval(() => {
        setDisplayValue((prev) => {
          const newVal = prev + step;
          if (Math.abs(value - newVal) < 0.01) {
            return value;
          }
          return newVal;
        });
      }, 16); // ~60fps

      return () => clearInterval(timer);
    }
  }, [value, displayValue]);

  const formatValue = (val: number): string => {
    if (label === 'Cash') {
      return `$${val.toFixed(0)}`;
    }
    if (label === 'Fame') {
      return val.toFixed(0);
    }
    if (label === 'Stamina' || label === 'Reputation') {
      return `${Math.round(val)}%`;
    }
    return val.toFixed(0);
  };

  const borderColorClass = warning
    ? 'border-red-500'
    : color === 'purple'
    ? 'border-purple-500'
    : color === 'green'
    ? 'border-green-500'
    : color === 'yellow'
    ? 'border-yellow-500'
    : 'border-blue-500';

  const textColorClass = warning
    ? 'text-red-400'
    : color === 'purple'
    ? 'text-purple-400'
    : color === 'green'
    ? 'text-green-400'
    : color === 'yellow'
    ? 'text-yellow-400'
    : 'text-blue-400';

  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 border-2 ${borderColorClass}`}>
      <span className="text-2xl">{icon}</span>
      <div className="flex flex-col">
        <span className="text-xs text-gray-400">{label}</span>
        <span className={`text-lg font-bold ${textColorClass}`}>
          {formatValue(displayValue)}
        </span>
      </div>
    </div>
  );
};

export default function StatsBar() {
  const stats = useGameStore((state) => state.stats);

  return (
    <div className="w-full bg-gray-900 p-4 rounded-lg mb-4">
      <div className="flex flex-wrap gap-4 justify-center">
        <StatDisplay
          label="Fame"
          value={stats.fame}
          color="purple"
          icon="⭐"
        />
        <StatDisplay
          label="Cash"
          value={stats.cash}
          color="green"
          icon="💰"
        />
        <StatDisplay
          label="Stamina"
          value={stats.stamina}
          color="yellow"
          icon="⚡"
          warning={stats.stamina < 20}
        />
        <StatDisplay
          label="Reputation"
          value={stats.reputation}
          color="blue"
          icon="✨"
          warning={stats.reputation < 20}
        />
      </div>
    </div>
  );
}

