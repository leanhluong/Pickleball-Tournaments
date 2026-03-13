import { apiClient } from './axios';
import type {
  ApiResponse,
  Tournament,
  TournamentDto,
  CreateTournamentRequest,
  TournamentStatus,
  PaginationParams,
} from '@/types';

export interface TournamentListParams extends PaginationParams {
  status?: TournamentStatus;
  type?: string;
  search?: string;
}

export const tournamentApi = {
  list: (params?: TournamentListParams) =>
    apiClient.get<ApiResponse<Tournament[]>>('/tournaments', { params }),

  getById: (id: number) =>
    apiClient.get<ApiResponse<TournamentDto>>(`/tournaments/${id}`),

  create: (data: CreateTournamentRequest) =>
    apiClient.post<ApiResponse<TournamentDto>>('/tournaments', data),

  update: (id: number, data: Partial<CreateTournamentRequest>) =>
    apiClient.put<ApiResponse<TournamentDto>>(`/tournaments/${id}`, data),

  delete: (id: number) => apiClient.delete(`/tournaments/${id}`),

  updateStatus: (id: number, status: TournamentStatus) =>
    apiClient.put(`/tournaments/${id}/status`, { status }),

  uploadBanner: (id: number, formData: FormData) =>
    apiClient.post<ApiResponse<{ bannerUrl: string }>>(
      `/tournaments/${id}/banner`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    ),

  getMyTournaments: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<Tournament[]>>('/tournaments/my', { params }),

  join: (id: number) =>
    apiClient.post<ApiResponse<void>>(`/tournaments/${id}/join`),

  leave: (id: number) =>
    apiClient.post<ApiResponse<void>>(`/tournaments/${id}/leave`),
};
