
export type ContentType = 'text' | 'image' | 'video' | 'audio' | 'recording' | 'repost';
export type ThemeMode = 'yellow' | 'red' | 'blue' | 'ultralite';
export type ConnectionStatus = 'none' | 'requested' | 'following' | 'friends';
export type OnlineStatus = 'online' | 'offline'; 
export type Gender = 'male' | 'female';

export interface User {
  id: string;
  username: string;
  displayName: string;
  gender?: Gender;
  nameColor?: string; // Cor personalizada do nome
  avatar: string;
  coverImage?: string;
  location?: string;
  interests?: string[];
  coverSettings?: {
    brightness: number;
  };
  phone?: string;
  code?: string;
  deletionCount?: number;
  isBlocked?: boolean;
  isVerified: boolean;
  bio: string;
  connectionStatus: ConnectionStatus;
  friendStatus: 'none' | 'requested' | 'accepted';
  onlineStatus?: OnlineStatus;
  stats: {
    followers: number;
    following: number;
    posts: number;
    views: number;
    plays: number;
  };
  privacySettings?: {
    showLocation: boolean;
    showInterests: boolean;
    showBio: boolean;
  };
}

export interface PaySettings {
  isEnabled: boolean;
  isVoiceActive: boolean;
  voiceName: string;
  speed: number;
  monitoringLevel: 'low' | 'medium' | 'high' | string;
  isUltraLite: boolean;
}

export interface Post {
  id: string;
  authorId: string;
  author: User;
  originalAuthor?: User;
  type: ContentType;
  title?: string;
  caption?: string;
  content: string;
  mediaUrl?: string;
  timestamp: string;
  likes: number;
  reposts: number;
  commentsCount: number;
  viewsCount: number;
  playsCount: number;
  tags: string[];
  privacy: 'public' | 'followers' | 'friends' | 'private';
  allowComments: boolean;
  visualMetadata?: any;
  textMetadata?: any;
  audioMetadata?: {
    title?: string;
    description?: string;
  };
  audioCaptionUrl?: string;
}

export interface ChatMessagePay {
  id: string;
  role: 'user' | 'pay';
  text: string;
  timestamp: number;
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video' | 'audio';
  name: string;
  size: string;
  url: string;
  thumbnail: string;
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text?: string;
  type: 'text' | 'image' | 'audio';
  mediaUrl?: string;
  timestamp: number;
  status: 'sent' | 'read';
}

export interface Comment {
  id: string;
  author: User;
  text?: string;
  audioUrl?: string;
  timestamp: string;
  likes: number;
  replies?: Comment[];
}
