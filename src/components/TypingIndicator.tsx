import { HelpCircle } from 'lucide-react';

export function TypingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in">
      <div className="flex items-start gap-2.5">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center shadow-md">
          <HelpCircle className="w-4 h-4 text-white" />
        </div>
        <div className="bg-white border border-zinc-200 rounded-2xl rounded-tl-md px-4 py-3.5 shadow-sm flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce-dot" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce-dot" style={{ animationDelay: '200ms' }} />
          <span className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce-dot" style={{ animationDelay: '400ms' }} />
        </div>
      </div>
    </div>
  );
}
