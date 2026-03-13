import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { BottomTabParamList } from '@/navigation/BottomTabNavigator';
import PageLayout from '@/components/layout/PageLayout';
import { MessageCircle } from 'lucide-react-native';

type Props = BottomTabScreenProps<BottomTabParamList, 'Chat'>;

export default function ChatListScreen({ navigation }: Props) {
  return (
    <PageLayout>
      <View className="flex-row items-center justify-between pt-12 pb-4">
        <Text className="text-white text-2xl font-bold">Tin nhắn</Text>
      </View>
      <View className="flex-1 items-center justify-center">
        <MessageCircle size={48} color="#374151" className="mb-4" />
        <Text className="text-gray-400 mt-2 text-center px-8">
          Hộp thư đến của bạn (Phase 2).
        </Text>
      </View>
    </PageLayout>
  );
}
