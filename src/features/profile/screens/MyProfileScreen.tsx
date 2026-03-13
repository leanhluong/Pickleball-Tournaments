import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { BottomTabParamList } from '@/navigation/BottomTabNavigator';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import { useAuthStore } from '@/stores/auth.store';
import { authApi } from '@/api/auth.api';
import PageLayout from '@/components/layout/PageLayout';
import Button from '@/components/ui/Button';
import { Settings, LogOut, ChevronRight, User as UserIcon } from 'lucide-react-native';
import Toast from 'react-native-toast-message';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Profile'>,
  NativeStackScreenProps<MainStackParamList>
>;

export default function MyProfileScreen({ navigation }: Props) {
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch (e) {
      // ignore
    } finally {
      logout();
      Toast.show({ type: 'success', text1: 'Đã đăng xuất' });
    }
  };

  const menuItems = [
    { icon: <UserIcon size={22} color="#4F7CFF" />, label: 'Chỉnh sửa hồ sơ', route: 'EditProfile' },
    { icon: <Settings size={22} color="#4F7CFF" />, label: 'Cài đặt tài khoản', route: null },
  ];

  return (
    <PageLayout withScroll>
      {/* Header */}
      <View className="pt-12 pb-6 items-center">
        <View className="w-24 h-24 bg-surface-light rounded-full items-center justify-center mb-4 border-2 border-primary-500">
          <Text className="text-3xl font-bold text-primary-400">
            {user?.fullName?.charAt(0).toUpperCase() ?? 'U'}
          </Text>
        </View>
        <Text className="text-white text-2xl font-bold">{user?.fullName}</Text>
        <Text className="text-gray-400 text-sm mt-1">@{user?.username}</Text>
        
        {/* Stats */}
        <View className="flex-row mt-6 w-full justify-center gap-12">
          <View className="items-center">
            <Text className="text-white text-xl font-bold">{user?.followersCount ?? 0}</Text>
            <Text className="text-gray-400 text-xs">Người theo dõi</Text>
          </View>
          <View className="items-center">
            <Text className="text-white text-xl font-bold">{user?.followingCount ?? 0}</Text>
            <Text className="text-gray-400 text-xs">Đang theo dõi</Text>
          </View>
        </View>
      </View>

      {/* Menu */}
      <View className="bg-surface-light rounded-2xl overflow-hidden mt-4">
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => item.route ? navigation.navigate(item.route as any) : null}
            className={`flex-row items-center justify-between p-4 ${
              index < menuItems.length - 1 ? 'border-b border-gray-700/50' : ''
            }`}
            activeOpacity={0.7}
          >
            <View className="flex-row items-center gap-3">
              {item.icon}
              <Text className="text-white font-medium text-base">{item.label}</Text>
            </View>
            <ChevronRight size={20} color="#6B7280" />
          </TouchableOpacity>
        ))}
      </View>

      <Button
        title="Đăng xuất"
        variant="danger"
        onPress={handleLogout}
        className="mt-8"
      />
    </PageLayout>
  );
}
