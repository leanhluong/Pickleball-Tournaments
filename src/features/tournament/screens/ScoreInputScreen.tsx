import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import { matchApi } from '@/api/match.api';
import { handleApiError } from '@/lib/handleApiError';
import Button from '@/components/ui/Button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Toast from 'react-native-toast-message';
import { X, Minus, Plus } from 'lucide-react-native';

type Props = NativeStackScreenProps<MainStackParamList, 'ScoreInput'>;

export default function ScoreInputScreen({ navigation, route }: Props) {
  const { matchId, tournamentId } = route.params;
  const queryClient = useQueryClient();
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);

  const { data: match, isLoading } = useQuery({
    queryKey: ['match', matchId],
    queryFn: () => matchApi.getById(matchId).then((r) => r.data.data),
    enabled: matchId > 0,
  });

  const submitMutation = useMutation({
    mutationFn: () => matchApi.submitScore(matchId, { homeScore, awayScore }),
    onSuccess: () => {
      Toast.show({ type: 'success', text1: 'Điểm đã được lưu!' });
      queryClient.invalidateQueries({ queryKey: ['tournament', 'detail', tournamentId] });
      navigation.goBack();
    },
    onError: (error) => handleApiError(error, 'Không thể lưu điểm'),
  });

  const ScoreControl = ({
    label,
    score,
    onChange,
  }: {
    label: string;
    score: number;
    onChange: (v: number) => void;
  }) => (
    <View className="flex-1 items-center">
      <Text className="text-gray-400 text-sm mb-3">{label}</Text>
      <Text className="text-white text-7xl font-bold mb-4">{score}</Text>
      <View className="flex-row gap-4">
        <TouchableOpacity
          onPress={() => onChange(Math.max(0, score - 1))}
          className="w-14 h-14 bg-surface-light rounded-full items-center justify-center"
        >
          <Minus size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onChange(score + 1)}
          className="w-14 h-14 bg-primary-500 rounded-full items-center justify-center"
        >
          <Plus size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-surface">
      <View className="flex-row items-center justify-between pt-14 px-4 pb-4">
        <Text className="text-white text-xl font-bold">Nhập điểm</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <X size={24} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      {isLoading && matchId > 0 ? (
        <LoadingSpinner />
      ) : (
        <View className="flex-1 items-center justify-center px-4">
          <View className="flex-row items-center justify-between w-full mb-12">
            <ScoreControl label="Đội nhà" score={homeScore} onChange={setHomeScore} />
            <Text className="text-gray-600 text-4xl font-bold mx-4">:</Text>
            <ScoreControl label="Đội khách" score={awayScore} onChange={setAwayScore} />
          </View>

          <Button
            title="Lưu kết quả"
            onPress={() => submitMutation.mutate()}
            isLoading={submitMutation.isPending}
            size="lg"
            style={{ width: '100%' }}
          />
        </View>
      )}
    </View>
  );
}
