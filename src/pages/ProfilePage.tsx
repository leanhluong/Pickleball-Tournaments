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
} from "lucide-react";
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

type ProfileTab = "stats" | "tournaments" | "following" | "followers";

export default function ProfilePage() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();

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
  ];

  // Head to head for other users
  const headToHead = !isMe
    ? { totalMatches: 3, myWins: 2, theirWins: 1 }
    : null;

  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 px-4 pt-4 pb-16 relative">
        {!isMe && (
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}
        {isMe && (
          <div className="flex justify-end mb-4">
            <button className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Avatar + info card */}
      <div className="px-4 -mt-12 pb-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
          <div className="flex items-start gap-4 mb-4">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center overflow-hidden flex-shrink-0 border-4 border-white shadow-md -mt-10">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-green-700 font-bold text-xl">
                  {getInitials(user.name)}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0 pt-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-bold text-gray-800">{user.name}</h2>
                {isMe && (
                  <button className="text-xs text-green-600 flex items-center gap-1 hover:underline">
                    <Edit3 className="w-3 h-3" />
                    Chỉnh sửa
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 flex-wrap mt-1">
                <span className="text-sm text-green-700 font-semibold">
                  {user.skillLevel}
                </span>
                <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">
                  {skillLevelLabel(user.skillLevel)}
                </span>
              </div>
            </div>
          </div>

          {user.bio && (
            <p className="text-sm text-gray-500 mb-3 leading-relaxed">{user.bio}</p>
          )}

          {/* Details */}
          <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-4">
            {user.dominantHand && (
              <span>✋ Tay {user.dominantHand === "right" ? "phải" : "trái"}</span>
            )}
            {user.paddleType && <span>🏓 {user.paddleType}</span>}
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
      <div className="grid grid-cols-4 gap-2 px-4 mb-4">
        {[
          { label: "Giải", value: user.stats.totalTournaments, icon: Trophy },
          { label: "Thắng", value: user.stats.wins, icon: Target },
          { label: "Thua", value: user.stats.losses, icon: Target },
          { label: "Tỷ lệ", value: `${user.stats.winRate}%`, icon: TrendingUp },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 p-3 text-center">
            <div className="text-base font-bold text-gray-800">{value}</div>
            <div className="text-[10px] text-gray-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 mb-4">
        <div className="flex overflow-x-auto scrollbar-hide px-4">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`px-4 py-3 text-xs whitespace-nowrap border-b-2 transition-colors flex-shrink-0 ${
                tab === key
                  ? "border-green-600 text-green-700 font-medium"
                  : "border-transparent text-gray-500 hover:text-gray-700"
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
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-4">
              <h4 className="font-semibold text-gray-700 text-sm mb-3">Thống kê tổng quát</h4>
              <div className="space-y-3">
                {[
                  ["Tổng giải đấu", user.stats.totalTournaments],
                  ["Tổng trận đấu", user.stats.totalMatches],
                  ["Số trận thắng", user.stats.wins],
                  ["Số trận thua", user.stats.losses],
                  ["Tỷ lệ thắng", `${user.stats.winRate}%`],
                  ["Đang theo dõi", user.stats.followingCount],
                  ["Người theo dõi", user.stats.followersCount],
                ].map(([k, v]) => (
                  <div key={String(k)} className="flex justify-between items-center text-sm">
                    <span className="text-gray-400">{k}</span>
                    <span className="font-semibold text-gray-800">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Win rate chart */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4">
              <h4 className="font-semibold text-gray-700 text-sm mb-3">Tỷ lệ thắng/thua</h4>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${user.stats.winRate}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-green-600">{user.stats.winRate}%</span>
              </div>
              <div className="flex gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  Thắng: {user.stats.wins}
                </span>
                <span className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-gray-200" />
                  Thua: {user.stats.losses}
                </span>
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
      </div>
    </div>
  );
}
