'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { gearItems, getGearBySlot } from '@/data/gear';
import type { GearSlot, Rarity } from '@/store/types';
import Modal from './ui/Modal';

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const rarityColors: Record<Rarity, string> = {
  common: 'text-gray-400',
  rare: 'text-blue-400',
  epic: 'text-purple-400',
  legendary: 'text-yellow-400',
};

export default function ShopModal({ isOpen, onClose }: ShopModalProps) {
  const [selectedSlot, setSelectedSlot] = useState<GearSlot | 'all'>('all');
  const cash = useGameStore((state) => state.stats.cash);
  const buyGear = useGameStore((state) => state.buyGear);

  const slots: (GearSlot | 'all')[] = [
    'all',
    'mic',
    'camera',
    'lighting',
    'outfit',
    'pc',
    'decor',
  ];

  const filteredGear =
    selectedSlot === 'all'
      ? gearItems
      : getGearBySlot(selectedSlot);

  const handlePurchase = (gear: typeof gearItems[0]) => {
    if (cash >= gear.price) {
      buyGear(gear);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Shop">
      <div className="flex flex-col gap-4">
        <div className="flex gap-2 flex-wrap">
          {slots.map((slot) => (
            <button
              key={slot}
              onClick={() => setSelectedSlot(slot)}
              className={`px-4 py-2 rounded ${
                selectedSlot === slot
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {slot === 'all' ? 'All' : slot.charAt(0).toUpperCase() + slot.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
          {filteredGear.map((gear) => {
            const canAfford = cash >= gear.price;
            return (
              <div
                key={gear.id}
                className={`border-2 rounded-lg p-4 ${
                  canAfford
                    ? 'border-gray-600 bg-gray-700'
                    : 'border-gray-800 bg-gray-800 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className={`font-bold ${rarityColors[gear.rarity]}`}>
                      {gear.name}
                    </h3>
                    <p className="text-xs text-gray-400 capitalize">{gear.rarity}</p>
                  </div>
                  <span className="text-green-400 font-bold">${gear.price}</span>
                </div>
                <div className="text-xs text-gray-300 space-y-1 mb-3">
                  {gear.stats.viewBonus > 0 && (
                    <div>View Bonus: +{gear.stats.viewBonus}%</div>
                  )}
                  {gear.stats.giftRate > 0 && (
                    <div>Gift Rate: +{gear.stats.giftRate}%</div>
                  )}
                  {gear.stats.donationRate > 0 && (
                    <div>Donation Rate: +{gear.stats.donationRate}%</div>
                  )}
                  {gear.stats.staminaReduction > 0 && (
                    <div>Stamina Reduction: -{gear.stats.staminaReduction}%</div>
                  )}
                </div>
                <button
                  onClick={() => handlePurchase(gear)}
                  disabled={!canAfford}
                  className={`w-full py-2 rounded ${
                    canAfford
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {canAfford ? 'Buy & Equip' : 'Insufficient Funds'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}

