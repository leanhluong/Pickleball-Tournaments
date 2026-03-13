import React from 'react';
import { View, Text, FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { BottomTabParamList } from '@/navigation/BottomTabNavigator';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import { matchApi } from '@/api/match.api';
import { tournamentApi } from '@/api/tournament.api';
import { useAuthStore } from '@/stores/auth.store';
import { formatDateTime } from '@/lib/formatters';
import PageLayout from '@/components/layout/PageLayout';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorState from '@/components/ui/ErrorState';
import { Bell, Trophy } from 'lucide-react-native';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Home'>,
  NativeStackScreenProps<MainStackParamList>
>;

export default function HomeScreen({ navigation }: Props) {
  const { user } = useAuthStore();

  const {
    data: upcoming,
    isLoading: loadingMatches,
    error: matchError,
    refetch: refetchMatches,
  } = useQuery({
    queryKey: ['matches', 'my-upcoming'],
    queryFn: () => matchApi.getMyUpcomingMatches().then((r) => r.data.data),
  });

  const {
    data: myTournaments,
    isLoading: loadingTournaments,
    refetch: refetchTournaments,
  } = useQuery({
    queryKey: ['tournaments', 'my'],
    queryFn: () => tournamentApi.getMyTournaments().then((r) => r.data.data),
  });

  const isLoading = loadingMatches || loadingTournaments;
  const refetch = () => { refetchMatches(); refetchTournaments(); };

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (matchError) return <ErrorState message="Không thể tải dữ liệu" onRetry={refetch} />;

  return (
    <PageLayout withScroll>
      {/* Header */}
      <View className="flex-row items-center justify-between pt-4 pb-6">
        <View>
          <Text className="text-gray-400 text-sm">Xin chào 👋</Text>
          <Text className="text-white text-2xl font-bold">{user?.fullName ?? 'Pickle Player'}</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('NotificationList')}>
          <Bell size={28} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      {/* Upcoming Match Card */}
      {upcoming && upcoming.length > 0 && (
        <View className="mb-6 bg-primary-500/20 border border-primary-500/30 rounded-2xl p-4">
          <Text className="text-primary-400 text-xs font-semibold uppercase mb-2">Trận tiếp theo</Text>
          {upcoming.slice(0, 1).map((match) => (
            <View key={match.id}>
              <Text className="text-white text-lg font-bold">Trận #{match.id}</Text>
              {match.scheduledAt && (
                <Text className="text-gray-400 text-sm mt-1">{formatDateTime(match.scheduledAt)}</Text>
              )}
            </View>
          ))}
        </View>
      )}

      {/* My Tournaments */}
      <View className="mb-2">
        <Text className="text-white text-lg font-bold mb-3">Giải đấu của tôi</Text>
        {myTournaments && myTournaments.length > 0 ? (
          <FlatList
            horizontal
            data={myTournaments}
            keyExtractor={(item) => String(item.id)}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => navigation.navigate('TournamentDetail', { tournamentId: item.id })}
                className="w-48 bg-surface-light rounded-xl p-4 mr-3"
              >
                <Trophy size={24} color="#4F7CFF" />
                <Text className="text-white font-semibold mt-2 text-sm" numberOfLines={2}>
                  {item.name}
                </Text>
                <Text className="text-gray-400 text-xs mt-1">{item.status}</Text>
              </TouchableOpacity>
            )}
          />
        ) : (
          <View className="bg-surface-light rounded-xl p-6 items-center">
            <Text className="text-gray-400 text-sm">Bạn chưa tham gia giải đấu nào</Text>
            <TouchableOpacity
              className="mt-3"
              onPress={() => navigation.navigate('Tournaments' as any)}
            >
              <Text className="text-primary-400 font-semibold">Khám phá giải đấu →</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </PageLayout>
  );
}
