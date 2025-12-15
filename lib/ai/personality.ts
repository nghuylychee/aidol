import type { Personality } from '@/store/types';

export interface PersonalitySeed {
  name: string;
  archetype: string;
  catchphrase: string;
  traits: string[];
  taboos: string[];
}

// This will be replaced with AI generation in the future
export const generatePersonality = async (): Promise<PersonalitySeed> => {
  // Mock implementation - returns a random personality
  const archetypes = [
    'Tsundere gamer',
    'Soft healer',
    'Luxury queen',
    'Chaos gremlin',
    'Cool idol',
    'Cute kawaii',
  ];

  const traits = [
    'wholesome',
    'savage',
    'flirty',
    'nerdy',
    'anxious',
    'confident',
    'playful',
    'mysterious',
  ];

  const catchphrases = ['Nya~', 'UwU', 'Let\'s go!', 'Yay!', 'Hmm...', 'Ehehe~'];

  const randomArchetype = archetypes[Math.floor(Math.random() * archetypes.length)];
  const randomTraits = traits
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const randomCatchphrase = catchphrases[Math.floor(Math.random() * catchphrases.length)];

  return {
    name: 'AIdol',
    archetype: randomArchetype,
    catchphrase: randomCatchphrase,
    traits: randomTraits,
    taboos: ['politics', 'swearing'],
  };
};

// Future: Replace with AI API call
export const generatePersonalityWithAI = async (prompt?: string): Promise<PersonalitySeed> => {
  // TODO: Call AI API to generate personality based on prompt
  // For now, fall back to mock
  return generatePersonality();
};

