import type { Personality, GearItem } from '@/store/types';

export interface ImageGenerationOptions {
  personality: Personality;
  outfit?: GearItem;
  expression?: 'happy' | 'neutral' | 'excited' | 'tired';
  background?: string;
}

// Mock image paths - will be replaced with AI-generated images
const placeholderImages: Record<string, string> = {
  default: '/placeholder-idol.png',
  cute: '/placeholder-idol-cute.png',
  cool: '/placeholder-idol-cool.png',
  sexy: '/placeholder-idol-sexy.png',
  gamer: '/placeholder-idol-gamer.png',
  luxury: '/placeholder-idol-luxury.png',
};

// Generate idol image based on personality and outfit
export const generateIdolImage = async (
  options: ImageGenerationOptions
): Promise<string> => {
  // Determine theme from outfit or personality
  let theme = 'default';
  
  if (options.outfit) {
    theme = options.outfit.theme;
  } else {
    // Infer theme from personality archetype
    const archetype = options.personality.archetype.toLowerCase();
    if (archetype.includes('cute') || archetype.includes('kawaii')) {
      theme = 'cute';
    } else if (archetype.includes('cool')) {
      theme = 'cool';
    } else if (archetype.includes('luxury') || archetype.includes('queen')) {
      theme = 'luxury';
    } else if (archetype.includes('gamer')) {
      theme = 'gamer';
    }
  }

  // Return placeholder for now
  return placeholderImages[theme] || placeholderImages.default;
};

// Generate outfit image
export const generateOutfitImage = async (
  personality: Personality,
  outfit: GearItem
): Promise<string> => {
  // Future: Generate image of idol wearing the outfit
  return generateIdolImage({
    personality,
    outfit,
  });
};

// Generate avatar image
export const generateAvatarImage = async (
  personality: Personality
): Promise<string> => {
  return generateIdolImage({
    personality,
    expression: 'happy',
  });
};

// Future: Replace with AI API call
export const generateIdolImageWithAI = async (
  options: ImageGenerationOptions
): Promise<string> => {
  // TODO: Call AI image generation API
  // Example: DALL-E, Stable Diffusion, Midjourney, etc.
  // For now, fall back to placeholder
  return generateIdolImage(options);
};

