import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import * as userService from '@/api/user.service';
import type { UpdateProfileRequest } from '@/types/user.types';

export const useMyProfile = () =>
  useQuery({
    queryKey: ['my-profile'],
    queryFn: userService.getMyProfile,
    staleTime: 5 * 60 * 1000,
  });

export const useUpdateProfile = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateProfileRequest) => userService.updateProfile(data),
    onSuccess: () => {
      toast.success('Cập nhật profile thành công');
      qc.invalidateQueries({ queryKey: ['my-profile'] });
    },
    onError: () => {
      toast.error('Cập nhật profile thất bại');
    },
  });
};

export const useMyTournaments = (params?: { status?: string; page?: number; pageSize?: number }) =>
  useQuery({
    queryKey: ['my-tournaments', params],
    queryFn: () => userService.getMyTournaments(params),
  });

export const useFollowing = () =>
  useQuery({
    queryKey: ['my-following'],
    queryFn: userService.getFollowing,
  });

export const useFollowers = () =>
  useQuery({
    queryKey: ['my-followers'],
    queryFn: userService.getFollowers,
  });

export const useFollow = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => userService.followUser(userId),
    onSuccess: (_, userId) => {
      qc.invalidateQueries({ queryKey: ['user-profile', userId] });
      qc.invalidateQueries({ queryKey: ['my-following'] });
    },
    onError: () => {
      toast.error('Không thể follow. Vui lòng thử lại.');
    },
  });
};

export const useUnfollow = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => userService.unfollowUser(userId),
    onSuccess: (_, userId) => {
      qc.invalidateQueries({ queryKey: ['user-profile', userId] });
      qc.invalidateQueries({ queryKey: ['my-following'] });
    },
    onError: () => {
      toast.error('Không thể unfollow. Vui lòng thử lại.');
    },
  });
};

export const useUserProfile = (userId: string) =>
  useQuery({
    queryKey: ['user-profile', userId],
    queryFn: () => userService.getUserProfile(userId),
    enabled: !!userId,
  });

export const useUserMatches = (userId: string, params?: { page?: number; pageSize?: number }) =>
  useQuery({
    queryKey: ['user-matches', userId, params],
    queryFn: () => userService.getUserMatches(userId, params),
    enabled: !!userId,
  });
