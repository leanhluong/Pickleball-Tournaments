export type ParticipantStatus = 'Confirmed' | 'InvitedPending' | 'RequestPending' | 'Rejected';

export interface Participant {
  id: string;
  userId: string;
  name: string;
  avatarUrl: string | null;
  skillLevel: number;
  status: ParticipantStatus;
  joinedAt: string | null;
}

export interface ParticipantList {
  confirmed: Participant[];
  invited: Participant[];
  pending: Participant[];
}

export interface InviteParticipantsRequest {
  userIds: string[];
}

export interface RespondToRequestRequest {
  action: 'approve' | 'reject';
  reason?: string;
}

export interface GroupInput {
  name: string;
  memberIds: string[];
}

export interface CreateGroupsRequest {
  mode: 'random' | 'manual';
  groups?: GroupInput[];
}

export interface CreateGroupsResult {
  groups: Array<{
    name: string;
    members: Array<{
      id: string;
      name: string;
      avatarUrl: string | null;
      skillLevel: number;
    }>;
  }>;
  matchesCreated: number;
}

export interface TeamInput {
  name: string;
  player1Id: string;
  player2Id: string;
}

export interface CreateTeamsRequest {
  teams: TeamInput[];
}

export interface Team {
  id: string;
  name: string;
  player1: { id: string; name: string; avatarUrl: string | null };
  player2: { id: string; name: string; avatarUrl: string | null };
}
