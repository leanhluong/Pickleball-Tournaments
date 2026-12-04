import { apiClient } from './axios';
import type {
  Match,
  MatchDetail,
  DrawData,
  GroupStanding,
  TournamentResult,
  SubmitScoreRequest,
} from '@/types/match.types';

// 5.1 GET /tournaments/:id/matches
export const getMatches = (tournamentId: string) =>
  apiClient
    .get<{ data: Match[] }>(`/tournaments/${tournamentId}/matches`)
    .then(r => r.data.data);

// 5.2 GET /tournaments/:id/draw
export const getDraw = (tournamentId: string) =>
  apiClient
    .get<{ data: DrawData }>(`/tournaments/${tournamentId}/draw`)
    .then(r => r.data.data);

// 5.3 POST /matches/:id/score
export const submitScore = (matchId: string, data: SubmitScoreRequest) =>
  apiClient.post<{ data: MatchDetail }>(`/matches/${matchId}/score`, data).then(r => r.data.data);

// 5.4 PUT /matches/:id/score
export const updateScore = (matchId: string, data: SubmitScoreRequest) =>
  apiClient.put<{ data: MatchDetail }>(`/matches/${matchId}/score`, data).then(r => r.data.data);

// 5.5 GET /tournaments/:id/groups/:gid/standings
export const getGroupStandings = (tournamentId: string, groupId: string) =>
  apiClient
    .get<{ data: GroupStanding[] }>(`/tournaments/${tournamentId}/groups/${groupId}/standings`)
    .then(r => r.data.data);

// 5.6 GET /tournaments/:id/results
export const getTournamentResults = (tournamentId: string) =>
  apiClient
    .get<{ data: TournamentResult }>(`/tournaments/${tournamentId}/results`)
    .then(r => r.data.data);
