import { Link } from "react-router-dom";
import {
  Trophy,
  Users,
  TrendingUp,
  ChevronRight,
  Calendar,
  MapPin,
  Plus,
  Swords,
  Star,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  mockTournaments,
  mockCommunityGames,
  mockUsers,
  CURRENT_USER_ID,
  getStatusLabel,
  getStatusColor,
  formatDate,
  getInitials,
  skillLevelLabel,
} from "@/data/mockData";

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: any;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${color}`}
      >
        <Icon className="w-4.5 h-4.5" />
      </div>
      <div className="text-xl font-bold text-gray-800">{value}</div>
      <div className="text-xs text-gray-400 mt-0.5">{label}</div>
    </div>
  );
}

export default function HomePage() {
  const { currentUser } = useApp();
  const me = mockUsers.find((u) => u.id === CURRENT_USER_ID)!;

  const activeTournaments = mockTournaments.filter(
    (t) => t.status === "in_progress" || t.status === "open"
  );
  const openGames = mockCommunityGames.filter((g) => g.status === "open");

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6 lg:max-w-4xl">
      {/* Hero greeting */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-8 translate-x-8" />
        <div className="absolute bottom-0 right-8 w-20 h-20 bg-white/5 rounded-full translate-y-6" />
        <div className="relative">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-green-200 text-sm mb-1">Xin chào,</p>
              <h2 className="text-white mb-2">
                {currentUser?.name || "Người chơi"} 👋
              </h2>
              <p className="text-green-100 text-sm">
                Trình độ:{" "}
                <span className="font-semibold">
                  {me.skillLevel} - {skillLevelLabel(me.skillLevel)}
                </span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white font-bold overflow-hidden flex-shrink-0">
              {me.avatarUrl ? (
                <img
                  src={me.avatarUrl}
                  alt={me.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                getInitials(me.name)
              )}
            </div>
          </div>
          <div className="flex gap-6 mt-4 pt-4 border-t border-white/20">
            <div>
              <div className="text-lg font-bold">{me.stats.wins}</div>
              <div className="text-green-200 text-xs">Thắng</div>
            </div>
            <div>
              <div className="text-lg font-bold">{me.stats.losses}</div>
              <div className="text-green-200 text-xs">Thua</div>
            </div>
            <div>
              <div className="text-lg font-bold">{me.stats.winRate}%</div>
              <div className="text-green-200 text-xs">Tỷ lệ thắng</div>
            </div>
            <div>
              <div className="text-lg font-bold">{me.stats.totalTournaments}</div>
              <div className="text-green-200 text-xs">Giải đấu</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          icon={Trophy}
          label="Tổng giải đấu"
          value={me.stats.totalTournaments}
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard
          icon={Swords}
          label="Tổng trận"
          value={me.stats.totalMatches}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          icon={TrendingUp}
          label="Tỷ lệ thắng"
          value={`${me.stats.winRate}%`}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          icon={Users}
          label="Người theo dõi"
          value={me.stats.followersCount}
          color="bg-purple-50 text-purple-600"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link
          to="/tournaments/create"
          className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl p-4 hover:bg-green-50 hover:border-green-200 transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
            <Plus className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-800">Tạo giải đấu</div>
            <div className="text-xs text-gray-400">Mở đăng ký ngay</div>
          </div>
        </Link>
        <Link
          to="/community"
          className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl p-4 hover:bg-blue-50 hover:border-blue-200 transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-800">Tìm game</div>
            <div className="text-xs text-gray-400">{openGames.length} game đang mở</div>
          </div>
        </Link>
      </div>

      {/* Active Tournaments */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-800">Giải đấu nổi bật</h3>
          <Link
            to="/tournaments"
            className="text-green-600 text-sm flex items-center gap-1 hover:underline"
          >
            Xem tất cả <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="space-y-3">
          {activeTournaments.slice(0, 3).map((t) => (
            <Link
              key={t.id}
              to={`/tournaments/${t.id}`}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow block"
            >
              {t.bannerUrl && (
                <div className="h-28 overflow-hidden">
                  <img
                    src={t.bannerUrl}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-800 truncate text-sm">{t.name}</div>
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                      <MapPin className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{t.location}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-400">
                      <Calendar className="w-3 h-3 flex-shrink-0" />
                      <span>{formatDate(t.date)}</span>
                    </div>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full flex-shrink-0 ${getStatusColor(
                      t.status
                    )}`}
                  >
                    {getStatusLabel(t.status)}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50 text-xs text-gray-500">
                  <span>{t.type === "singles" ? "Đơn" : "Đôi"}</span>
                  <span>
                    {t.participantCount}/{t.maxParticipants} người
                  </span>
                  <span>{t.numGroups} bảng</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Community Games */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-800">Game giao hữu</h3>
          <Link
            to="/community"
            className="text-green-600 text-sm flex items-center gap-1 hover:underline"
          >
            Xem thêm <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {openGames.slice(0, 4).map((g) => (
            <Link
              key={g.id}
              to={`/community/${g.id}`}
              className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-shadow block"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="font-medium text-gray-800 text-sm line-clamp-1">{g.title}</div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${getStatusColor(
                    g.status
                  )}`}
                >
                  {getStatusLabel(g.status)}
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-400 mb-1">
                <MapPin className="w-3 h-3 flex-shrink-0" />
                <span className="truncate">{g.location.address}</span>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50 text-xs text-gray-500">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {g.currentPlayers}/{g.maxPlayers}
                  </span>
                  <span>{g.gameType === "singles" ? "Đơn" : "Đôi"}</span>
                </div>
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-400" />
                  {g.skillLevel === "any" ? "Mọi trình độ" : g.skillLevel === "beginner" ? "Cơ bản" : g.skillLevel === "intermediate" ? "Trung bình" : "Nâng cao"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top players */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-800">Top người chơi</h3>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
          {mockUsers
            .sort((a, b) => b.skillLevel - a.skillLevel)
            .slice(0, 5)
            .map((user, i) => (
              <Link
                key={user.id}
                to={`/profile/${user.id}`}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <div
                  className={`w-6 text-center text-sm font-bold ${
                    i === 0
                      ? "text-yellow-500"
                      : i === 1
                      ? "text-gray-400"
                      : i === 2
                      ? "text-amber-600"
                      : "text-gray-300"
                  }`}
                >
                  {i + 1}
                </div>
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center overflow-hidden flex-shrink-0">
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
                  <div className="text-sm font-medium text-gray-800 truncate">{user.name}</div>
                  <div className="text-xs text-gray-400">{user.stats.totalTournaments} giải · {user.stats.winRate}% thắng</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-green-700">{user.skillLevel}</span>
                  <span className="text-xs text-gray-400">{skillLevelLabel(user.skillLevel)}</span>
                </div>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
