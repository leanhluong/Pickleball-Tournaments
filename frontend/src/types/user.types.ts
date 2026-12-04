export interface UserStats {
  totalTournaments: number;
  totalMatches: number;
  wins: number;
  losses: number;
  winRate: number;
  followingCount: number;
  followersCount: number;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  bio: string | null;
  skillLevel: number;
  dominantHand: 'left' | 'right' | null;
  paddleType: string | null;
  provider: string;
  emailVerified: boolean;
  stats: UserStats;
  createdAt: string;
}

export interface PublicUserProfile {
  id: string;
  name: string;
  avatarUrl: string | null;
  bio: string | null;
  skillLevel: number;
  dominantHand: 'left' | 'right' | null;
  paddleType: string | null;
  stats: UserStats;
  isFollowing: boolean;
  isFollowedBy: boolean;
  headToHead: HeadToHead | null;
}

export interface HeadToHead {
  totalMatches: number;
  myWins: number;
  theirWins: number;
  lastPlayed: string;
}

export interface FollowUser {
  id: string;
  name: string;
  avatarUrl: string | null;
  skillLevel: number;
  isMutual?: boolean;
  isFollowingBack?: boolean;
  followedAt: string;
}

export interface UserTournament {
  id: string;
  name: string;
  type: 'singles' | 'doubles';
  status: string;
  date: string | null;
  location: string | null;
  role: 'creator' | 'player';
  result: TournamentResult | null;
}

export interface TournamentResult {
  groupName: string;
  rank: number;
  wins: number;
  losses: number;
  isChampion: boolean;
}

export interface UserMatch {
  id: string;
  tournamentName: string;
  tournamentId: string;
  date: string;
  opponent: {
    id: string;
    name: string;
    avatarUrl: string | null;
  };
  scores: {
    player: number[];
    opponent: number[];
  };
  result: 'win' | 'loss' | 'walkover_win' | 'walkover_loss';
  groupName: string;
  round: number;
}

export interface UpdateProfileRequest {
  name?: string;
  bio?: string;
  skillLevel?: number;
  dominantHand?: 'left' | 'right';
  paddleType?: string;
}
