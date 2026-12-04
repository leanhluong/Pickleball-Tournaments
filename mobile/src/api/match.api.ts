import { apiClient } from './axios';
import type { ApiResponse, Match } from '@/types';

export const matchApi = {
  getTournamentMatches: (tournamentId: number) =>
    apiClient.get<ApiResponse<Match[]>>(`/tournaments/${tournamentId}/matches`),

  getById: (matchId: number) =>
    apiClient.get<ApiResponse<Match>>(`/matches/${matchId}`),

  submitScore: (matchId: number, data: { homeScore: number; awayScore: number }) =>
    apiClient.put<ApiResponse<Match>>(`/matches/${matchId}/score`, data),

  getMyUpcomingMatches: () =>
    apiClient.get<ApiResponse<Match[]>>('/matches/my-upcoming'),
};
