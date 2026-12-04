import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import PageLayout from '@/components/layout/PageLayout';
import { ChevronLeft } from 'lucide-react-native';

type Props = NativeStackScreenProps<MainStackParamList, 'ChatDetail'>;

export default function ChatDetailScreen({ navigation, route }: Props) {
  const { conversationId, name } = route.params;

  return (
    <PageLayout withKeyboard>
      <View className="flex-row items-center pt-14 pb-4 bg-surface px-4">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-bold flex-1" numberOfLines={1}>
          {name || `Hội thoại ${conversationId}`}
        </Text>
      </View>
      <View className="flex-1 bg-surface-light items-center justify-center">
        <Text className="text-gray-400">Chức năng đang được phát triển (Phase 2)</Text>
      </View>
    </PageLayout>
  );
}
