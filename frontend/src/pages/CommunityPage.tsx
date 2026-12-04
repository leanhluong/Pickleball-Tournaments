import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  MapPin,
  Clock,
  Users,
  Star,
  Filter,
  ChevronDown,
} from "lucide-react";
import {
  mockCommunityGames,
  getStatusLabel,
  getStatusColor,
  getInitials,
} from "@/data/mockData";

const SKILL_FILTERS = [
  { label: "Tất cả", value: "" },
  { label: "Mọi trình độ", value: "any" },
  { label: "Cơ bản", value: "beginner" },
  { label: "Trung bình", value: "intermediate" },
  { label: "Nâng cao", value: "advanced" },
];

const STATUS_FILTERS = [
  { label: "Tất cả", value: "" },
  { label: "Đang mở", value: "open" },
  { label: "Đã đầy", value: "full" },
  { label: "Đang diễn ra", value: "in_progress" },
];

const TYPE_FILTERS = [
  { label: "Tất cả", value: "" },
  { label: "Đơn", value: "singles" },
  { label: "Đôi", value: "doubles" },
];

function formatScheduled(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = d.getTime() - now.getTime();
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  if (days > 0) return `${days} ngày nữa`;
  if (hours > 0) return `${hours} giờ nữa`;
  return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
}

function skillLabel(level: string): string {
  const map: Record<string, string> = {
    any: "Mọi trình độ",
    beginner: "Cơ bản",
    intermediate: "Trung bình",
    advanced: "Nâng cao",
  };
  return map[level] || level;
}

function skillColor(level: string): string {
  const map: Record<string, string> = {
    any: "bg-gray-100 text-gray-600",
    beginner: "bg-green-100 text-green-700",
    intermediate: "bg-blue-100 text-blue-700",
    advanced: "bg-orange-100 text-orange-700",
  };
  return map[level] || "bg-gray-100 text-gray-600";
}

export default function CommunityPage() {
  const [search, setSearch] = useState("");
  const [skillLevel, setSkillLevel] = useState("");
  const [status, setStatus] = useState("");
  const [gameType, setGameType] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const filtered = mockCommunityGames.filter((g) => {
    if (search && !g.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (skillLevel && g.skillLevel !== skillLevel) return false;
    if (status && g.status !== status) return false;
    if (gameType && g.gameType !== gameType) return false;
    return true;
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 lg:max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-gray-800">Game giao hữu</h1>
          <p className="text-gray-400 text-sm">
            {filtered.filter((g) => g.status === "open").length} game đang mở
          </p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-1.5 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Tạo game</span>
        </button>
      </div>

      {/* Create game mini form */}
      {showCreate && (
        <div className="bg-white rounded-2xl border border-green-200 p-4 mb-4 shadow-sm">
          <h3 className="font-semibold text-gray-800 text-sm mb-4">Tạo game mới</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Tên game (VD: Giao hữu cuối tuần Q7)"
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <div className="grid grid-cols-2 gap-3">
              <select className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="doubles">Đôi</option>
                <option value="singles">Đơn</option>
              </select>
              <select className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="any">Mọi trình độ</option>
                <option value="beginner">Cơ bản</option>
                <option value="intermediate">Trung bình</option>
                <option value="advanced">Nâng cao</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Địa điểm"
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="datetime-local"
                className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="number"
                placeholder="Số người tối đa"
                min={2}
                max={20}
                defaultValue={8}
                className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCreate(false)}
                className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={() => setShowCreate(false)}
                className="flex-1 py-2.5 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors"
              >
                Tạo game
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm game giao hữu..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
      </div>

      {/* Filter toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="flex items-center gap-2 text-sm text-gray-500 mb-3 hover:text-gray-700"
      >
        <Filter className="w-4 h-4" />
        Bộ lọc
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform ${showFilters ? "rotate-180" : ""}`}
        />
        {(skillLevel || status || gameType) && (
          <span className="ml-1 w-5 h-5 rounded-full bg-green-600 text-white text-xs flex items-center justify-center">
            {[skillLevel, status, gameType].filter(Boolean).length}
          </span>
        )}
      </button>

      {showFilters && (
        <div className="bg-white rounded-xl border border-gray-100 p-4 mb-4 space-y-3">
          <div>
            <div className="text-xs font-medium text-gray-400 uppercase mb-2">Trình độ</div>
            <div className="flex flex-wrap gap-2">
              {SKILL_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setSkillLevel(f.value)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    skillLevel === f.value
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-gray-400 uppercase mb-2">Trạng thái</div>
            <div className="flex flex-wrap gap-2">
              {STATUS_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setStatus(f.value)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    status === f.value
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-gray-400 uppercase mb-2">Loại</div>
            <div className="flex flex-wrap gap-2">
              {TYPE_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setGameType(f.value)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    gameType === f.value
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Quick status pills */}
      {!showFilters && (
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatus(f.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                status === f.value
                  ? "bg-green-600 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* Games list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Users className="w-12 h-12 mx-auto mb-3 opacity-20" />
          <p>Không tìm thấy game nào.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((game) => (
            <Link
              key={game.id}
              to={`/community/${game.id}`}
              className="block bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 text-sm truncate">{game.title}</h3>
                  <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{game.description}</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full flex-shrink-0 ${getStatusColor(game.status)}`}>
                  {getStatusLabel(game.status)}
                </span>
              </div>

              <div className="space-y-1.5 mb-3">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{game.location.address}</span>
                  {game.distance && (
                    <span className="flex-shrink-0 text-blue-500">· {game.distance}km</span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock className="w-3 h-3 flex-shrink-0" />
                  <span>{new Date(game.scheduledAt).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</span>
                  <span className="text-orange-500 font-medium">· {formatScheduled(game.scheduledAt)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                {/* Creator */}
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {game.creator.avatarUrl ? (
                      <img src={game.creator.avatarUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[8px] font-bold text-green-700">
                        {getInitials(game.creator.name)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-gray-500 truncate max-w-[80px]">{game.creator.name}</span>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Users className="w-3 h-3" />
                    <span className={`font-medium ${game.currentPlayers >= game.maxPlayers ? "text-red-500" : "text-green-600"}`}>
                      {game.currentPlayers}
                    </span>
                    <span>/{game.maxPlayers}</span>
                  </div>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs">
                    {game.gameType === "singles" ? "Đơn" : "Đôi"}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${skillColor(game.skillLevel)}`}>
                    {skillLabel(game.skillLevel)}
                  </span>
                </div>
              </div>

              {/* My status indicator */}
              {game.myStatus && (
                <div className="mt-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(game.myStatus)}`}>
                    Bạn: {game.myStatus === "confirmed" ? "Đã tham gia" : game.myStatus === "waitlist" ? "Danh sách chờ" : "Chưa xác nhận"}
                  </span>
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
