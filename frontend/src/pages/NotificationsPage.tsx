import { Link } from "react-router-dom";
import {
  Bell,
  CheckCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { timeAgo } from "@/data/mockData";

function getNotifIcon(type: string) {
  const iconMap: Record<string, { emoji: string; color: string }> = {
    tournament_invite: { emoji: "🏆", color: "bg-green-100 text-green-600" },
    request_approved: { emoji: "✅", color: "bg-green-100 text-green-600" },
    request_rejected: { emoji: "❌", color: "bg-red-100 text-red-500" },
    tournament_started: { emoji: "🚀", color: "bg-orange-100 text-orange-600" },
    match_scheduled: { emoji: "⚔️", color: "bg-blue-100 text-blue-600" },
    match_result: { emoji: "📊", color: "bg-purple-100 text-purple-600" },
    tournament_completed: { emoji: "🏆", color: "bg-yellow-100 text-yellow-600" },
    tournament_cancelled: { emoji: "🚫", color: "bg-red-100 text-red-500" },
    game_invite: { emoji: "🎮", color: "bg-cyan-100 text-cyan-600" },
    new_message: { emoji: "💬", color: "bg-blue-100 text-blue-600" },
    new_follower: { emoji: "👤", color: "bg-pink-100 text-pink-600" },
  };
  return iconMap[type] || { emoji: "🔔", color: "bg-gray-100 text-gray-600" };
}

function getNotifLink(notif: any): string {
  const data = notif.data || {};
  if (data.tournamentId) return `/tournaments/${data.tournamentId}`;
  if (data.gameId) return `/community/${data.gameId}`;
  if (data.chatRoomId) return `/chat/${data.chatRoomId}`;
  if (data.userId) return `/profile/${data.userId}`;
  return "/notifications";
}

export default function NotificationsPage() {
  const { notifications, unreadNotifCount, markNotifRead, markAllNotifsRead } =
    useApp();

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-gray-800">Thông báo</h1>
          {unreadNotifCount > 0 && (
            <p className="text-gray-400 text-sm">{unreadNotifCount} chưa đọc</p>
          )}
        </div>
        {unreadNotifCount > 0 && (
          <button
            onClick={markAllNotifsRead}
            className="flex items-center gap-1.5 text-sm text-green-600 hover:text-green-700 font-medium"
          >
            <CheckCheck className="w-4 h-4" />
            Đọc tất cả
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Bell className="w-12 h-12 mx-auto mb-3 opacity-20" />
          <p>Không có thông báo nào.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {notifications.map((notif) => {
            const { emoji, color } = getNotifIcon(notif.type);
            const link = getNotifLink(notif);

            return (
              <Link
                key={notif.id}
                to={link}
                onClick={() => markNotifRead(notif.id)}
                className={`flex items-start gap-3 p-4 rounded-2xl transition-all ${
                  !notif.isRead
                    ? "bg-green-50 hover:bg-green-100/50"
                    : "bg-white hover:bg-gray-50"
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl ${color}`}
                >
                  {emoji}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-sm mb-0.5 leading-snug ${
                      !notif.isRead ? "font-semibold text-gray-800" : "font-medium text-gray-700"
                    }`}
                  >
                    {notif.title}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                    {notif.body}
                  </p>
                  <div className="text-xs text-gray-300 mt-1">{timeAgo(notif.createdAt)}</div>
                </div>

                {/* Unread dot */}
                {!notif.isRead && (
                  <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0 mt-2" />
                )}
              </Link>
            );
          })}
        </div>
      )}

      {/* Notification settings hint */}
      <div className="mt-6 p-4 bg-gray-50 rounded-xl text-center">
        <p className="text-xs text-gray-400">
          Thông báo push được gửi qua Firebase Cloud Messaging.
          <br />
          Bật thông báo để không bỏ lỡ giải đấu và tin nhắn.
        </p>
      </div>
    </div>
  );
}