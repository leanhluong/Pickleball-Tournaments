import { apiClient } from './axios';
import type { ApiResponse, UserProfile, PaginationParams } from '@/types';

export const userApi = {
  getProfile: (userId: number) =>
    apiClient.get<ApiResponse<UserProfile>>(`/users/${userId}`),

  getMyProfile: () => apiClient.get<ApiResponse<UserProfile>>('/users/me'),

  updateProfile: (data: {
    fullName?: string;
    username?: string;
    bio?: string;
    skillLevel?: number;
  }) => apiClient.put<ApiResponse<UserProfile>>('/users/me', data),

  uploadAvatar: (formData: FormData) =>
    apiClient.post<ApiResponse<{ avatarUrl: string }>>(
      '/users/me/avatar',
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    ),

  follow: (userId: number) =>
    apiClient.post<ApiResponse<void>>(`/users/${userId}/follow`),

  unfollow: (userId: number) =>
    apiClient.delete<ApiResponse<void>>(`/users/${userId}/follow`),

  getFollowers: (userId: number, params?: PaginationParams) =>
    apiClient.get<ApiResponse<UserProfile[]>>(`/users/${userId}/followers`, {
      params,
    }),

  getFollowing: (userId: number, params?: PaginationParams) =>
    apiClient.get<ApiResponse<UserProfile[]>>(`/users/${userId}/following`, {
      params,
    }),
};
