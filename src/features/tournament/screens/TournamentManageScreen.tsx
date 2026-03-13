import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import { tournamentApi } from '@/api/tournament.api';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorState from '@/components/ui/ErrorState';
import { ChevronLeft, Users, Calendar, Award } from 'lucide-react-native';

type Props = NativeStackScreenProps<MainStackParamList, 'TournamentManage'>;

export default function TournamentManageScreen({ navigation, route }: Props) {
  const { tournamentId } = route.params;

  const { data: tournament, isLoading, error, refetch } = useQuery({
    queryKey: ['tournament', 'detail', tournamentId],
    queryFn: () => tournamentApi.getById(tournamentId).then((r) => r.data.data),
  });

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (error) return <ErrorState onRetry={refetch} />;

  const menuItems = [
    { icon: <Users size={24} color="#4F7CFF" />, label: 'Yêu cầu tham gia', count: 0 },
    { icon: <Users size={24} color="#4F7CFF" />, label: 'Người tham gia', count: tournament?.currentParticipants ?? 0 },
    { icon: <Calendar size={24} color="#4F7CFF" />, label: 'Lịch thi đấu', count: 0 },
    { icon: <Award size={24} color="#4F7CFF" />, label: 'Kết quả', count: 0 },
  ];

  return (
    <View className="flex-1 bg-surface">
      <View className="flex-row items-center pt-14 px-4 pb-4 justify-between">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
            <ChevronLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text className="text-white text-lg font-bold" numberOfLines={1}>
            Quản lý: {tournament?.name}
          </Text>
        </View>
      </View>

      <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingBottom: 32 }}>
        {menuItems.map((item, i) => (
          <TouchableOpacity
            key={i}
            className="flex-row items-center justify-between bg-surface-light rounded-xl p-4 mb-3"
            activeOpacity={0.8}
          >
            <View className="flex-row items-center gap-3">
              {item.icon}
              <Text className="text-white font-medium">{item.label}</Text>
            </View>
            <View className="flex-row items-center gap-2">
              {item.count > 0 && (
                <View className="bg-primary-500/20 px-2 py-0.5 rounded-full">
                  <Text className="text-primary-400 text-xs">{item.count}</Text>
                </View>
              )}
              <Text className="text-gray-500">›</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
