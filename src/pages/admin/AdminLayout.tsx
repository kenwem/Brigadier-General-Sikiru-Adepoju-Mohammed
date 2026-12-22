import React, { useCallback, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Briefcase,
  FileText,
  GraduationCap,
  Image,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Quote,
  Settings,
  X,
} from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import { useIdleTimeout } from '../../hooks/useIdleTimeout';

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/career', label: 'Military Career', icon: Briefcase },
  { to: '/admin/education', label: 'Education', icon: GraduationCap },
  { to: '/admin/publications', label: 'Research & Keynotes', icon: FileText },
  { to: '/admin/gallery', label: 'Gallery', icon: Image },
  { to: '/admin/honours', label: 'Honours & Awards', icon: Award },
  { to: '/admin/endorsements', label: 'Citations', icon: Quote },
  { to: '/admin/messages', label: 'Correspondence', icon: Mail },
  { to: '/admin/comments', label: 'Comments', icon: MessageSquare },
  { to: '/admin/settings', label: 'Site Settings', icon: Settings },
];

export const AdminLayout: React.FC = () => {
  const { adminUser, signOutAdmin, state } = useCMS();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleExpire = useCallback(() => {
    signOutAdmin();
    navigate('/admin/login', { replace: true });
  }, [signOutAdmin, navigate]);

  const { minutes, seconds, isExpiringSoon } = useIdleTimeout(Boolean(adminUser), handleExpire);

  const unreadCount = state.messages.filter((m) => m.status === 'Unread').length;
  const pendingComments = state.comments.filter((c) => c.status === 'pending').length;

  const activeLabel =
    NAV_ITEMS.find((item) => (item.end ? pathname === item.to : pathname.startsWith(item.to)))
      ?.label ?? 'Management Portal';

  const handleLogout = () => {
    signOutAdmin();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#f4f3ef] flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#161820] text-white flex flex-col transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="font-serif text-xl font-medium text-white">S. A. Mohammed</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#c8ad8c] mt-0.5">
              Management Portal
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden text-white/70 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 pt-4 pb-2">
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-[0.14em] text-[#d7c3aa] hover:bg-white/5 border border-white/10 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>View Public Site</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? 'bg-[#b59876]/20 text-[#d7c3aa] font-medium'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </span>
              {label === 'Correspondence' && unreadCount > 0 && (
                <span className="text-xs font-mono text-[#d7c3aa] tabular-nums">{unreadCount}</span>
              )}
              {label === 'Comments' && pendingComments > 0 && (
                <span className="text-xs font-mono text-[#d7c3aa] tabular-nums">
                  {pendingComments}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <p className="text-xs text-white/50 truncate px-2 mb-3">{adminUser?.email}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-xs uppercase tracking-[0.16em] text-white/80 hover:text-white border border-white/15 hover:bg-white/5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#e4e2dc] px-5 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden h-9 w-9 flex items-center justify-center border border-[#e4e2dc] text-[#171921]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h1 className="font-serif text-2xl font-medium text-[#171921] truncate">
              {activeLabel}
            </h1>
          </div>

          <div
            className={`px-3 py-1.5 text-xs font-mono tabular-nums border whitespace-nowrap ${
              isExpiringSoon
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-[#f6f6f3] border-[#e4e2dc] text-[#454854]'
            }`}
          >
            {isExpiringSoon ? 'Timeout: ' : 'Session: '}
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </header>

        <main className="flex-1 p-5 lg:p-8 max-w-[1320px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
