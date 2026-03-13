import { NavLink } from "react-router-dom";
import { Home, Trophy, Users, MessageCircle, Bell } from "lucide-react";
import { useApp } from "@/context/AppContext";

const navItems = [
  { to: "/", icon: Home, label: "Home", end: true },
  { to: "/tournaments", icon: Trophy, label: "Giải đấu" },
  { to: "/community", icon: Users, label: "Giao hữu" },
  { to: "/chat", icon: MessageCircle, label: "Chat" },
  { to: "/notifications", icon: Bell, label: "Thông báo" },
];

export function BottomNav() {
  const { unreadNotifCount, totalUnreadMessages } = useApp();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 safe-bottom">
      <div className="flex items-center justify-around px-2 py-1">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all relative ${
                isActive
                  ? "text-green-600"
                  : "text-gray-400 hover:text-gray-600"
              }`
            }
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {label === "Thông báo" && unreadNotifCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[14px] h-[14px] flex items-center justify-center px-0.5">
                  {unreadNotifCount}
                </span>
              )}
              {label === "Chat" && totalUnreadMessages > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-blue-500 text-white text-[10px] font-bold rounded-full min-w-[14px] h-[14px] flex items-center justify-center px-0.5">
                  {totalUnreadMessages}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
