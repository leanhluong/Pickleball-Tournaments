export type TournamentType = 'Singles' | 'Doubles';
export type TournamentStatus = 'Draft' | 'Open' | 'Ready' | 'InProgress' | 'Completed' | 'Cancelled';
export type ScoringFormat = 'BestOf1' | 'BestOf3';

export interface TournamentCreator {
  id: string;
  name: string;
  avatarUrl: string | null;
}

export interface Tournament {
  id: string;
  name: string;
  description: string | null;
  type: TournamentType;
  numGroups: number;
  scoringFormat: ScoringFormat;
  status: TournamentStatus;
  date: string | null;
  location: string | null;
  bannerUrl: string | null;
  creator: TournamentCreator;
  participantCount: number;
  maxParticipants: number;
  isFull: boolean;
  createdAt: string;
}

export interface TournamentGroupMember {
  id: string;
  name: string;
  avatarUrl: string | null;
  skillLevel: number;
  seedOrder: number;
}

export interface TournamentGroup {
  id: string;
  name: string;
  members: TournamentGroupMember[];
}

export interface CurrentUserInTournament {
  role: 'creator' | 'player';
  participantStatus: string;
  groupId: string | null;
  groupName: string | null;
}

export interface TournamentDetail extends Tournament {
  currentUser: CurrentUserInTournament | null;
  groups: TournamentGroup[];
  updatedAt: string;
}

export interface CreateTournamentRequest {
  name: string;
  description?: string;
  type: TournamentType;
  numGroups: number;
  scoringFormat?: ScoringFormat;
  date?: string;
  location?: string;
}

export interface UpdateTournamentRequest {
  name?: string;
  description?: string;
  type?: TournamentType;
  numGroups?: number;
  scoringFormat?: ScoringFormat;
  date?: string;
  location?: string;
}

export interface CancelTournamentRequest {
  reason?: string;
}

export interface UpdateTournamentStatusRequest {
  status: string;
}

export interface GetTournamentsParams {
  search?: string;
  type?: TournamentType;
  status?: string;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
