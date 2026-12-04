import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Users,
  Star,
  CheckCircle,
  LogOut,
  Settings,
  UserCheck,
  Clock3,
} from "lucide-react";
import {
  getCommunityGameById,
  getStatusLabel,
  getStatusColor,
  getInitials,
  skillLevelLabel,
  CURRENT_USER_ID,
} from "@/data/mockData";

function skillLabel(level: string): string {
  const map: Record<string, string> = {
    any: "Mọi trình độ",
    beginner: "Cơ bản",
    intermediate: "Trung bình",
    advanced: "Nâng cao",
  };
  return map[level] || level;
}

export default function GameDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [joinLoading, setJoinLoading] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
  const [hasLeft, setHasLeft] = useState(false);

  const game = id ? getCommunityGameById(id) : null;
  if (!game) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 px-4 py-8">
        <p className="text-gray-400 mb-4">Không tìm thấy game.</p>
        <Link to="/community" className="text-green-600 hover:underline text-sm">
          ← Quay lại
        </Link>
      </div>
    );
  }

  const isCreator = game.creator.id === CURRENT_USER_ID;
  const myStatus = hasJoined ? "confirmed" : hasLeft ? null : game.myStatus;
  const canJoin = !isCreator && !myStatus && (game.status === "open" || game.status === "full");

  const handleJoin = async () => {
    setJoinLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setJoinLoading(false);
    setHasJoined(true);
  };

  const handleLeave = async () => {
    setJoinLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setJoinLoading(false);
    setHasJoined(false);
    setHasLeft(true);
  };

  const scheduledDate = new Date(game.scheduledAt);
  const isFull = game.currentPlayers >= game.maxPlayers;

  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 px-4 pt-4 pb-6 relative">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className={`text-xs px-2.5 py-1 rounded-full mb-2 inline-block ${getStatusColor(game.status)}`}>
              {getStatusLabel(game.status)}
            </span>
            <h2 className="text-white font-bold mb-1">{game.title}</h2>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Key info */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>{game.location.address}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>
              {scheduledDate.toLocaleDateString("vi-VN", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              lúc{" "}
              {scheduledDate.toLocaleTimeString("vi-VN", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>
              <span className={`font-semibold ${isFull ? "text-red-500" : "text-green-600"}`}>
                {game.currentPlayers}
              </span>
              /{game.maxPlayers} người
              {isFull && " (Đã đầy)"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Star className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>Trình độ: <span className="font-medium">{skillLabel(game.skillLevel)}</span></span>
          </div>
          <div className="flex items-center gap-4 pt-2 border-t border-gray-50 text-xs text-gray-500">
            <span className="px-2 py-1 bg-gray-100 rounded-full">
              {game.gameType === "singles" ? "Đơn" : "Đôi"}
            </span>
          </div>
        </div>

        {/* Description */}
        {game.description && (
          <div className="bg-white rounded-2xl border border-gray-100 p-4">
            <h4 className="font-semibold text-gray-700 text-sm mb-2">Mô tả</h4>
            <p className="text-gray-500 text-sm leading-relaxed">{game.description}</p>
          </div>
        )}

        {/* Creator */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <h4 className="font-semibold text-gray-700 text-sm mb-3">Người tổ chức</h4>
          <Link
            to={`/profile/${game.creator.id}`}
            className="flex items-center gap-3 hover:opacity-80"
          >
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
              {game.creator.avatarUrl ? (
                <img src={game.creator.avatarUrl} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-green-700 font-bold text-sm">
                  {getInitials(game.creator.name)}
                </span>
              )}
            </div>
            <div>
              <div className="font-medium text-gray-800 text-sm">{game.creator.name}</div>
              <div className="text-xs text-gray-400">Người tổ chức game</div>
            </div>
          </Link>
        </div>

        {/* Participants */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <h4 className="font-semibold text-gray-700 text-sm mb-3">
            Người tham gia ({game.participants.length}/{game.maxPlayers})
          </h4>

          {/* Progress bar */}
          <div className="mb-3">
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  isFull ? "bg-red-400" : "bg-green-500"
                }`}
                style={{ width: `${(game.currentPlayers / game.maxPlayers) * 100}%` }}
              />
            </div>
          </div>

          {game.participants.length > 0 ? (
            <div className="space-y-2">
              {game.participants.map((p) => (
                <div key={p.id} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {p.user.avatarUrl ? (
                      <img src={p.user.avatarUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[10px] font-bold text-green-700">
                        {getInitials(p.user.name)}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-700 truncate">{p.user.name}</div>
                    <div className="text-xs text-gray-400">
                      Trình độ: {p.user.skillLevel} · {skillLevelLabel(p.user.skillLevel)}
                    </div>
                  </div>
                  {p.user.id === game.creator.id && (
                    <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Chủ</span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm text-center py-2">Chưa có người tham gia.</p>
          )}

          {/* Waitlist */}
          {(isCreator || myStatus === "waitlist") && game.waitlist.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-50">
              <h5 className="text-xs font-semibold text-gray-400 uppercase mb-2">
                Danh sách chờ ({game.waitlist.length})
              </h5>
              {game.waitlist.map((p) => (
                <div key={p.id} className="flex items-center gap-2.5 py-1">
                  <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-[9px] font-bold text-orange-700">
                      {getInitials(p.user.name)}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600 flex-1">{p.user.name}</span>
                  <span className="text-xs text-orange-600 flex items-center gap-1">
                    <Clock3 className="w-3 h-3" /> Chờ
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="pb-4">
          {myStatus === "confirmed" && !isCreator && (
            <button
              onClick={handleLeave}
              disabled={joinLoading}
              className="w-full flex items-center justify-center gap-2 border-2 border-red-200 text-red-500 py-3 rounded-xl font-medium hover:bg-red-50 transition-colors disabled:opacity-60"
            >
              <LogOut className="w-4 h-4" />
              {joinLoading ? "Đang rời..." : "Rời game"}
            </button>
          )}
          {myStatus === "waitlist" && (
            <div className="w-full flex items-center justify-center gap-2 bg-orange-50 border border-orange-200 text-orange-700 py-3 rounded-xl font-medium">
              <Clock3 className="w-4 h-4" />
              Đang trong danh sách chờ
            </div>
          )}
          {(myStatus === "confirmed" || hasJoined) && !isCreator && myStatus !== "waitlist" && (
            <div className="w-full flex items-center justify-center gap-2 bg-green-50 border border-green-200 text-green-700 py-3 rounded-xl font-medium mb-3">
              <CheckCircle className="w-4 h-4" />
              Bạn đã tham gia game này
            </div>
          )}
          {canJoin && (
            <button
              onClick={handleJoin}
              disabled={joinLoading}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-colors disabled:opacity-60 ${
                isFull
                  ? "bg-orange-500 text-white hover:bg-orange-600"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              <UserCheck className="w-4 h-4" />
              {joinLoading ? "Đang tham gia..." : isFull ? "Vào danh sách chờ" : "Tham gia game"}
            </button>
          )}
          {isCreator && (
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                <Settings className="w-4 h-4" />
                Chỉnh sửa
              </button>
              <button className="px-4 flex items-center justify-center gap-2 border border-red-200 text-red-500 py-3 rounded-xl font-medium hover:bg-red-50 transition-colors">
                Hủy game
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
