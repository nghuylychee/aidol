'use client';

import { useGameStore } from '@/store/gameStore';
import { generateChatMessages, type ChatMessage } from '@/lib/ai/chatGenerator';
import { useEffect, useState, useRef } from 'react';

export default function ChatPanel() {
  const viewers = useGameStore((state) => state.liveState.viewers);
  const isLive = useGameStore((state) => state.liveState.isLive);
  const personality = useGameStore((state) => state.personality);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLive) {
      setMessages([]);
      return;
    }

    // Generate initial messages
    const initialMessages = generateChatMessages(personality, viewers, 10);
    setMessages(initialMessages);

    // Add new messages periodically
    const interval = setInterval(() => {
      const newMessages = generateChatMessages(personality, viewers, 2);
      setMessages((prev) => {
        const updated = [...prev, ...newMessages];
        // Keep only last 50 messages
        return updated.slice(-50);
      });
    }, 2000); // New messages every 2 seconds

    return () => clearInterval(interval);
  }, [isLive, viewers, personality]);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="w-full h-full bg-gray-900 rounded-lg p-4 flex flex-col min-h-[400px]">
      <div className="text-sm font-bold mb-2 text-gray-300">
        Chat ({viewers.toFixed(0)} viewers)
      </div>
      <div className="flex-1 overflow-y-auto space-y-2 min-h-0">
        {messages.length === 0 ? (
          <div className="text-gray-500 text-center py-8">
            {isLive ? 'Waiting for chat messages...' : 'Start a live to see chat!'}
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`text-sm ${
                msg.isGift ? 'text-yellow-400 font-bold' : 'text-gray-300'
              }`}
            >
              <span className="font-semibold text-blue-400">{msg.username}:</span>{' '}
              {msg.message}
              {msg.isGift && msg.giftValue && (
                <span className="ml-2 text-yellow-300">+${msg.giftValue.toFixed(0)}</span>
              )}
            </div>
          ))
        )}
        <div ref={chatEndRef} />
      </div>
    </div>
  );
}

