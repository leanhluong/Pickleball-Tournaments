// Global API response type
export interface ApiResponse<T> {
  data: T;
  meta?: PaginationMeta;
  message?: string;
  statusCode?: number;
  errorCode?: string;
  errors?: Record<string, string[]>;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

// User types
export interface UserProfile {
  id: number;
  email: string;
  fullName: string;
  username: string;
  avatarUrl?: string;
  skillLevel?: number;
  isEmailVerified: boolean;
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
  bio?: string;
  createdAt: string;
}

// Tournament types
export const TournamentStatus = {
  DRAFT: 'draft',
  OPEN: 'open',
  READY: 'ready',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;
export type TournamentStatus = typeof TournamentStatus[keyof typeof TournamentStatus];

export const TournamentType = {
  SINGLES: 'singles',
  DOUBLES: 'doubles',
} as const;
export type TournamentType = typeof TournamentType[keyof typeof TournamentType];

export interface Tournament {
  id: number;
  name: string;
  description?: string;
  bannerUrl?: string;
  status: TournamentStatus;
  type: TournamentType;
  maxParticipants: number;
  currentParticipants: number;
  startDate: string;
  endDate?: string;
  location?: string;
  creatorId: number;
  creatorName: string;
  createdAt: string;
  numGroups?: number;
}

export interface TournamentDto extends Tournament {
  participants?: Participant[];
  matches?: Match[];
}

export interface CreateTournamentRequest {
  name: string;
  description?: string;
  type: TournamentType;
  maxParticipants: number;
  startDate: string;
  endDate?: string;
  location?: string;
  numGroups?: number;
}

// Participant types
export interface Participant {
  id: number;
  userId: number;
  userName: string;
  avatarUrl?: string;
  teamName?: string;
  status: 'pending' | 'approved' | 'rejected';
  joinedAt: string;
}

// Match types
export const MatchStatus = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;
export type MatchStatus = typeof MatchStatus[keyof typeof MatchStatus];

export interface Match {
  id: number;
  tournamentId: number;
  homeParticipantId?: number;
  awayParticipantId?: number;
  homeScore?: number;
  awayScore?: number;
  status: MatchStatus;
  scheduledAt?: string;
  completedAt?: string;
  round?: number;
  group?: string;
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
  username: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: UserProfile;
}

// Notification types
export const NotificationType = {
  TOURNAMENT_INVITE: 'tournament_invite',
  MATCH_SCHEDULED: 'match_scheduled',
  MATCH_RESULT: 'match_result',
  FOLLOW: 'follow',
  SYSTEM: 'system',
} as const;
export type NotificationType = typeof NotificationType[keyof typeof NotificationType];

export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  relatedId?: number;
  createdAt: string;
}

// Community / Game types
export interface CommunityGame {
  id: number;
  title: string;
  description?: string;
  location: string;
  latitude?: number;
  longitude?: number;
  scheduledAt: string;
  maxPlayers: number;
  currentPlayers: number;
  skillLevel?: number;
  creatorId: number;
  creatorName: string;
  status: 'open' | 'full' | 'completed';
}

// Chat types
export interface Conversation {
  id: number;
  name?: string;
  lastMessage?: string;
  lastMessageAt?: string;
  unreadCount: number;
  participants: UserProfile[];
  relatedGameId?: number;
}

export interface Message {
  id: number;
  conversationId: number;
  senderId: number;
  senderName: string;
  senderAvatarUrl?: string;
  content: string;
  imageUrl?: string;
  sentAt: string;
}
