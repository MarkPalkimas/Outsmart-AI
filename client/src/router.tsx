import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import PlayPage from './pages/PlayPage';
import LevelPage from './pages/LevelPage';
import LeaderboardPage from './pages/LeaderboardPage';
import ProfilePage from './pages/ProfilePage';
import MissionsPage from './pages/MissionsPage';
import ShopPage from './pages/ShopPage';
import AvatarPage from './pages/AvatarPage';
import LockerPage from './pages/LockerPage';
import SandboxPage from './pages/SandboxPage';

function RequireAuth() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    element: <RequireAuth />,
    children: [{
      element: <Layout />,
      children: [
        { path: '/', element: <DashboardPage /> },
        { path: '/play', element: <PlayPage /> },
        { path: '/levels/:id', element: <LevelPage /> },
        { path: '/missions', element: <MissionsPage /> },
        { path: '/shop', element: <ShopPage /> },
        { path: '/avatar', element: <AvatarPage /> },
        { path: '/locker', element: <LockerPage /> },
        { path: '/leaderboard', element: <LeaderboardPage /> },
        { path: '/profile', element: <ProfilePage /> },
        { path: '/sandbox', element: <SandboxPage /> },
      ],
    }],
  },
]);
