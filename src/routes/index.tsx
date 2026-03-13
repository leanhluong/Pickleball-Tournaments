import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import HomePage from '@/pages/HomePage';
import TournamentsPage from '@/pages/TournamentsPage';
import TournamentDetailPage from '@/pages/TournamentDetailPage';
import CreateTournamentPage from '@/pages/CreateTournamentPage';
import CommunityPage from '@/pages/CommunityPage';
import GameDetailPage from '@/pages/GameDetailPage';
import ProfilePage from '@/pages/ProfilePage';
import ChatPage from '@/pages/ChatPage';
import ChatRoomPage from '@/pages/ChatRoomPage';
import NotificationsPage from '@/pages/NotificationsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/register',
    Component: RegisterPage,
  },
  {
    path: '/',
    Component: ProtectedRoute,
    children: [
      {
        path: '',
        Component: Layout,
        children: [
          { index: true, Component: HomePage },
          { path: 'home', Component: HomePage },
          { path: 'tournaments', Component: TournamentsPage },
          { path: 'tournaments/create', Component: CreateTournamentPage },
          { path: 'tournaments/:id', Component: TournamentDetailPage },
          { path: 'community', Component: CommunityPage },
          { path: 'community/:id', Component: GameDetailPage },
          { path: 'profile', Component: ProfilePage },
          { path: 'profile/:id', Component: ProfilePage },
          { path: 'chat', Component: ChatPage },
          { path: 'chat/:id', Component: ChatRoomPage },
          { path: 'notifications', Component: NotificationsPage },
        ],
      },
    ],
  },
  {
    path: '*',
    element: (
      <div className="flex h-screen items-center justify-center bg-background">
        <h1 className="text-2xl font-bold text-destructive">404 — Không tìm thấy trang</h1>
      </div>
    ),
  },
]);
