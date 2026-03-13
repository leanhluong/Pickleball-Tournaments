import React from 'react';
import { View, Text, TouchableOpacity, FlatList, RefreshControl } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import { notificationApi } from '@/api/notification.api';
import PageLayout from '@/components/layout/PageLayout';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorState from '@/components/ui/ErrorState';
import { ChevronLeft, Bell } from 'lucide-react-native';
import { timeAgo } from '@/lib/formatters';

type Props = NativeStackScreenProps<MainStackParamList, 'NotificationList'>;

export default function NotificationListScreen({ navigation }: Props) {
  const { data: notifications, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notificationApi.getAll().then((r) => r.data.data),
  });

  if (error) return <ErrorState onRetry={refetch} />;

  return (
    <PageLayout>
      <View className="flex-row items-center pt-14 pb-4 px-4 bg-surface">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Thông báo</Text>
      </View>

      {isLoading ? (
        <LoadingSpinner fullScreen />
      ) : (
        <FlatList
          data={notifications ?? []}
          keyExtractor={(item) => String(item.id)}
          refreshControl={<RefreshControl refreshing={isFetching} onRefresh={refetch} tintColor="#4F7CFF" />}
          renderItem={({ item }) => (
            <TouchableOpacity
              className={`flex-row p-4 border-b border-gray-700/50 ${item.isRead ? 'bg-surface' : 'bg-primary-500/10'}`}
              activeOpacity={0.8}
            >
              <View className="w-10 h-10 rounded-full bg-primary-500/20 items-center justify-center mr-3 mt-1">
                <Bell size={20} color="#4F7CFF" />
              </View>
              <View className="flex-1">
                <Text className={`text-base ${item.isRead ? 'text-gray-300' : 'text-white font-bold'}`}>
                  {item.title}
                </Text>
                <Text className="text-gray-400 text-sm mt-1">{item.body}</Text>
                <Text className="text-primary-400 text-xs mt-2">{timeAgo(item.createdAt)}</Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center pt-32">
              <Bell size={48} color="#374151" className="mb-4" />
              <Text className="text-gray-500">Bạn không có thông báo nào</Text>
            </View>
          }
        />
      )}
    </PageLayout>
  );
}
