import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useInfiniteQuery } from '@tanstack/react-query';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { BottomTabParamList } from '@/navigation/BottomTabNavigator';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import { tournamentApi } from '@/api/tournament.api';
import { TournamentStatus } from '@/types';
import { formatDate } from '@/lib/formatters';
import PageLayout from '@/components/layout/PageLayout';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorState from '@/components/ui/ErrorState';
import Badge from '@/components/ui/Badge';
import { Search, Plus, Trophy } from 'lucide-react-native';
import type { Tournament } from '@/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Tournaments'>,
  NativeStackScreenProps<MainStackParamList>
>;

const STATUS_FILTERS = [
  { label: 'Tất cả', value: undefined },
  { label: 'Mở đăng ký', value: TournamentStatus.OPEN },
  { label: 'Đang diễn ra', value: TournamentStatus.IN_PROGRESS },
  { label: 'Hoàn thành', value: TournamentStatus.COMPLETED },
];

const statusBadgeVariant = (status: string) => {
  if (status === TournamentStatus.OPEN) return 'success';
  if (status === TournamentStatus.IN_PROGRESS) return 'primary';
  if (status === TournamentStatus.COMPLETED) return 'neutral';
  if (status === TournamentStatus.CANCELLED) return 'danger';
  return 'warning';
};

export default function TournamentListScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | undefined>();

  const { data, isLoading, error, refetch, isFetching, fetchNextPage, hasNextPage } =
    useInfiniteQuery({
      queryKey: ['tournaments', 'list', search, statusFilter],
      queryFn: ({ pageParam = 1 }) =>
        tournamentApi
          .list({ page: pageParam, pageSize: 10, search, status: statusFilter as any })
          .then((r) => r.data),
      initialPageParam: 1,
      getNextPageParam: (lastPage) => {
        const { page, totalPages } = lastPage.meta ?? {};
        if (!page || !totalPages) return undefined;
        return page < totalPages ? page + 1 : undefined;
      },
    });

  const tournaments = data?.pages.flatMap((p) => p.data) ?? [];

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error) return <ErrorState onRetry={refetch} />;

  return (
    <View className="flex-1 bg-surface">
      {/* Header */}
      <View className="pt-12 px-4 pb-2">
        <Text className="text-white text-2xl font-bold mb-3">Giải đấu</Text>

        {/* Search */}
        <View className="flex-row items-center bg-surface-light rounded-xl px-3 mb-3">
          <Search size={18} color="#6B7280" />
          <TextInput
            className="flex-1 text-white py-3 ml-2"
            placeholder="Tìm giải đấu..."
            placeholderTextColor="#6B7280"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Filter Chips */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={STATUS_FILTERS}
          keyExtractor={(item) => item.label}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setStatusFilter(item.value)}
              className={`px-4 py-2 rounded-full mr-2 ${
                statusFilter === item.value
                  ? 'bg-primary-500'
                  : 'bg-surface-light border border-gray-700'
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  statusFilter === item.value ? 'text-white' : 'text-gray-400'
                }`}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Tournament List */}
      <FlatList
        data={tournaments}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 80 }}
        refreshControl={<RefreshControl refreshing={isFetching} onRefresh={refetch} tintColor="#4F7CFF" />}
        onEndReached={() => hasNextPage && fetchNextPage()}
        onEndReachedThreshold={0.5}
        renderItem={({ item }: { item: Tournament }) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => navigation.navigate('TournamentDetail', { tournamentId: item.id })}
            className="bg-surface-light rounded-xl p-4 mb-3"
            activeOpacity={0.8}
          >
            <View className="flex-row items-start justify-between">
              <View className="flex-1 mr-3">
                <Text className="text-white font-bold text-base" numberOfLines={2}>
                  {item.name}
                </Text>
                <Text className="text-gray-400 text-sm mt-1">{item.creatorName}</Text>
              </View>
              <Badge label={item.status} variant={statusBadgeVariant(item.status) as any} />
            </View>
            <View className="flex-row items-center justify-between mt-3">
              <Text className="text-gray-400 text-xs">
                📅 {formatDate(item.startDate)}
              </Text>
              <Text className="text-gray-400 text-xs">
                👥 {item.currentParticipants}/{item.maxParticipants}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View className="items-center py-16">
            <Trophy size={48} color="#374151" />
            <Text className="text-gray-500 mt-4">Không có giải đấu nào</Text>
          </View>
        }
      />

      {/* FAB */}
      <TouchableOpacity
        onPress={() => navigation.navigate('CreateTournament')}
        className="absolute bottom-6 right-6 w-14 h-14 bg-primary-500 rounded-full items-center justify-center shadow-lg"
        activeOpacity={0.8}
      >
        <Plus size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}
