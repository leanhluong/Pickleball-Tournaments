import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { BottomTabParamList } from '@/navigation/BottomTabNavigator';
import PageLayout from '@/components/layout/PageLayout';
import { Bell, MapPin } from 'lucide-react-native';

type Props = BottomTabScreenProps<BottomTabParamList, 'Community'>;

export default function CommunityLobbyScreen({ navigation }: Props) {
  return (
    <PageLayout>
      <View className="flex-row items-center justify-between pt-12 pb-4">
        <Text className="text-white text-2xl font-bold">Cộng đồng</Text>
      </View>

      <View className="flex-1 items-center justify-center">
        <MapPin size={48} color="#374151" className="mb-4" />
        <Text className="text-white text-lg font-semibold">Tìm trận đấu gần bạn</Text>
        <Text className="text-gray-400 mt-2 text-center px-8">
          Tính năng này sẽ được ra mắt trong Phase 2. Bạn có thể tìm và tham gia các trận đấu ngẫu nhiên quanh khu vực của mình.
        </Text>
        
        <TouchableOpacity
          className="mt-6 bg-primary-500/20 border border-primary-500/30 px-6 py-3 rounded-xl"
          onPress={() => navigation.navigate('CreateGame' as any)}
        >
          <Text className="text-primary-400 font-semibold">Tạo trận mới (Demo)</Text>
        </TouchableOpacity>
      </View>
    </PageLayout>
  );
}
