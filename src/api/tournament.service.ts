import { apiClient } from './axios';
import type {
  Tournament,
  TournamentDetail,
  CreateTournamentRequest,
  UpdateTournamentRequest,
  CancelTournamentRequest,
  UpdateTournamentStatusRequest,
  GetTournamentsParams,
} from '@/types/tournament.types';
import type { PagedResponse } from '@/types/common.types';

// 3.1 GET /tournaments
export const getTournaments = (params?: GetTournamentsParams) =>
  apiClient
    .get<{ data: PagedResponse<Tournament> }>('/tournaments', { params })
    .then(r => r.data.data);

// 3.2 POST /tournaments
export const createTournament = (data: CreateTournamentRequest) =>
  apiClient.post<{ data: Tournament }>('/tournaments', data).then(r => r.data.data);

// 3.3 GET /tournaments/:id
export const getTournament = (id: string) =>
  apiClient.get<{ data: TournamentDetail }>(`/tournaments/${id}`).then(r => r.data.data);

// 3.4 PUT /tournaments/:id
export const updateTournament = (id: string, data: UpdateTournamentRequest) =>
  apiClient.put<{ data: TournamentDetail }>(`/tournaments/${id}`, data).then(r => r.data.data);

// 3.5 DELETE /tournaments/:id (cancel)
export const cancelTournament = (id: string, data?: CancelTournamentRequest) =>
  apiClient.delete(`/tournaments/${id}`, { data });

// 3.6 PUT /tournaments/:id/status
export const updateTournamentStatus = (id: string, data: UpdateTournamentStatusRequest) =>
  apiClient.put<{ data: object }>(`/tournaments/${id}/status`, data).then(r => r.data.data);

// 3.7 POST /tournaments/:id/banner — ⚠️ NOT YET IN BE (no controller action found)
// export const uploadBanner = (id: string, file: File) => { ... }
