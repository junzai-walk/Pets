
export type Screen = 'onboarding' | 'home' | 'favorites' | 'messages' | 'profile' | 'detail' | 'apply' | 'chat';

export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: 'male' | 'female';
  distance: string;
  image: string;
  category: string;
  weight?: string;
  description?: string;
  healthStatus?: string;
  requirements?: string[];
  owner?: {
    id?: string;
    name: string;
    type: string;
    verified: boolean;
    avatar: string;
  };
  traits?: string[];
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  time: string;
  avatar: string;
  userId?: string;
  unreadCount?: number;
  online?: boolean;
}

export interface ChatMessage {
  id: string;
  text: string;
  time: string;
  isMe: boolean;
}
