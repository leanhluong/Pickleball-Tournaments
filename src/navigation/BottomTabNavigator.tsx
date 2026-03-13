import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Trophy, Users, MessageCircle, User } from 'lucide-react-native';
import { useNotificationStore } from '@/stores/notification.store';
import HomeScreen from '@/features/home/screens/HomeScreen';
import TournamentListScreen from '@/features/tournament/screens/TournamentListScreen';
import CommunityLobbyScreen from '@/features/community/screens/CommunityLobbyScreen';
import ChatListScreen from '@/features/chat/screens/ChatListScreen';
import MyProfileScreen from '@/features/profile/screens/MyProfileScreen';

export type BottomTabParamList = {
  Home: undefined;
  Tournaments: undefined;
  Community: undefined;
  Chat: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const TAB_ICON_SIZE = 24;
const ACTIVE_COLOR = '#4F7CFF';
const INACTIVE_COLOR = '#6B7280';

export function BottomTabNavigator() {
  const { unreadCount } = useNotificationStore();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1A1D2E',
          borderTopColor: '#2D3147',
          borderTopWidth: 1,
          paddingBottom: 8,
          height: 64,
        },
        tabBarActiveTintColor: ACTIVE_COLOR,
        tabBarInactiveTintColor: INACTIVE_COLOR,
        tabBarLabelStyle: { fontSize: 11, marginTop: 2 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ color }) => (
            <Home size={TAB_ICON_SIZE} color={color} />
          ),
          tabBarBadge: unreadCount > 0 ? unreadCount : undefined,
        }}
      />
      <Tab.Screen
        name="Tournaments"
        component={TournamentListScreen}
        options={{
          title: 'Giải đấu',
          tabBarIcon: ({ color }) => (
            <Trophy size={TAB_ICON_SIZE} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Community"
        component={CommunityLobbyScreen}
        options={{
          title: 'Cộng đồng',
          tabBarIcon: ({ color }) => (
            <Users size={TAB_ICON_SIZE} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatListScreen}
        options={{
          title: 'Tin nhắn',
          tabBarIcon: ({ color }) => (
            <MessageCircle size={TAB_ICON_SIZE} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={MyProfileScreen}
        options={{
          title: 'Hồ sơ',
          tabBarIcon: ({ color }) => (
            <User size={TAB_ICON_SIZE} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
