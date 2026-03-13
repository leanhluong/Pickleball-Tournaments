import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, MessageCircle } from "lucide-react";
import {
  mockChatRooms,
  getInitials,
  timeAgo,
} from "@/data/mockData";

export default function ChatPage() {
  const [search, setSearch] = useState("");

  const filtered = mockChatRooms.filter((room) => {
    const name =
      room.type === "direct" ? room.otherUser?.name || "" : room.name || "";
    return name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-gray-800">Tin nhắn</h1>
          <p className="text-gray-400 text-sm">
            {mockChatRooms.reduce((acc, r) => acc + r.unreadCount, 0)} chưa đọc
          </p>
        </div>
        <button className="w-9 h-9 rounded-xl bg-green-600 flex items-center justify-center text-white hover:bg-green-700 transition-colors">
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm kiếm..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
      </div>

      {/* Chat rooms */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-20" />
          <p className="text-sm">Không có cuộc trò chuyện nào.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {filtered.map((room) => {
            const name =
              room.type === "direct"
                ? room.otherUser?.name || "Unknown"
                : room.name || "Nhóm";
            const avatarUrl =
              room.type === "direct" ? room.otherUser?.avatarUrl : null;
            const isOnline =
              room.type === "direct" ? room.otherUser?.isOnline : false;

            return (
              <Link
                key={room.id}
                to={`/chat/${room.id}`}
                className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white hover:shadow-sm transition-all cursor-pointer"
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
                    ) : room.type === "group" ? (
                      <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          {name.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                    ) : (
                      <span className="text-green-700 font-bold">
                        {getInitials(name)}
                      </span>
                    )}
                  </div>
                  {isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span
                      className={`text-sm truncate ${
                        room.unreadCount > 0 ? "font-semibold text-gray-900" : "font-medium text-gray-700"
                      }`}
                    >
                      {name}
                    </span>
                    <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                      {room.lastMessageAt ? timeAgo(room.lastMessageAt) : ""}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-xs truncate flex-1 ${
                        room.unreadCount > 0
                          ? "text-gray-700 font-medium"
                          : "text-gray-400"
                      }`}
                    >
                      {room.lastMessage
                        ? room.lastMessage.type === "system"
                          ? `🔔 ${room.lastMessage.content}`
                          : `${
                              room.type === "group"
                                ? `${room.lastMessage.senderName}: `
                                : ""
                            }${room.lastMessage.content}`
                        : "Chưa có tin nhắn"}
                    </p>
                    {room.unreadCount > 0 && (
                      <span className="ml-2 min-w-[20px] h-5 bg-green-600 text-white text-xs font-bold rounded-full flex items-center justify-center px-1 flex-shrink-0">
                        {room.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
