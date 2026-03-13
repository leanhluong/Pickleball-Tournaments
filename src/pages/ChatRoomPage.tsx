import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Send, Image, Phone, MoreVertical } from "lucide-react";
import {
  mockChatRooms,
  mockMessages,
  CURRENT_USER_ID,
  getInitials,
  timeAgo,
} from "@/data/mockData";
import { useApp } from "@/context/AppContext";

export default function ChatRoomPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentUser } = useApp();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const room = mockChatRooms.find((r) => r.id === id);
  const [messages, setMessages] = useState(mockMessages[id || ""] || []);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const name =
    room?.type === "direct"
      ? room.otherUser?.name || "Unknown"
      : room?.name || "Nhóm";

  const isOnline = room?.type === "direct" ? room.otherUser?.isOnline : undefined;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const content = input.trim();
    if (!content || sending) return;
    setSending(true);
    const newMsg = {
      id: `msg-new-${Date.now()}`,
      chatRoomId: id!,
      sender: {
        id: CURRENT_USER_ID,
        name: currentUser?.name || "Bạn",
        avatarUrl: currentUser?.avatarUrl || null,
      },
      type: "text",
      content,
      imageUrl: null,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev: any[]) => [...prev, newMsg]);
    setInput("");
    setSending(false);

    // Simulate reply after 1.5s
    setTimeout(() => {
      const replyMsg = {
        id: `msg-reply-${Date.now()}`,
        chatRoomId: id!,
        sender: {
          id: "user-002",
          name: name,
          avatarUrl: null,
        },
        type: "text",
        content: getAutoReply(content),
        imageUrl: null,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev: any[]) => [...prev, replyMsg]);
    }, 1500);
  };

  if (!room) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 px-4 py-8">
        <p className="text-gray-400 mb-4">Không tìm thấy cuộc trò chuyện.</p>
        <Link to="/chat" className="text-green-600 hover:underline text-sm">
          ← Quay lại
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-56px)] lg:h-screen max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-100 z-10">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-600"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
            {room.type === "group" ? (
              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs">{name.slice(0, 2).toUpperCase()}</span>
              </div>
            ) : (
              <span className="text-green-700 font-bold text-sm">{getInitials(name)}</span>
            )}
          </div>
          {isOnline && (
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-gray-800 text-sm truncate">{name}</div>
          <div className="text-xs text-gray-400">
            {room.type === "group"
              ? `${room.memberCount} thành viên`
              : isOnline
              ? "Đang hoạt động"
              : "Ngoại tuyến"}
          </div>
        </div>
        <button className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-400">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-gray-50">
        {messages.length === 0 && (
          <div className="text-center text-gray-300 text-sm py-8">
            Bắt đầu cuộc trò chuyện!
          </div>
        )}
        {messages.map((msg: any, idx: number) => {
          const isMe = msg.sender?.id === CURRENT_USER_ID;
          const isSystem = msg.type === "system";
          const showAvatar =
            !isMe && !isSystem && (idx === 0 || messages[idx - 1]?.sender?.id !== msg.sender?.id);

          if (isSystem) {
            return (
              <div key={msg.id} className="text-center">
                <span className="text-xs text-gray-400 bg-white px-3 py-1 rounded-full border border-gray-100">
                  {msg.content}
                </span>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : "flex-row"}`}
            >
              {!isMe && (
                <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {msg.sender?.avatarUrl ? (
                    <img src={msg.sender.avatarUrl} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[9px] font-bold text-green-700">
                      {getInitials(msg.sender?.name || "?")}
                    </span>
                  )}
                </div>
              )}
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                  isMe
                    ? "bg-green-600 text-white rounded-br-sm"
                    : "bg-white text-gray-800 shadow-sm rounded-bl-sm border border-gray-100"
                }`}
              >
                {room.type === "group" && !isMe && (
                  <div className="text-xs font-medium text-green-600 mb-0.5">
                    {msg.sender?.name}
                  </div>
                )}
                {msg.type === "image" ? (
                  <img
                    src={msg.imageUrl}
                    alt=""
                    className="rounded-lg max-w-full"
                  />
                ) : (
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                )}
                <div
                  className={`text-[10px] mt-1 ${
                    isMe ? "text-green-200 text-right" : "text-gray-400"
                  }`}
                >
                  {timeAgo(msg.createdAt)}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-100 px-4 py-3 safe-bottom">
        <div className="flex items-end gap-2">
          <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 text-gray-400 hover:bg-gray-200 flex-shrink-0">
            <Image className="w-4 h-4" />
          </button>
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Nhập tin nhắn..."
              rows={1}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none leading-relaxed"
              style={{ maxHeight: "120px" }}
            />
          </div>
          <button
            onClick={sendMessage}
            disabled={!input.trim() || sending}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-green-600 text-white hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function getAutoReply(msg: string): string {
  const replies = [
    "OK nhé! 👍",
    "Mình sẽ cố gắng!",
    "Hẹn gặp bạn tại sân!",
    "Được rồi, mình xác nhận.",
    "Cảm ơn bạn nhé! 🙏",
    "Tốt quá! Mình sẵn sàng.",
    "Bạn chơi hay lắm hôm trước!",
    "Hẹn nhau lần sau nhé!",
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}
