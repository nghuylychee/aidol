import type { Personality } from '@/store/types';

export interface ChatMessage {
  username: string;
  message: string;
  isGift?: boolean;
  giftType?: string;
  giftValue?: number;
}

// Mock chat templates based on personality
const chatTemplates = {
  wholesome: [
    'You\'re so cute!',
    'I love your streams!',
    'Keep up the great work!',
    'You make my day better!',
  ],
  savage: [
    'LOL that was savage',
    'You tell them!',
    'No mercy!',
    'That\'s the spirit!',
  ],
  flirty: [
    'You\'re so charming~',
    'My heart is racing!',
    'You\'re too cute!',
    'I can\'t handle this!',
  ],
  nerdy: [
    'That\'s so interesting!',
    'Can you explain more?',
    'I love the details!',
    'This is fascinating!',
  ],
  anxious: [
    'Are you okay?',
    'Take care of yourself!',
    'Don\'t push too hard!',
    'We support you!',
  ],
  default: [
    'Nice!',
    'Cool!',
    'Awesome!',
    'Great stream!',
    'Love it!',
  ],
};

const usernames = [
  'Fan123',
  'IdolLover',
  'StreamWatcher',
  'Viewer99',
  'Supporter',
  'Fanatic',
  'LoyalFan',
  'NewViewer',
  'Regular',
  'SuperFan',
];

// Generate a chat message based on personality and context
export const generateChatMessage = (
  personality: Personality,
  viewers: number,
  context?: {
    eventType?: string;
    isGift?: boolean;
  }
): ChatMessage => {
  // Determine message type based on context
  if (context?.isGift) {
    const giftTypes = ['rose', 'heart', 'rocket', 'star', 'diamond'];
    const giftType = giftTypes[Math.floor(Math.random() * giftTypes.length)];
    const giftValue = 10 + Math.random() * 50;

    return {
      username: usernames[Math.floor(Math.random() * usernames.length)],
      message: `Sent a ${giftType}!`,
      isGift: true,
      giftType,
      giftValue: Math.round(giftValue),
    };
  }

  // Select template based on personality traits
  let templates: string[] = chatTemplates.default;
  for (const trait of personality.traits) {
    if (trait in chatTemplates) {
      templates = [...templates, ...chatTemplates[trait as keyof typeof chatTemplates]];
    }
  }

  const message = templates[Math.floor(Math.random() * templates.length)];
  const username = usernames[Math.floor(Math.random() * usernames.length)];

  // Add personality catchphrase occasionally
  if (Math.random() < 0.1) {
    return {
      username,
      message: `${personality.catchphrase} ${message}`,
    };
  }

  return {
    username,
    message,
  };
};

// Generate multiple chat messages (for chat feed)
export const generateChatMessages = (
  personality: Personality,
  viewers: number,
  count: number = 5
): ChatMessage[] => {
  const messages: ChatMessage[] = [];
  const giftChance = Math.min(0.2, viewers / 1000); // Higher viewers = more gifts

  for (let i = 0; i < count; i++) {
    const isGift = Math.random() < giftChance;
    messages.push(
      generateChatMessage(personality, viewers, {
        isGift,
      })
    );
  }

  return messages;
};

// Future: Replace with AI API call
export const generateChatMessageWithAI = async (
  personality: Personality,
  viewers: number,
  context?: { eventType?: string; isGift?: boolean }
): Promise<ChatMessage> => {
  // TODO: Call AI API to generate contextual chat message
  // For now, fall back to mock
  return generateChatMessage(personality, viewers, context);
};

