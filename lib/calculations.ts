import type { ContentCard, EquippedGear, GearItem } from '@/store/types';

export interface GearBonuses {
  viewBonus: number; // total percentage
  giftRate: number; // total percentage
  donationRate: number; // total percentage
  staminaReduction: number; // total percentage reduction
}

export interface Earnings {
  ads: number;
  gifts: number;
  donations: number;
  total: number;
}

// Aggregate all gear stats
export const applyGearBonuses = (equippedGear: EquippedGear): GearBonuses => {
  const bonuses: GearBonuses = {
    viewBonus: 0,
    giftRate: 0,
    donationRate: 0,
    staminaReduction: 0,
  };

  Object.values(equippedGear).forEach((gear) => {
    if (gear) {
      bonuses.viewBonus += gear.stats.viewBonus;
      bonuses.giftRate += gear.stats.giftRate;
      bonuses.donationRate += gear.stats.donationRate;
      bonuses.staminaReduction += gear.stats.staminaReduction;
    }
  });

  // Apply set bonuses if multiple items share the same theme
  const themeCounts: Record<string, number> = {};
  Object.values(equippedGear).forEach((gear) => {
    if (gear) {
      themeCounts[gear.theme] = (themeCounts[gear.theme] || 0) + 1;
    }
  });

  // Set bonus: 2 items = 5% bonus, 3+ items = 10% bonus
  Object.entries(themeCounts).forEach(([theme, count]) => {
    if (count >= 3) {
      bonuses.viewBonus += 10;
      bonuses.giftRate += 10;
      bonuses.donationRate += 10;
    } else if (count >= 2) {
      bonuses.viewBonus += 5;
      bonuses.giftRate += 5;
      bonuses.donationRate += 5;
    }
  });

  return bonuses;
};

// Calculate viewer growth per tick
export const calculateViewerGrowth = (
  baseViewers: number,
  content: ContentCard,
  gearBonuses: GearBonuses,
  stamina: number
): number => {
  // Base growth from content
  let growth = content.viewRate;

  // Apply gear bonuses (percentage of base)
  growth *= 1 + gearBonuses.viewBonus / 100;

  // Stamina affects performance (low stamina = fewer viewers)
  const staminaMultiplier = Math.max(0.5, stamina / 100);
  growth *= staminaMultiplier;

  // Add some randomness (±20%)
  const randomFactor = 0.8 + Math.random() * 0.4;
  growth *= randomFactor;

  return Math.round(growth);
};

// Calculate earnings per tick
export const calculateEarnings = (
  viewers: number,
  content: ContentCard,
  gearBonuses: GearBonuses,
  reputation: number
): Earnings => {
  // Ads revenue: based on viewers
  const adsRate = 0.1; // $0.10 per viewer per tick
  const ads = viewers * adsRate;

  // Gifts: based on viewers, content gift rate, gear bonuses, and reputation
  const baseGiftRate = content.giftRate;
  const totalGiftRate = baseGiftRate + gearBonuses.giftRate;
  const reputationBonus = reputation / 10; // higher rep = more gifts
  const giftChance = Math.min(0.3, (totalGiftRate + reputationBonus) / 100);
  
  let gifts = 0;
  if (Math.random() < giftChance) {
    // Gift value scales with viewers
    const giftValue = 10 + viewers * 0.5;
    gifts = giftValue * (1 + totalGiftRate / 100);
  }

  // Donations: based on viewers, content donate rate, gear bonuses, fame, and reputation
  const baseDonateRate = content.donateRate;
  const totalDonateRate = baseDonateRate + gearBonuses.donationRate;
  const reputationMultiplier = 1 + reputation / 50; // higher rep = more donations
  const donateChance = Math.min(0.2, (totalDonateRate / 100) * reputationMultiplier);
  
  let donations = 0;
  if (Math.random() < donateChance) {
    // Donation value scales with viewers and reputation
    const donationValue = 50 + viewers * 2 + reputation * 5;
    donations = donationValue * (1 + totalDonateRate / 100);
  }

  return {
    ads: Math.round(ads * 100) / 100,
    gifts: Math.round(gifts * 100) / 100,
    donations: Math.round(donations * 100) / 100,
    total: Math.round((ads + gifts + donations) * 100) / 100,
  };
};

// Calculate stamina drain per tick
export const calculateStaminaDrain = (
  content: ContentCard,
  gearBonuses: GearBonuses
): number => {
  let drain = content.staminaCost;

  // Apply gear reduction
  drain *= 1 - gearBonuses.staminaReduction / 100;

  // Minimum drain
  return Math.max(0.1, drain);
};

// Check if player should experience burnout
export const checkBurnout = (stamina: number): boolean => {
  return stamina < 10;
};

// Calculate stamina restoration rate (per second when resting)
export const calculateStaminaRestore = (): number => {
  return 0.5; // 0.5 stamina per second when resting
};

