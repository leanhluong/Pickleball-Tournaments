import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Bell, MessageCircle, Zap, User, LogOut, ChevronDown } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { useApp } from "@/context/AppContext";
import { getInitials } from "@/data/mockData";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useLogout } from "@/hooks/useAuth";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export function Header({ title }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const user = useAuthStore(s => s.user);
  const { unreadNotifCount, totalUnreadMessages } = useApp();
  const logout = useLogout();

  return (
    <header className="sticky top-0 z-20 bg-background border-b border-border">
      <div className="flex items-center justify-between px-4 py-3 h-14">
        {/* Spacer */}
        <div className="w-8" />

        {/* Actions */}
        <div className="flex items-center gap-1">
          {/* Dark mode toggle */}
          <ThemeToggle />

          <NavLink
            to="/chat"
            className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-accent text-muted-foreground"
          >
            <MessageCircle className="w-5 h-5" />
            {totalUnreadMessages > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full" />
            )}
          </NavLink>
          <NavLink
            to="/notifications"
            className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-accent text-muted-foreground"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifCount > 0 && (
              <span className="absolute top-1 right-1 bg-red-500 text-white text-[9px] font-bold rounded-full min-w-[14px] h-[14px] flex items-center justify-center px-0.5">
                {unreadNotifCount}
              </span>
            )}
          </NavLink>

          {/* User dropdown */}
          {user && (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-accent transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-green-700 text-[10px] font-bold">
                      {getInitials(user.name)}
                    </span>
                  )}
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>

              {/* Dropdown menu */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-background border border-border rounded-xl shadow-lg overflow-hidden">
                  <NavLink
                    to="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-accent text-sm"
                  >
                    <User className="w-4 h-4" />
                    Hồ sơ của tôi
                  </NavLink>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-accent text-sm text-destructive"
                  >
                    <LogOut className="w-4 h-4" />
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}


