import type { GearItem } from '@/store/types';

export const gearItems: GearItem[] = [
  // Mic items
  {
    id: 'mic_basic',
    name: 'Basic USB Mic',
    slot: 'mic',
    rarity: 'common',
    stats: { viewBonus: 0, giftRate: 0, donationRate: 5, staminaReduction: 0 },
    price: 500,
    theme: 'gamer',
  },
  {
    id: 'mic_pro',
    name: 'Professional Condenser Mic',
    slot: 'mic',
    rarity: 'rare',
    stats: { viewBonus: 0, giftRate: 0, donationRate: 15, staminaReduction: 5 },
    price: 2000,
    theme: 'cool',
  },
  {
    id: 'mic_streaming',
    name: 'Streaming Studio Mic',
    slot: 'mic',
    rarity: 'epic',
    stats: { viewBonus: 5, giftRate: 0, donationRate: 25, staminaReduction: 10 },
    price: 5000,
    theme: 'luxury',
  },
  {
    id: 'mic_legendary',
    name: 'Golden Idol Mic',
    slot: 'mic',
    rarity: 'legendary',
    stats: { viewBonus: 10, giftRate: 10, donationRate: 40, staminaReduction: 15 },
    price: 15000,
    theme: 'luxury',
  },

  // Camera items
  {
    id: 'camera_webcam',
    name: 'HD Webcam',
    slot: 'camera',
    rarity: 'common',
    stats: { viewBonus: 10, giftRate: 0, donationRate: 0, staminaReduction: 0 },
    price: 800,
    theme: 'gamer',
  },
  {
    id: 'camera_dslr',
    name: 'DSLR Camera',
    slot: 'camera',
    rarity: 'rare',
    stats: { viewBonus: 25, giftRate: 5, donationRate: 0, staminaReduction: 0 },
    price: 3000,
    theme: 'cool',
  },
  {
    id: 'camera_4k',
    name: '4K Streaming Camera',
    slot: 'camera',
    rarity: 'epic',
    stats: { viewBonus: 40, giftRate: 10, donationRate: 5, staminaReduction: 5 },
    price: 8000,
    theme: 'luxury',
  },
  {
    id: 'camera_legendary',
    name: 'Cinematic Pro Camera',
    slot: 'camera',
    rarity: 'legendary',
    stats: { viewBonus: 60, giftRate: 15, donationRate: 10, staminaReduction: 10 },
    price: 20000,
    theme: 'luxury',
  },

  // Lighting items
  {
    id: 'lighting_ring',
    name: 'Ring Light',
    slot: 'lighting',
    rarity: 'common',
    stats: { viewBonus: 5, giftRate: 10, donationRate: 0, staminaReduction: 0 },
    price: 600,
    theme: 'cute',
  },
  {
    id: 'lighting_studio',
    name: 'Studio Lighting Kit',
    slot: 'lighting',
    rarity: 'rare',
    stats: { viewBonus: 10, giftRate: 20, donationRate: 0, staminaReduction: 0 },
    price: 2500,
    theme: 'cool',
  },
  {
    id: 'lighting_rgb',
    name: 'RGB Mood Lighting',
    slot: 'lighting',
    rarity: 'epic',
    stats: { viewBonus: 15, giftRate: 35, donationRate: 5, staminaReduction: 5 },
    price: 6000,
    theme: 'gamer',
  },
  {
    id: 'lighting_legendary',
    name: 'Divine Aura Lights',
    slot: 'lighting',
    rarity: 'legendary',
    stats: { viewBonus: 20, giftRate: 50, donationRate: 10, staminaReduction: 10 },
    price: 18000,
    theme: 'luxury',
  },

  // Outfit items
  {
    id: 'outfit_casual',
    name: 'Casual Outfit',
    slot: 'outfit',
    rarity: 'common',
    stats: { viewBonus: 0, giftRate: 0, donationRate: 0, staminaReduction: 0 },
    price: 400,
    theme: 'cute',
  },
  {
    id: 'outfit_stylish',
    name: 'Stylish Outfit',
    slot: 'outfit',
    rarity: 'rare',
    stats: { viewBonus: 5, giftRate: 10, donationRate: 5, staminaReduction: 0 },
    price: 2000,
    theme: 'cool',
  },
  {
    id: 'outfit_glamour',
    name: 'Glamour Outfit',
    slot: 'outfit',
    rarity: 'epic',
    stats: { viewBonus: 10, giftRate: 15, donationRate: 10, staminaReduction: 5 },
    price: 5000,
    theme: 'sexy',
  },
  {
    id: 'outfit_legendary',
    name: 'Idol Master Outfit',
    slot: 'outfit',
    rarity: 'legendary',
    stats: { viewBonus: 15, giftRate: 25, donationRate: 20, staminaReduction: 10 },
    price: 15000,
    theme: 'luxury',
  },

  // PC/Encoder items
  {
    id: 'pc_basic',
    name: 'Basic Streaming PC',
    slot: 'pc',
    rarity: 'common',
    stats: { viewBonus: 0, giftRate: 0, donationRate: 0, staminaReduction: 5 },
    price: 1000,
    theme: 'gamer',
  },
  {
    id: 'pc_gaming',
    name: 'Gaming PC',
    slot: 'pc',
    rarity: 'rare',
    stats: { viewBonus: 5, giftRate: 5, donationRate: 0, staminaReduction: 10 },
    price: 4000,
    theme: 'gamer',
  },
  {
    id: 'pc_pro',
    name: 'Professional Streaming Rig',
    slot: 'pc',
    rarity: 'epic',
    stats: { viewBonus: 10, giftRate: 10, donationRate: 5, staminaReduction: 15 },
    price: 10000,
    theme: 'luxury',
  },
  {
    id: 'pc_legendary',
    name: 'Ultimate Streaming Beast',
    slot: 'pc',
    rarity: 'legendary',
    stats: { viewBonus: 15, giftRate: 15, donationRate: 10, staminaReduction: 25 },
    price: 25000,
    theme: 'luxury',
  },

  // Room Decor items
  {
    id: 'decor_minimal',
    name: 'Minimal Setup',
    slot: 'decor',
    rarity: 'common',
    stats: { viewBonus: 0, giftRate: 5, donationRate: 0, staminaReduction: 0 },
    price: 500,
    theme: 'cute',
  },
  {
    id: 'decor_themed',
    name: 'Themed Room',
    slot: 'decor',
    rarity: 'rare',
    stats: { viewBonus: 5, giftRate: 10, donationRate: 5, staminaReduction: 0 },
    price: 2000,
    theme: 'cool',
  },
  {
    id: 'decor_luxury',
    name: 'Luxury Studio',
    slot: 'decor',
    rarity: 'epic',
    stats: { viewBonus: 10, giftRate: 15, donationRate: 10, staminaReduction: 5 },
    price: 6000,
    theme: 'luxury',
  },
  {
    id: 'decor_legendary',
    name: 'Idol Paradise',
    slot: 'decor',
    rarity: 'legendary',
    stats: { viewBonus: 15, giftRate: 20, donationRate: 15, staminaReduction: 10 },
    price: 20000,
    theme: 'luxury',
  },
];

// Helper function to get gear by slot
export const getGearBySlot = (slot: GearItem['slot']): GearItem[] => {
  return gearItems.filter((item) => item.slot === slot);
};

// Helper function to get gear by rarity
export const getGearByRarity = (rarity: GearItem['rarity']): GearItem[] => {
  return gearItems.filter((item) => item.rarity === rarity);
};

