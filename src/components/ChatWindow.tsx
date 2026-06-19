import { useState, useEffect, useRef, useCallback } from 'react';
import { Smartphone, Trash2, MessageCircle } from 'lucide-react';
import type { ChatMessage } from '../types/chat';
import { findBestMatch, suggestedQuestions } from '../lib/matcher';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { ChatInput } from './ChatInput';

let messageIdCounter = 0;
const nextId = () => ++messageIdCounter;

const WELCOME: ChatMessage = {
  id: nextId(),
  sender: 'bot',
  text:
    "Hi! I'm your mobile phone FAQ assistant. Ask me anything about battery life, cameras, storage, 5G, software updates, water resistance, and more.",
  timestamp: Date.now(),
};

const FALLBACKS = [
  "I couldn't find a close match for that. Could you rephrase it? Try asking about battery, camera, storage, 5G, or software updates.",
  "Hmm, I'm not confident I have the right answer for that. Try using keywords like \"battery\", \"camera\", \"slow\", \"storage\", or \"water\".",
];

export function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fallbackIdx = useRef(0);

  const suggestions = suggestedQuestions(6);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const handleSubmit = useCallback(() => {
    const query = input.trim();
    if (!query || isTyping) return;

    const userMsg: ChatMessage = {
      id: nextId(),
      sender: 'user',
      text: query,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate processing latency for natural pacing.
    const delay = 600 + Math.random() * 500;
    window.setTimeout(() => {
      setMessages((prev) => {
        const result = findBestMatch(query);
        let botMsg: ChatMessage;

        if (result && result.confidence !== 'low') {
          botMsg = {
            id: nextId(),
            sender: 'bot',
            text: result.faq.answer,
            faq: result.faq,
            confidence: result.confidence,
            score: result.score,
            timestamp: Date.now(),
          };
        } else {
          const fb = FALLBACKS[fallbackIdx.current % FALLBACKS.length];
          fallbackIdx.current += 1;
          botMsg = {
            id: nextId(),
            sender: 'bot',
            text: fb,
            timestamp: Date.now(),
          };
        }

        return [...prev, botMsg];
      });
      setIsTyping(false);
    }, delay);
  }, [input, isTyping]);

  const handleSuggestion = useCallback(
    (q: string) => {
      if (isTyping) return;
      setInput(q);
      // immediately submit
      const userMsg: ChatMessage = {
        id: nextId(),
        sender: 'user',
        text: q,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsTyping(true);

      const delay = 600 + Math.random() * 500;
      setTimeout(() => {
        const result = findBestMatch(q);
        const botMsg: ChatMessage = result && result.confidence !== 'low'
          ? {
              id: nextId(),
              sender: 'bot',
              text: result.faq.answer,
              faq: result.faq,
              confidence: result.confidence,
              score: result.score,
              timestamp: Date.now(),
            }
          : {
              id: nextId(),
              sender: 'bot',
              text: FALLBACKS[0],
              timestamp: Date.now(),
            };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, delay);
    },
    [isTyping],
  );

  const handleClear = useCallback(() => {
    setMessages([{ ...WELCOME, id: nextId(), timestamp: Date.now() }]);
    fallbackIdx.current = 0;
  }, []);

  const showWelcomeOnly = messages.length === 1;

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-zinc-50 to-zinc-100">
      {/* Header */}
      <header className="flex-shrink-0 bg-white/90 backdrop-blur-md border-b border-zinc-200 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center shadow-lg">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-zinc-900 leading-tight">
                Mobile Phone FAQ Bot
              </h1>
              <p className="text-xs text-emerald-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Online · ready to help
              </p>
            </div>
          </div>
          <button
            onClick={handleClear}
            disabled={showWelcomeOnly}
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed px-3 py-1.5 rounded-lg hover:bg-zinc-100 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto scrollbar-thin px-3 sm:px-4 py-5"
      >
        <div className="max-w-3xl mx-auto space-y-4">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}

          {isTyping && <TypingIndicator />}

          {/* Quick-reply suggestions on welcome screen */}
          {showWelcomeOnly && !isTyping && (
            <div className="pt-2 animate-fade-in">
              <div className="flex items-center gap-2 mb-2.5 text-zinc-500">
                <MessageCircle className="w-4 h-4" />
                <span className="text-xs font-medium uppercase tracking-wide">
                  Try asking
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSuggestion(q)}
                    className="text-xs text-zinc-700 bg-white border border-zinc-200 rounded-full px-3 py-1.5 hover:border-primary-400 hover:text-primary-700 hover:shadow-sm active:scale-95 transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        isLoading={isTyping}
      />
    </div>
  );
}
