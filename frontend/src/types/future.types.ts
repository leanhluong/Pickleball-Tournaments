// ⚠️ NOT YET IMPLEMENTED IN BE
// Community/Game, Chat, and Notification controllers do not exist in the BE yet.
// These types are defined based on the API Contract for future implementation.

// --- Community / Game ---
export type GameStatus = 'open' | 'full' | 'in_progress' | 'completed' | 'cancelled';
export type GameParticipantStatus = 'confirmed' | 'waitlist' | 'invited_pending' | 'cancelled';

export interface CommunityGame {
  id: string;
  title: string;
  description: string | null;
  status: GameStatus;
  location: string | null;
  scheduledAt: string | null;
  maxPlayers: number;
  currentPlayers: number;
  creator: { id: string; name: string; avatarUrl: string | null };
  isJoined: boolean;
  createdAt: string;
}

export interface CreateGameRequest {
  title: string;
  description?: string;
  location?: string;
  scheduledAt?: string;
  maxPlayers: number;
}

// --- Chat ---
export type ChatRoomType = 'direct' | 'group';
export type MessageType = 'text' | 'image' | 'system';

export interface ChatRoom {
  id: string;
  type: ChatRoomType;
  name: string | null;
  otherUser?: { id: string; name: string; avatarUrl: string | null; isOnline: boolean };
  memberCount?: number;
  lastMessage: {
    id: string;
    content: string;
    type: MessageType;
    senderName: string;
    createdAt: string;
  } | null;
  unreadCount: number;
  lastMessageAt: string | null;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  chatRoomId: string;
  sender: { id: string; name: string; avatarUrl: string | null } | null;
  type: MessageType;
  content: string | null;
  imageUrl: string | null;
  createdAt: string;
}

export interface CreateChatRequest {
  type: ChatRoomType;
  userId?: string; // direct
  name?: string; // group
  memberIds?: string[]; // group
}

export interface SendMessageRequest {
  type: 'text' | 'image';
  content?: string;
  imageUrl?: string;
}

// --- Notification ---
export type NotificationType =
  | 'tournament_invite'
  | 'request_approved'
  | 'request_rejected'
  | 'tournament_started'
  | 'match_scheduled'
  | 'match_result'
  | 'tournament_completed'
  | 'tournament_cancelled'
  | 'game_invite'
  | 'new_message'
  | 'new_follower';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  data: Record<string, string>;
  createdAt: string;
}
