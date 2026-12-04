import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import * as matchService from '@/api/match.service';
import type { SubmitScoreRequest } from '@/types/match.types';

export const useMatches = (tournamentId: string) =>
  useQuery({
    queryKey: ['matches', tournamentId],
    queryFn: () => matchService.getMatches(tournamentId),
    enabled: !!tournamentId,
  });

export const useDraw = (tournamentId: string) =>
  useQuery({
    queryKey: ['draw', tournamentId],
    queryFn: () => matchService.getDraw(tournamentId),
    enabled: !!tournamentId,
  });

export const useGroupStandings = (tournamentId: string, groupId: string) =>
  useQuery({
    queryKey: ['standings', tournamentId, groupId],
    queryFn: () => matchService.getGroupStandings(tournamentId, groupId),
    enabled: !!tournamentId && !!groupId,
  });

export const useTournamentResults = (tournamentId: string) =>
  useQuery({
    queryKey: ['results', tournamentId],
    queryFn: () => matchService.getTournamentResults(tournamentId),
    enabled: !!tournamentId,
  });

export const useSubmitScore = (tournamentId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ matchId, data }: { matchId: string; data: SubmitScoreRequest }) =>
      matchService.submitScore(matchId, data),
    onSuccess: () => {
      toast.success('Nhập điểm thành công');
      qc.invalidateQueries({ queryKey: ['matches', tournamentId] });
      qc.invalidateQueries({ queryKey: ['draw', tournamentId] });
      qc.invalidateQueries({ queryKey: ['standings', tournamentId] });
      qc.invalidateQueries({ queryKey: ['results', tournamentId] });
    },
    onError: () => {
      toast.error('Nhập điểm thất bại');
    },
  });
};

export const useUpdateScore = (tournamentId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ matchId, data }: { matchId: string; data: SubmitScoreRequest }) =>
      matchService.updateScore(matchId, data),
    onSuccess: () => {
      toast.success('Sửa điểm thành công');
      qc.invalidateQueries({ queryKey: ['matches', tournamentId] });
      qc.invalidateQueries({ queryKey: ['standings', tournamentId] });
      qc.invalidateQueries({ queryKey: ['results', tournamentId] });
    },
    onError: () => {
      toast.error('Sửa điểm thất bại');
    },
  });
};
