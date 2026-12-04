import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  Trophy,
  Users,
  MessageCircle,
  Bell,
  User,
  LogOut,
  Zap,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { useApp } from "@/context/AppContext";
import { getInitials } from "@/data/mockData";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useLogout } from "@/hooks/useAuth";

const navItems = [
  { to: "/", icon: Home, label: "Trang chủ", end: true },
  { to: "/tournaments", icon: Trophy, label: "Giải đấu" },
  { to: "/community", icon: Users, label: "Giao hữu" },
  { to: "/chat", icon: MessageCircle, label: "Tin nhắn" },
  { to: "/notifications", icon: Bell, label: "Thông báo" },
  { to: "/profile", icon: User, label: "Hồ sơ" },
];

export function Sidebar() {
  const user = useAuthStore(s => s.user);
  const { unreadNotifCount, totalUnreadMessages } = useApp();
  const logout = useLogout();

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-background border-r border-border fixed top-0 left-0 z-30">
      {/* Logo - Match header height */}
      <div className="flex items-center gap-3 px-6 py-3 border-b border-border h-14">
        <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center shadow-sm flex-shrink-0">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div className="min-w-0">
          <div className="text-green-700 text-xs font-bold leading-tight">PICKLEBALL</div>
          <div className="text-muted-foreground text-[10px] leading-tight">Vietnam</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm relative ${
                isActive
                  ? "bg-green-50 text-green-700 font-medium dark:bg-green-950 dark:text-green-400"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`
            }
          >
            <Icon className="w-4.5 h-4.5 flex-shrink-0" />
            <span>{label}</span>
            {label === "Thông báo" && unreadNotifCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                {unreadNotifCount}
              </span>
            )}
            {label === "Tin nhắn" && totalUnreadMessages > 0 && (
              <span className="ml-auto bg-blue-500 text-white text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                {totalUnreadMessages}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom section: Theme toggle + user info */}
      <div className="border-t border-border p-3 space-y-1">
        {/* Dark mode toggle */}
        <ThemeToggle variant="full" />

        {/* User info + logout */}
        {user && (
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-green-700 text-xs font-bold">
                  {getInitials(user.name)}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-foreground truncate font-medium">{user.name}</div>
              <div className="text-xs text-muted-foreground truncate">{user.email}</div>
            </div>
            <button
              onClick={logout}
              className="text-muted-foreground hover:text-destructive transition-colors"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
