import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import * as participantService from '@/api/participant.service';
import type {
  InviteParticipantsRequest,
  RespondToRequestRequest,
  CreateGroupsRequest,
  CreateTeamsRequest,
} from '@/types/participant.types';

export const useParticipants = (tournamentId: string, status?: string) =>
  useQuery({
    queryKey: ['participants', tournamentId, status],
    queryFn: () => participantService.getParticipants(tournamentId, status),
    enabled: !!tournamentId,
  });

export const useRequestJoin = (tournamentId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => participantService.requestJoin(tournamentId),
    onSuccess: () => {
      toast.success('Đã gửi yêu cầu tham gia giải đấu');
      qc.invalidateQueries({ queryKey: ['tournament', tournamentId] });
      qc.invalidateQueries({ queryKey: ['participants', tournamentId] });
    },
    onError: () => {
      toast.error('Không thể tham gia giải. Giải đã đầy hoặc bạn đã tham gia rồi.');
    },
  });
};

export const useInviteParticipants = (tournamentId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: InviteParticipantsRequest) =>
      participantService.inviteParticipants(tournamentId, data),
    onSuccess: () => {
      toast.success('Đã gửi lời mời tham gia');
      qc.invalidateQueries({ queryKey: ['participants', tournamentId] });
    },
    onError: () => {
      toast.error('Gửi lời mời thất bại');
    },
  });
};

export const useRespondToRequest = (tournamentId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      participantId,
      data,
    }: {
      participantId: string;
      data: RespondToRequestRequest;
    }) => participantService.respondToRequest(tournamentId, participantId, data),
    onSuccess: (_, { data }) => {
      toast.success(data.action === 'approve' ? 'Đã duyệt yêu cầu' : 'Đã từ chối yêu cầu');
      qc.invalidateQueries({ queryKey: ['participants', tournamentId] });
      qc.invalidateQueries({ queryKey: ['tournament', tournamentId] });
    },
    onError: () => {
      toast.error('Không thể xử lý yêu cầu');
    },
  });
};

export const useCreateGroups = (tournamentId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateGroupsRequest) =>
      participantService.createGroups(tournamentId, data),
    onSuccess: (_, variables) => {
      if (variables.mode === 'manual') {
        toast.success('Xếp bảng và tạo lịch thi đấu thành công!');
        qc.invalidateQueries({ queryKey: ['tournament', tournamentId] });
        qc.invalidateQueries({ queryKey: ['matches', tournamentId] });
      }
    },
    onError: () => {
      toast.error('Xếp bảng thất bại. Hãy kiểm tra số lượng người tham gia.');
    },
  });
};

export const useCreateTeams = (tournamentId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTeamsRequest) =>
      participantService.createTeams(tournamentId, data),
    onSuccess: () => {
      toast.success('Tạo đội thành công');
      qc.invalidateQueries({ queryKey: ['participants', tournamentId] });
    },
    onError: () => {
      toast.error('Tạo đội thất bại');
    },
  });
};
