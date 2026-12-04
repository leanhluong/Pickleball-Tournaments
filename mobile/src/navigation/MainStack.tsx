import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator';

// Modal/Push screens
import TournamentDetailScreen from '@/features/tournament/screens/TournamentDetailScreen';
import BracketViewScreen from '@/features/tournament/screens/BracketViewScreen';
import TournamentManageScreen from '@/features/tournament/screens/TournamentManageScreen';
import CreateTournamentScreen from '@/features/tournament/screens/CreateTournamentScreen';
import ScoreInputScreen from '@/features/tournament/screens/ScoreInputScreen';
import GameDetailScreen from '@/features/community/screens/GameDetailScreen';
import CreateGameScreen from '@/features/community/screens/CreateGameScreen';
import ChatDetailScreen from '@/features/chat/screens/ChatDetailScreen';
import NotificationListScreen from '@/features/notification/screens/NotificationListScreen';
import UserProfileScreen from '@/features/profile/screens/UserProfileScreen';
import EditProfileScreen from '@/features/profile/screens/EditProfileScreen';

export type MainStackParamList = {
  BottomTabs: undefined;
  // Tournament Modals
  TournamentDetail: { tournamentId: number };
  BracketView: { tournamentId: number };
  TournamentManage: { tournamentId: number };
  CreateTournament: undefined;
  ScoreInput: { matchId: number; tournamentId: number };
  // Community Modals
  GameDetail: { gameId: number };
  CreateGame: undefined;
  // Chat Modals
  ChatDetail: { conversationId: number; name?: string };
  // Notification
  NotificationList: undefined;
  // Profile Modals
  UserProfile: { userId: number };
  EditProfile: undefined;
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export function MainStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#1A1D2E' },
      }}
    >
      <Stack.Screen name="BottomTabs" component={BottomTabNavigator} />

      {/* Tournament */}
      <Stack.Screen
        name="TournamentDetail"
        component={TournamentDetailScreen}
        options={{ presentation: 'card' }}
      />
      <Stack.Screen
        name="BracketView"
        component={BracketViewScreen}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen
        name="TournamentManage"
        component={TournamentManageScreen}
        options={{ presentation: 'card' }}
      />
      <Stack.Screen
        name="CreateTournament"
        component={CreateTournamentScreen}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen
        name="ScoreInput"
        component={ScoreInputScreen}
        options={{ presentation: 'modal' }}
      />

      {/* Community */}
      <Stack.Screen
        name="GameDetail"
        component={GameDetailScreen}
        options={{ presentation: 'card' }}
      />
      <Stack.Screen
        name="CreateGame"
        component={CreateGameScreen}
        options={{ presentation: 'modal' }}
      />

      {/* Chat */}
      <Stack.Screen
        name="ChatDetail"
        component={ChatDetailScreen}
        options={{ presentation: 'card' }}
      />

      {/* Notifications */}
      <Stack.Screen
        name="NotificationList"
        component={NotificationListScreen}
        options={{ presentation: 'card' }}
      />

      {/* Profile */}
      <Stack.Screen
        name="UserProfile"
        component={UserProfileScreen}
        options={{ presentation: 'card' }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}
