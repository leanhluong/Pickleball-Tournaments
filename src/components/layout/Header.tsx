import { NavLink } from "react-router-dom";
import { Bell, MessageCircle, Zap, User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getInitials } from "@/data/mockData";
import { ThemeToggle } from "@/components/ThemeToggle";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export function Header({ title }: HeaderProps) {
  const { currentUser, unreadNotifCount, totalUnreadMessages } = useApp();

  return (
    <header className="lg:hidden sticky top-0 z-20 bg-background border-b border-border">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo / Title */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-green-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-green-700 font-semibold text-sm">
            {title || "Pickleball VN"}
          </span>
        </div>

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
          <NavLink
            to="/profile"
            className="w-9 h-9 flex items-center justify-center"
          >
            <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
              {currentUser?.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-green-700 text-[10px] font-bold">
                  {currentUser ? getInitials(currentUser.name) : <User className="w-3 h-3" />}
                </span>
              )}
            </div>
          </NavLink>
        </div>
      </div>
    </header>
  );
}


