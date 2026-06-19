import { FAQ } from '../data/faqs';

export type Sender = 'user' | 'bot';

export interface ChatMessage {
  id: number;
  sender: Sender;
  text: string;
  faq?: FAQ;
  confidence?: 'high' | 'medium' | 'low';
  score?: number;
  timestamp: number;
}
