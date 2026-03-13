import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import PageLayout from '@/components/layout/PageLayout';
import { ChevronLeft } from 'lucide-react-native';

type Props = NativeStackScreenProps<MainStackParamList, 'GameDetail'>;

export default function GameDetailScreen({ navigation, route }: Props) {
  return (
    <PageLayout>
      <View className="flex-row items-center pt-14 pb-4">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Chi tiết trận đấu {route.params.gameId}</Text>
      </View>
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-400">Chức năng đang được phát triển (Phase 2)</Text>
      </View>
    </PageLayout>
  );
}
