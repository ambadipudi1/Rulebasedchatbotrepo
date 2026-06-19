import { useState } from 'react';
import { ChevronDown, Sparkles, HelpCircle, AlertCircle, User } from 'lucide-react';
import type { ChatMessage } from '../types/chat';

interface Props {
  message: ChatMessage;
}

const confidenceConfig = {
  high: {
    label: 'Strong match',
    Icon: HelpCircle,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  medium: {
    label: 'Close match',
    Icon: Sparkles,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
  },
  low: {
    label: 'Best guess',
    Icon: AlertCircle,
    color: 'text-zinc-500',
    bg: 'bg-zinc-100',
    border: 'border-zinc-200',
  },
} as const;

export function MessageBubble({ message }: Props) {
  const isUser = message.sender === 'user';
  const [showMeta, setShowMeta] = useState(false);

  if (isUser) {
    return (
      <div className="flex justify-end animate-bubble-in">
        <div className="flex items-start gap-2.5 max-w-[80%] flex-row-reverse">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-md">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-2xl rounded-tr-md px-4 py-2.5 shadow-md">
            <p className="text-sm leading-relaxed">{message.text}</p>
          </div>
        </div>
      </div>
    );
  }

  const conf = message.confidence;
  const cfg = conf ? confidenceConfig[conf] : undefined;

  return (
    <div className="flex justify-start animate-bubble-in">
      <div className="flex items-start gap-2.5 max-w-[85%]">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center shadow-md animate-glow">
          <HelpCircle className="w-4 h-4 text-white" />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="bg-white border border-zinc-200 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
            <p className="text-sm leading-relaxed text-zinc-800 whitespace-pre-line">
              {message.text}
            </p>
          </div>

          {message.faq && cfg && (
            <button
              onClick={() => setShowMeta((s) => !s)}
              className="self-start flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors hover:bg-zinc-50"
            >
              <cfg.Icon className={`w-3.5 h-3.5 ${cfg.color}`} />
              <span className="text-zinc-600">{cfg.label}</span>
              {typeof message.score === 'number' && (
                <span className="text-zinc-400">
                  · {(message.score * 100).toFixed(0)}%
                </span>
              )}
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 transition-transform ${
                  showMeta ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}

          {showMeta && message.faq && (
            <div className={`text-xs rounded-xl border ${cfg?.bg ?? ''} ${cfg?.border ?? ''} px-3 py-2 animate-fade-in`}>
              <p className="text-zinc-700">
                <span className="font-semibold">Matched FAQ:</span>{' '}
                <span className="italic">"{message.faq.question}"</span>
              </p>
              <p className="text-zinc-500 mt-0.5">
                Category: {message.faq.category}
              </p>
              {typeof message.score === 'number' && (
                <p className="text-zinc-500 mt-0.5">
                  Cosine similarity: {message.score.toFixed(3)}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
