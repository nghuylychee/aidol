import type { ContentCard } from '@/store/types';

export const contentCards: ContentCard[] = [
  {
    id: 'gameplay',
    name: 'Gameplay Stream',
    viewRate: 5, // base viewers per tick
    giftRate: 8, // percentage
    donateRate: 5, // percentage
    repDelta: 0.1, // reputation change per tick
    staminaCost: 0.5, // stamina drain per tick
    risk: 0.1, // low risk
    unlockFame: 0, // starting content
  },
  {
    id: 'asmr',
    name: 'ASMR Session',
    viewRate: 3,
    giftRate: 12,
    donateRate: 15,
    repDelta: 0.2,
    staminaCost: 0.3,
    risk: 0.05,
    unlockFame: 100,
  },
  {
    id: 'dance',
    name: 'Dance Trend',
    viewRate: 8,
    giftRate: 20,
    donateRate: 8,
    repDelta: 0.3,
    staminaCost: 1.2,
    risk: 0.3,
    unlockFame: 500,
  },
  {
    id: 'hot_take',
    name: 'Hot Take / Reaction',
    viewRate: 12,
    giftRate: 15,
    donateRate: 10,
    repDelta: -0.2, // can hurt reputation
    staminaCost: 0.8,
    risk: 0.5, // high risk of drama
    unlockFame: 1000,
  },
  {
    id: 'just_chatting',
    name: 'Just Chatting',
    viewRate: 4,
    giftRate: 6,
    donateRate: 8,
    repDelta: 0.15,
    staminaCost: 0.2, // very low stamina cost
    risk: 0.05,
    unlockFame: 200,
  },
  {
    id: 'singing',
    name: 'Singing Stream',
    viewRate: 6,
    giftRate: 18,
    donateRate: 12,
    repDelta: 0.25,
    staminaCost: 0.9,
    risk: 0.15,
    unlockFame: 300,
  },
];

// Helper function to get content by ID
export const getContentById = (id: string): ContentCard | undefined => {
  return contentCards.find((content) => content.id === id);
};

// Helper function to get unlocked content based on fame
export const getUnlockedContent = (fame: number): ContentCard[] => {
  return contentCards.filter((content) => content.unlockFame <= fame);
};

