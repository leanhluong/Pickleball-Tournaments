import { apiClient } from './axios';
import type { ApiResponse, Notification, PaginationParams } from '@/types';

export const notificationApi = {
  getAll: (params?: PaginationParams) =>
    apiClient.get<ApiResponse<Notification[]>>('/notifications', { params }),

  getUnreadCount: () =>
    apiClient.get<ApiResponse<{ count: number }>>('/notifications/unread-count'),

  markAsRead: (id: number) =>
    apiClient.put<ApiResponse<void>>(`/notifications/${id}/read`),

  markAllAsRead: () =>
    apiClient.put<ApiResponse<void>>('/notifications/read-all'),

  delete: (id: number) =>
    apiClient.delete<ApiResponse<void>>(`/notifications/${id}`),
};
