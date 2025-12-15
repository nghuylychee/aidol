# AIdol - Livestream Tycoon

An idle incremental game where you manage an AI idol's livestream career. Build your audience, earn money, upgrade your gear, and unlock new content types.

## Features

- **Core Game Loop**: Choose content → Start live → Earn money → Buy gear → Repeat
- **4 Main Stats**: Fame, Cash, Stamina, Reputation
- **Gear System**: 6 equipment slots (Mic, Camera, Lighting, Outfit, PC, Decor) with rarity and set bonuses
- **Content System**: 6 different content types with unique trade-offs
- **Tick Engine**: 500ms game ticks with viewer growth, earnings, and random events
- **Offline Progress**: Continue earning when you're away
- **AI Stub Structure**: Ready for future AI integration

## Tech Stack

- Next.js 14+ with TypeScript
- Zustand for state management
- Tailwind CSS for styling
- localStorage for persistence

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Gameplay

1. **Start**: You begin with 1000 cash and basic content unlocked
2. **Choose Content**: Select a content type for your livestream (each has different stats)
3. **Start Live**: Your livestream runs automatically, earning money and gaining viewers
4. **Buy Gear**: Use your earnings to purchase equipment that boosts your performance
5. **Manage Stats**: Watch your stamina and reputation - low stamina can cause burnout!
6. **Unlock Content**: Gain fame to unlock new content types with better rewards

## Future Enhancements

- AI-generated personality and chat messages
- AI-generated idol images and outfits
- More content types and gear items
- Achievements and milestones
- Social features

