import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import { tournamentApi } from '@/api/tournament.api';
import { formatDate } from '@/lib/formatters';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorState from '@/components/ui/ErrorState';
import Badge from '@/components/ui/Badge';
import { ChevronLeft, Settings, Trophy } from 'lucide-react-native';

type Props = NativeStackScreenProps<MainStackParamList, 'TournamentDetail'>;

export default function TournamentDetailScreen({ navigation, route }: Props) {
  const { tournamentId } = route.params;

  const { data: tournament, isLoading, error, refetch } = useQuery({
    queryKey: ['tournament', 'detail', tournamentId],
    queryFn: () => tournamentApi.getById(tournamentId).then((r) => r.data.data),
  });

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error || !tournament) return <ErrorState onRetry={refetch} />;

  return (
    <View className="flex-1 bg-surface">
      {/* Banner */}
      <View className="h-48 bg-primary-500/20 items-center justify-center">
        {tournament.bannerUrl ? (
          <Image source={{ uri: tournament.bannerUrl }} className="w-full h-full" resizeMode="cover" />
        ) : (
          <Trophy size={64} color="#4F7CFF" />
        )}
        {/* Back button */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="absolute top-12 left-4 w-10 h-10 bg-surface/80 rounded-full items-center justify-center"
        >
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>
        {/* Manage button */}
        <TouchableOpacity
          onPress={() => navigation.navigate('TournamentManage', { tournamentId })}
          className="absolute top-12 right-4 w-10 h-10 bg-surface/80 rounded-full items-center justify-center"
        >
          <Settings size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        {/* Title & Badge */}
        <View className="flex-row items-start justify-between mb-2">
          <Text className="text-white text-xl font-bold flex-1 mr-2">{tournament.name}</Text>
          <Badge label={tournament.status} variant="primary" />
        </View>

        <Text className="text-gray-400 text-sm mb-4">{tournament.description}</Text>

        {/* Info Grid */}
        <View className="bg-surface-light rounded-xl p-4 mb-4 gap-3">
          <View className="flex-row justify-between">
            <Text className="text-gray-400">Loại</Text>
            <Text className="text-white font-medium">{tournament.type === 'singles' ? 'Đơn' : 'Đôi'}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-gray-400">Ngày bắt đầu</Text>
            <Text className="text-white font-medium">{formatDate(tournament.startDate)}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-gray-400">Địa điểm</Text>
            <Text className="text-white font-medium">{tournament.location ?? 'Chưa xác định'}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-gray-400">Người tham gia</Text>
            <Text className="text-white font-medium">
              {tournament.currentParticipants}/{tournament.maxParticipants}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="gap-3">
          <TouchableOpacity
            onPress={() => navigation.navigate('BracketView', { tournamentId })}
            className="bg-primary-500/20 border border-primary-500/30 rounded-xl py-3 items-center"
          >
            <Text className="text-primary-400 font-semibold">Xem bracket</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('ScoreInput', { matchId: 0, tournamentId })}
            className="bg-primary-500 rounded-xl py-3 items-center"
          >
            <Text className="text-white font-semibold">Nhập điểm</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
