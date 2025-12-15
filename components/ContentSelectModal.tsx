'use client';

import { useGameStore } from '@/store/gameStore';
import { contentCards, getUnlockedContent } from '@/data/content';
import Modal from './ui/Modal';
import { startTickLoop } from '@/lib/tickEngine';

interface ContentSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContentSelectModal({ isOpen, onClose }: ContentSelectModalProps) {
  const fame = useGameStore((state) => state.stats.fame);
  const stamina = useGameStore((state) => state.stats.stamina);
  const unlockedContent = useGameStore((state) => state.unlockedContent);
  const startLive = useGameStore((state) => state.startLive);
  const isLive = useGameStore((state) => state.liveState.isLive);

  const unlocked = getUnlockedContent(fame);

  const handleSelectContent = (content: typeof contentCards[0]) => {
    if (isLive) return;
    if (!unlockedContent.includes(content.id)) return;
    if (stamina < content.staminaCost) {
      alert('Not enough stamina!');
      return;
    }

    startLive(content);
    startTickLoop();
    onClose();
  };

  const isLocked = (contentId: string) => !unlockedContent.includes(contentId);
  const canAffordStamina = (cost: number) => stamina >= cost;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Choose Content">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contentCards.map((content) => {
          const locked = isLocked(content.id);
          const canAfford = canAffordStamina(content.staminaCost);
          const isUnlocked = unlocked.some((c) => c.id === content.id);

          return (
            <div
              key={content.id}
              className={`border-2 rounded-lg p-4 ${
                locked || !isUnlocked
                  ? 'border-gray-800 bg-gray-900 opacity-60'
                  : canAfford
                  ? 'border-blue-600 bg-gray-800 hover:border-blue-500 cursor-pointer'
                  : 'border-red-600 bg-gray-800 opacity-80'
              }`}
              onClick={() => {
                if (!locked && isUnlocked && canAfford) {
                  handleSelectContent(content);
                }
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-bold">{content.name}</h3>
                {locked || !isUnlocked ? (
                  <span className="text-xs text-gray-500">
                    Requires {content.unlockFame} fame
                  </span>
                ) : null}
              </div>

              {!isUnlocked && (
                <div className="text-sm text-gray-500 mb-2">
                  Unlock at {content.unlockFame} fame
                </div>
              )}

              {isUnlocked && (
                <>
                  <div className="text-xs text-gray-300 space-y-1 mb-3">
                    <div className="flex justify-between">
                      <span>View Rate:</span>
                      <span className="text-green-400">+{content.viewRate}/tick</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Gift Rate:</span>
                      <span className="text-yellow-400">+{content.giftRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Donation Rate:</span>
                      <span className="text-purple-400">+{content.donateRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Reputation:</span>
                      <span
                        className={
                          content.repDelta >= 0 ? 'text-blue-400' : 'text-red-400'
                        }
                      >
                        {content.repDelta >= 0 ? '+' : ''}
                        {content.repDelta.toFixed(2)}/tick
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Stamina Cost:</span>
                      <span className="text-red-400">-{content.staminaCost}/tick</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Risk:</span>
                      <span className="text-orange-400">
                        {(content.risk * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  <button
                    disabled={!canAfford || locked}
                    className={`w-full py-2 rounded ${
                      canAfford && !locked
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {!canAfford
                      ? `Need ${content.staminaCost.toFixed(1)} stamina`
                      : locked
                      ? 'Locked'
                      : 'Start Live'}
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </Modal>
  );
}

