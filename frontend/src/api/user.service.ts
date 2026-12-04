import { apiClient } from './axios';
import type {
  UserProfile,
  PublicUserProfile,
  FollowUser,
  UserTournament,
  UserMatch,
  UpdateProfileRequest,
} from '@/types/user.types';
import type { PagedResponse } from '@/types/common.types';

// 2.1 GET /users/me
export const getMyProfile = () =>
  apiClient.get<{ data: UserProfile }>('/users/me').then(r => r.data.data);

// 2.2 PUT /users/me
export const updateProfile = (data: UpdateProfileRequest) =>
  apiClient.put<{ data: UserProfile }>('/users/me', data).then(r => r.data.data);

// 2.3 POST /users/me/avatar — ⚠️ NOT YET IN BE (no controller action)
// export const uploadAvatar = (file: File) => { ... }

// 2.4 GET /users/me/tournaments
export const getMyTournaments = (params?: {
  status?: string;
  page?: number;
  pageSize?: number;
}) =>
  apiClient
    .get<{ data: PagedResponse<UserTournament> }>('/users/me/tournaments', { params })
    .then(r => r.data.data);

// 2.5 GET /users/me/following
export const getFollowing = () =>
  apiClient.get<{ data: FollowUser[] }>('/users/me/following').then(r => r.data.data);

// 2.6 GET /users/me/followers
export const getFollowers = () =>
  apiClient.get<{ data: FollowUser[] }>('/users/me/followers').then(r => r.data.data);

// 2.7 POST /users/:id/follow
export const followUser = (userId: string) =>
  apiClient.post(`/users/${userId}/follow`);

// 2.8 DELETE /users/:id/follow
export const unfollowUser = (userId: string) =>
  apiClient.delete(`/users/${userId}/follow`);

// 2.9 GET /users/:id (public profile — note: BE uses /users/{id}, NOT /users/:id/profile)
export const getUserProfile = (userId: string) =>
  apiClient.get<{ data: PublicUserProfile }>(`/users/${userId}`).then(r => r.data.data);

// 2.10 GET /users/:id/matches
export const getUserMatches = (userId: string, params?: { page?: number; pageSize?: number }) =>
  apiClient
    .get<{ data: PagedResponse<UserMatch> }>(`/users/${userId}/matches`, { params })
    .then(r => r.data.data);
