export type EventType =
  | 'chat_spam'
  | 'gift_spike'
  | 'drama'
  | 'brand_deal'
  | 'anti_fan'
  | 'collab'
  | 'milestone'
  | 'burnout';

export interface GameEvent {
  type: EventType;
  name: string;
  description: string;
  effects: {
    viewers?: number; // absolute change
    cash?: number;
    fame?: number;
    reputation?: number;
    stamina?: number;
  };
  probability: number; // 0-1, base probability per tick
}

export const gameEvents: GameEvent[] = [
  {
    type: 'chat_spam',
    name: 'Chat Spam!',
    description: 'Viewers are spamming the chat!',
    effects: { viewers: 50 },
    probability: 0.1,
  },
  {
    type: 'gift_spike',
    name: 'Gift Storm!',
    description: 'Fans are sending lots of gifts!',
    effects: { cash: 200 },
    probability: 0.08,
  },
  {
    type: 'drama',
    name: 'Drama Alert',
    description: 'Something controversial happened...',
    effects: { reputation: -5, viewers: 20 }, // drama attracts viewers but hurts rep
    probability: 0.05, // base, will be modified by content risk
  },
  {
    type: 'brand_deal',
    name: 'Brand Deal!',
    description: 'A brand wants to sponsor you!',
    effects: { cash: 500, fame: 10 },
    probability: 0.03,
  },
  {
    type: 'anti_fan',
    name: 'Anti-fan Attack',
    description: 'Haters are causing trouble...',
    effects: { reputation: -3, viewers: -10 },
    probability: 0.04,
  },
  {
    type: 'collab',
    name: 'Collab Opportunity',
    description: 'Another streamer wants to collab!',
    effects: { fame: 15, viewers: 30 },
    probability: 0.02,
  },
  {
    type: 'milestone',
    name: 'Milestone Reached!',
    description: 'You hit a viewer milestone!',
    effects: { fame: 20, cash: 300 },
    probability: 0.01,
  },
  {
    type: 'burnout',
    name: 'Burnout Warning',
    description: 'You are exhausted!',
    effects: { stamina: -20, reputation: -2, viewers: -30 },
    probability: 0.0, // only triggered when stamina is very low
  },
];

// Helper function to roll for events
export const rollEvent = (
  contentRisk: number,
  reputation: number,
  stamina: number
): GameEvent | null => {
  // Check for burnout first
  if (stamina < 20) {
    const burnoutEvent = gameEvents.find((e) => e.type === 'burnout');
    if (burnoutEvent && Math.random() < 0.3) {
      return burnoutEvent;
    }
  }

  // Roll for other events
  for (const event of gameEvents) {
    if (event.type === 'burnout') continue;

    let probability = event.probability;

    // Modify probability based on content risk
    if (event.type === 'drama' || event.type === 'anti_fan') {
      probability *= (1 + contentRisk); // higher risk content = more drama
    }

    // Modify probability based on reputation
    if (event.type === 'brand_deal' || event.type === 'collab') {
      probability *= (1 + reputation / 100); // higher rep = more opportunities
    }

    if (Math.random() < probability) {
      return event;
    }
  }

  return null;
};

// Helper function to get event by type
export const getEventByType = (type: EventType): GameEvent | undefined => {
  return gameEvents.find((event) => event.type === type);
};

