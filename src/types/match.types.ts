export type MatchStatus = 'Scheduled' | 'InProgress' | 'Completed' | 'Walkover';

export interface MatchPlayer {
  id: string;
  name: string;
  avatarUrl: string | null;
}

export interface MatchScore {
  player1Scores: number[];
  player2Scores: number[];
}

export interface Match {
  id: string;
  groupId: string;
  groupName: string;
  player1: MatchPlayer;
  player2: MatchPlayer;
  status: MatchStatus;
  scores: MatchScore | null;
  winnerId: string | null;
  round: number;
  scheduledAt: string | null;
  completedAt: string | null;
}

export interface MatchDetail extends Match {
  walkoverReason: string | null;
}

export interface DrawGroup {
  id: string;
  name: string;
  members: Array<{
    id: string;
    name: string;
    avatarUrl: string | null;
    skillLevel: number;
    seedOrder: number;
  }>;
  matches: Match[];
}

export interface DrawData {
  tournamentId: string;
  groups: DrawGroup[];
}

export interface GroupStanding {
  rank: number;
  playerId: string;
  playerName: string;
  playerAvatarUrl: string | null;
  played: number;
  wins: number;
  losses: number;
  points: number;
  setsWon: number;
  setsLost: number;
}

export interface TournamentResult {
  tournamentId: string;
  isComplete: boolean;
  groups: Array<{
    groupId: string;
    groupName: string;
    standings: GroupStanding[];
  }>;
}

export interface SubmitScoreRequest {
  player1Scores: number[];
  player2Scores: number[];
  reason?: string;
}
