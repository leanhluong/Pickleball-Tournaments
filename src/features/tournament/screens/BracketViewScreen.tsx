import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import { matchApi } from '@/api/match.api';
import { formatScore } from '@/lib/formatters';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorState from '@/components/ui/ErrorState';
import { ChevronLeft } from 'lucide-react-native';

type Props = NativeStackScreenProps<MainStackParamList, 'BracketView'>;

export default function BracketViewScreen({ navigation, route }: Props) {
  const { tournamentId } = route.params;

  const { data: matches, isLoading, error, refetch } = useQuery({
    queryKey: ['tournament', 'matches', tournamentId],
    queryFn: () => matchApi.getTournamentMatches(tournamentId).then((r) => r.data.data),
  });

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error) return <ErrorState onRetry={refetch} />;

  const rounds = matches
    ? [...new Set(matches.map((m) => m.round))].sort((a, b) => (a ?? 0) - (b ?? 0))
    : [];

  return (
    <View className="flex-1 bg-surface">
      <View className="flex-row items-center pt-14 px-4 pb-4">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Bracket</Text>
      </View>

      <ScrollView horizontal contentContainerStyle={{ padding: 16 }}>
        <View className="flex-row gap-4">
          {rounds.map((round) => (
            <View key={round} className="w-44">
              <Text className="text-primary-400 text-xs font-semibold uppercase mb-2 text-center">
                Vòng {round}
              </Text>
              {matches
                ?.filter((m) => m.round === round)
                .map((match) => (
                  <View key={match.id} className="bg-surface-light rounded-xl p-3 mb-3">
                    <Text className="text-white text-xs text-center font-mono">
                      {formatScore(match.homeScore, match.awayScore)}
                    </Text>
                    <Text className="text-gray-500 text-xs text-center mt-1">{match.status}</Text>
                  </View>
                ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
