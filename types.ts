
export type View = 'dashboard' | 'chat' | 'booking' | 'resources' | 'peer-support';

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

export interface Resource {
  id: number;
  type: 'video' | 'audio' | 'guide';
  title: string;
  description: string;
  imageUrl: string;
}

export interface PeerPost {
  id: number;
  author: string;
  title: string;
  content: string;
  replies: number;
  timestamp: string;
}
