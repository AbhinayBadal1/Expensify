// src/components/Layout.jsx
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import MobileNav from './MobileNav';
import MobileHeader from './MobileHeader';
import DesktopHeader from './DesktopHeader';

export default function Layout({ profile }) {
  return (
    <div className="flex min-h-screen bg-surface">
      {/* Desktop Sidebar */}
      <Navbar profile={profile} />

      {/* Main content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden pb-16 lg:pb-0">
        <MobileHeader profile={profile} />
        <DesktopHeader />
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <MobileNav />
    </div>
  );
}
