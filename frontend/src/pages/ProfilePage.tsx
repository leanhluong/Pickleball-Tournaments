import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MessageCircle,
  UserPlus,
  UserMinus,
  Settings,
  Trophy,
  Target,
  TrendingUp,
  Calendar,
  MapPin,
  ChevronRight,
  Edit3,
  LogOut,
} from "lucide-react";
import { useLogout } from "@/hooks/useAuth";
import {
  mockUsers,
  CURRENT_USER_ID,
  mockMyTournamentHistory,
  mockFollowing,
  mockFollowers,
  getStatusLabel,
  getStatusColor,
  formatDate,
  getInitials,
  skillLevelLabel,
} from "@/data/mockData";

type ProfileTab = "stats" | "tournaments" | "following" | "followers" | "settings";

export default function ProfilePage() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const logout = useLogout();

  const isMe = !id || id === CURRENT_USER_ID;
  const userId = id || CURRENT_USER_ID;
  const user = mockUsers.find((u) => u.id === userId);

  const [tab, setTab] = useState<ProfileTab>("stats");
  const [isFollowing, setIsFollowing] = useState(
    !isMe && mockFollowing.some((f) => f.id === userId)
  );
  const [followLoading, setFollowLoading] = useState(false);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 px-4 py-8">
        <p className="text-gray-400 mb-4">Không tìm thấy người dùng.</p>
        <button onClick={() => navigate(-1)} className="text-green-600 hover:underline text-sm">
          ← Quay lại
        </button>
      </div>
    );
  }

  const handleFollow = async () => {
    setFollowLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    setIsFollowing(!isFollowing);
    setFollowLoading(false);
  };

  const tabs: { key: ProfileTab; label: string }[] = [
    { key: "stats", label: "Thống kê" },
    { key: "tournaments", label: "Giải đấu" },
    { key: "following", label: `Đang theo (${user.stats.followingCount})` },
    { key: "followers", label: `Người theo (${user.stats.followersCount})` },
    ...(isMe ? [{ key: "settings" as const, label: "Cài đặt" }] : []),
  ];

  // Head to head for other users
  const headToHead = !isMe
    ? { totalMatches: 3, myWins: 2, theirWins: 1 }
    : null;

  return (
    <div className="max-w-4xl mx-auto">
      {!isMe && (
        <div className="bg-background border-b border-border px-4 py-3 sticky top-16 z-20 flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full hover:bg-accent flex items-center justify-center text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Avatar + info card */}
      <div className="px-4 py-6 -mt-0">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex items-start gap-4 mb-4">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center overflow-hidden flex-shrink-0 border-4 border-white dark:border-slate-900 shadow-lg">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-white font-bold text-2xl">
                  {getInitials(user?.name || "")}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0 pt-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-bold text-lg text-gray-800 dark:text-white">{user?.name}</h2>
              </div>
              <div className="flex items-center gap-2 flex-wrap mt-2">
                <span className="text-base font-bold text-green-600 dark:text-green-400">
                  {user?.skillLevel}
                </span>
                <span className="text-xs px-2.5 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full font-medium">
                  {skillLevelLabel(user?.skillLevel || 0)}
                </span>
              </div>
            </div>
          </div>

          {user?.bio && (
            <p className="text-sm text-gray-500 mb-3 leading-relaxed">{user.bio}</p>
          )}

          {/* Details */}
          <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
            {user?.dominantHand && (
              <span>✋ Tay {user.dominantHand === "right" ? "phải" : "trái"}</span>
            )}
            {user?.paddleType && <span>🏓 {user.paddleType}</span>}
          </div>

          {/* Action buttons */}
          {!isMe && (
            <div className="flex gap-2">
              <button
                onClick={handleFollow}
                disabled={followLoading}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-medium transition-colors disabled:opacity-60 ${
                  isFollowing
                    ? "bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-500"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                {isFollowing ? (
                  <>
                    <UserMinus className="w-3.5 h-3.5" />
                    {followLoading ? "..." : "Đang theo dõi"}
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    {followLoading ? "..." : "Theo dõi"}
                  </>
                )}
              </button>
              <Link
                to="/chat"
                className="px-4 flex items-center justify-center gap-1.5 bg-blue-50 text-blue-600 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Nhắn tin
              </Link>
            </div>
          )}

          {/* Head to head */}
          {headToHead && (
            <div className="mt-4 pt-4 border-t border-gray-50">
              <div className="text-xs font-medium text-gray-400 uppercase mb-2">Đối đầu trực tiếp</div>
              <div className="flex items-center gap-3">
                <div className="flex-1 text-center">
                  <div className="text-xl font-bold text-green-600">{headToHead.myWins}</div>
                  <div className="text-xs text-gray-400">Bạn thắng</div>
                </div>
                <div className="text-gray-300">vs</div>
                <div className="flex-1 text-center">
                  <div className="text-xl font-bold text-red-400">{headToHead.theirWins}</div>
                  <div className="text-xs text-gray-400">{user.name.split(" ").pop()} thắng</div>
                </div>
                <div className="flex-1 text-center">
                  <div className="text-xl font-bold text-gray-400">{headToHead.totalMatches}</div>
                  <div className="text-xs text-gray-400">Tổng trận</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-4 gap-3 px-4 mb-4">
        {[
          { label: "Giải", value: user.stats.totalTournaments, icon: Trophy, color: "bg-purple-50 text-purple-600" },
          { label: "Thắng", value: user.stats.wins, icon: Target, color: "bg-green-50 text-green-600" },
          { label: "Thua", value: user.stats.losses, icon: Target, color: "bg-red-50 text-red-600" },
          { label: "Tỷ lệ", value: `${user.stats.winRate}%`, icon: TrendingUp, color: "bg-blue-50 text-blue-600" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 p-4 text-center hover:shadow-md transition-shadow">
            <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="text-lg font-bold text-gray-800">{value}</div>
            <div className="text-xs text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 px-4 sticky top-16 z-10">
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`px-5 py-3.5 text-sm whitespace-nowrap font-medium border-b-2 transition-all flex-shrink-0 ${
                tab === key
                  ? "border-green-600 text-green-700 bg-green-50/50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50/50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="px-4 pb-6">
        {/* Stats tab */}
        {tab === "stats" && (
          <div className="space-y-4 mt-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h4 className="font-bold text-gray-800 text-base mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-green-600 rounded-full" />
                Thống kê tổng quát
              </h4>
              <div className="space-y-3">
                {[
                  ["Tổng giải đấu", user.stats.totalTournaments, "🏆"],
                  ["Tổng trận đấu", user.stats.totalMatches, "🎯"],
                  ["Số trận thắng", user.stats.wins, "✅"],
                  ["Số trận thua", user.stats.losses, "❌"],
                  ["Tỷ lệ thắng", `${user.stats.winRate}%`, "📊"],
                  ["Đang theo dõi", user.stats.followingCount, "👥"],
                  ["Người theo dõi", user.stats.followersCount, "⭐"],
                ].map(([k, v, emoji]) => (
                  <div key={String(k)} className="flex justify-between items-center p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <span className="text-gray-600 flex items-center gap-2">
                      <span>{emoji}</span>
                      {k}
                    </span>
                    <span className="font-bold text-gray-800 text-lg">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Win rate chart */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h4 className="font-bold text-gray-800 text-base mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-green-600 rounded-full" />
                Tỷ lệ thắng/thua
              </h4>
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded-full overflow-hidden shadow-sm">
                      <div
                        className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-500"
                        style={{ width: `${user.stats.winRate}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-lg font-bold text-green-600 min-w-fit">{user.stats.winRate}%</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">{user.stats.wins}</div>
                  <div className="text-xs text-green-600 mt-1">Trận thắng</div>
                </div>
                <div className="bg-red-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-red-600">{user.stats.losses}</div>
                  <div className="text-xs text-red-600 mt-1">Trận thua</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tournaments tab */}
        {tab === "tournaments" && (
          <div className="space-y-3">
            {mockMyTournamentHistory.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Trophy className="w-10 h-10 mx-auto mb-2 opacity-20" />
                <p className="text-sm">Chưa có lịch sử giải đấu.</p>
              </div>
            ) : (
              mockMyTournamentHistory.map((t) => (
                <Link
                  key={t.id}
                  to={`/tournaments/${t.id}`}
                  className="block bg-white rounded-xl border border-gray-100 p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-800 text-sm truncate">{t.name}</div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(t.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate max-w-[120px]">{t.location}</span>
                        </span>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(t.status)}`}>
                      {getStatusLabel(t.status)}
                    </span>
                  </div>
                  {t.result && (
                    <div className="mt-2 flex items-center gap-3 text-xs">
                      <span className="px-2 py-0.5 bg-yellow-50 text-yellow-700 rounded-full">
                        Bảng {t.result.groupName} · Hạng {t.result.rank}
                      </span>
                      <span className="text-green-600">W: {t.result.wins}</span>
                      <span className="text-red-400">L: {t.result.losses}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                    <span className={t.role === "creator" ? "text-purple-600" : "text-blue-600"}>
                      {t.role === "creator" ? "Chủ giải" : "Người chơi"}
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}

        {/* Following tab */}
        {tab === "following" && (
          <div className="space-y-1">
            {mockFollowing.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm">Chưa theo dõi ai.</div>
            ) : (
              mockFollowing.map((u) => (
                <Link
                  key={u.id}
                  to={`/profile/${u.id}`}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {u.avatarUrl ? (
                      <img src={u.avatarUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-green-700 text-sm font-bold">{getInitials(u.name)}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800">{u.name}</div>
                    <div className="text-xs text-gray-400">
                      Trình độ {u.skillLevel} · {skillLevelLabel(u.skillLevel)}
                      {u.isMutual && " · Theo dõi lại"}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </Link>
              ))
            )}
          </div>
        )}

        {/* Followers tab */}
        {tab === "followers" && (
          <div className="space-y-1">
            {mockFollowers.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-sm">Chưa có người theo dõi.</div>
            ) : (
              mockFollowers.map((u) => (
                <Link
                  key={u.id}
                  to={`/profile/${u.id}`}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {u.avatarUrl ? (
                      <img src={u.avatarUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-green-700 text-sm font-bold">{getInitials(u.name)}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800">{u.name}</div>
                    <div className="text-xs text-gray-400">
                      Trình độ {u.skillLevel} · {skillLevelLabel(u.skillLevel)}
                      {u.isMutual && " · Theo dõi lại"}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </Link>
              ))
            )}
          </div>
        )}

        {/* Settings tab */}
        {tab === "settings" && isMe && (
          <div className="space-y-4 mt-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h4 className="font-bold text-gray-800 text-base mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-green-600" />
                Cài đặt tài khoản
              </h4>
              <form className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên hiển thị
                  </label>
                  <input
                    type="text"
                    defaultValue={user.name}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Tên của bạn"
                  />
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tiểu sử
                  </label>
                  <textarea
                    defaultValue={user.bio || ""}
                    rows={3}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                    placeholder="Giới thiệu về bạn..."
                  />
                </div>

                {/* Skill Level */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trình độ
                  </label>
                  <select
                    defaultValue={user.skillLevel}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    {[1, 2, 3, 3.5, 4, 4.5, 5].map((level) => (
                      <option key={level} value={level}>
                        {level} - {skillLevelLabel(level)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dominant Hand */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tay chính
                  </label>
                  <select
                    defaultValue={user.dominantHand || "right"}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="right">Tay phải</option>
                    <option value="left">Tay trái</option>
                  </select>
                </div>

                {/* Paddle Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Loại vợt
                  </label>
                  <input
                    type="text"
                    defaultValue={user.paddleType || ""}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="VD: Joola Hyperion CFS 16"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2.5 rounded-xl font-medium hover:bg-green-700 transition-colors"
                >
                  Lưu thay đổi
                </button>
              </form>
            </div>

            {/* Logout section */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium"
              >
                <LogOut className="w-5 h-5" />
                Đăng xuất
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
