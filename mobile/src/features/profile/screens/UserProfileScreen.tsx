import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import PageLayout from '@/components/layout/PageLayout';
import { ChevronLeft } from 'lucide-react-native';

type Props = NativeStackScreenProps<MainStackParamList, 'UserProfile'>;

export default function UserProfileScreen({ navigation, route }: Props) {
  const { userId } = route.params;

  return (
    <PageLayout>
      <View className="flex-row items-center pt-14 pb-4">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
          <ChevronLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Hồ sơ người dùng</Text>
      </View>
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-400">User ID: {userId}</Text>
        <Text className="text-gray-400 mt-2">Chức năng đang được phát triển</Text>
      </View>
    </PageLayout>
  );
}
