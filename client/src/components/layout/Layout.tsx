import { Outlet } from 'react-router-dom';
import TopNav from './TopNav';
import BottomNav from './BottomNav';
import ToastContainer from '../ui/ToastContainer';

export default function Layout() {
  return (
    <div className="min-h-screen bg-surface-alt flex flex-col">
      <TopNav />
      {/* pb-20 on mobile to clear the fixed bottom nav + safe area */}
      <main className="flex-1 overflow-x-hidden pb-20 md:pb-0">
        <Outlet />
      </main>
      <BottomNav />
      <ToastContainer />
    </div>
  );
}
