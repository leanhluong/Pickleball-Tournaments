import { apiClient } from './axios';
import type {
  ParticipantList,
  Participant,
  InviteParticipantsRequest,
  RespondToRequestRequest,
  CreateGroupsRequest,
  CreateGroupsResult,
  CreateTeamsRequest,
  Team,
} from '@/types/participant.types';

// 4.1 POST /tournaments/:id/invite (Creator invites players)
export const inviteParticipants = (tournamentId: string, data: InviteParticipantsRequest) =>
  apiClient.post<{ data: object }>(`/tournaments/${tournamentId}/invite`, data).then(r => r.data.data);

// 4.2 POST /tournaments/:id/join (Player requests to join)
export const requestJoin = (tournamentId: string) =>
  apiClient.post<{ data: Participant }>(`/tournaments/${tournamentId}/join`).then(r => r.data.data);

// 4.3 PUT /tournaments/:id/participants/:pid/respond (Creator approves/rejects)
export const respondToRequest = (
  tournamentId: string,
  participantId: string,
  data: RespondToRequestRequest
) =>
  apiClient
    .put<{ data: object }>(`/tournaments/${tournamentId}/participants/${participantId}/respond`, data)
    .then(r => r.data.data);

// 4.4 GET /tournaments/:id/participants
export const getParticipants = (tournamentId: string, status?: string) =>
  apiClient
    .get<{ data: ParticipantList }>(`/tournaments/${tournamentId}/participants`, {
      params: status ? { status } : undefined,
    })
    .then(r => r.data.data);

// 4.5 DELETE /tournaments/:id/participants/:uid — ⚠️ NOT YET IN BE (no route found in TournamentController)
// export const removeParticipant = (tournamentId: string, userId: string) => { ... }

// 4.6 POST /tournaments/:id/teams (Doubles only)
export const createTeams = (tournamentId: string, data: CreateTeamsRequest) =>
  apiClient.post<{ data: Team[] }>(`/tournaments/${tournamentId}/teams`, data).then(r => r.data.data);

// 4.7 POST /tournaments/:id/groups (Create groups + schedule)
export const createGroups = (tournamentId: string, data: CreateGroupsRequest) =>
  apiClient
    .post<{ data: CreateGroupsResult }>(`/tournaments/${tournamentId}/groups`, data)
    .then(r => r.data.data);
