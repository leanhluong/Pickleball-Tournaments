import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import * as tournamentService from '@/api/tournament.service';
import type {
  CreateTournamentRequest,
  UpdateTournamentRequest,
  CancelTournamentRequest,
  UpdateTournamentStatusRequest,
  GetTournamentsParams,
} from '@/types/tournament.types';

export const useTournaments = (params?: GetTournamentsParams) =>
  useQuery({
    queryKey: ['tournaments', params],
    queryFn: () => tournamentService.getTournaments(params),
    staleTime: 2 * 60 * 1000,
  });

export const useTournament = (id: string) =>
  useQuery({
    queryKey: ['tournament', id],
    queryFn: () => tournamentService.getTournament(id),
    enabled: !!id,
  });

export const useCreateTournament = () => {
  const qc = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (data: CreateTournamentRequest) => tournamentService.createTournament(data),
    onSuccess: (tournament) => {
      toast.success('Tạo giải đấu thành công!');
      qc.invalidateQueries({ queryKey: ['tournaments'] });
      navigate(`/tournaments/${tournament.id}`);
    },
    onError: () => {
      toast.error('Tạo giải đấu thất bại. Hãy kiểm tra thông tin và thử lại.');
    },
  });
};

export const useUpdateTournament = (id: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateTournamentRequest) => tournamentService.updateTournament(id, data),
    onSuccess: () => {
      toast.success('Cập nhật giải đấu thành công');
      qc.invalidateQueries({ queryKey: ['tournament', id] });
    },
    onError: () => {
      toast.error('Cập nhật giải đấu thất bại');
    },
  });
};

export const useCancelTournament = () => {
  const qc = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data?: CancelTournamentRequest }) =>
      tournamentService.cancelTournament(id, data),
    onSuccess: (_, { id }) => {
      toast.success('Đã hủy giải đấu');
      qc.invalidateQueries({ queryKey: ['tournament', id] });
      qc.invalidateQueries({ queryKey: ['tournaments'] });
      navigate('/tournaments');
    },
    onError: () => {
      toast.error('Không thể hủy giải đấu');
    },
  });
};

export const useUpdateTournamentStatus = (id: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateTournamentStatusRequest) =>
      tournamentService.updateTournamentStatus(id, data),
    onSuccess: () => {
      toast.success('Cập nhật trạng thái thành công');
      qc.invalidateQueries({ queryKey: ['tournament', id] });
    },
    onError: () => {
      toast.error('Không thể chuyển trạng thái. Kiểm tra điều kiện chuyển trước.');
    },
  });
};
