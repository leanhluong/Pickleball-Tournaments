import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Users,
  Trophy,
  BarChart2,
  List,
  CheckCircle,
  Swords,
  Crown,
  UserCheck,
  UserX,
  Settings,
  Plus,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useTournament } from "@/hooks/useTournament";
import { useParticipants, useRequestJoin, useRespondToRequest } from "@/hooks/useParticipant";
import { useMatches, useGroupStandings, useTournamentResults } from "@/hooks/useMatch";
import { useAuthStore } from "@/stores/auth.store";
import { getInitials } from "@/data/mockData";

type Tab = "overview" | "participants" | "matches" | "standings" | "results";

const STATUS_LABELS: Record<string, string> = {
  Draft: "Nháp", Open: "Đang mở", Ready: "Sẵn sàng",
  InProgress: "Đang diễn ra", Completed: "Hoàn thành", Cancelled: "Đã hủy",
};
const STATUS_COLORS: Record<string, string> = {
  Open: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  Ready: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
  InProgress: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400",
  Completed: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400",
  Cancelled: "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400",
};
const formatDate = (d: string | null) => {
  if (!d) return "Chưa xác định";
  return new Date(d).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
};
const skillLevelLabel = (l: number) => {
  if (l < 2) return "Mới"; if (l < 3) return "Cơ bản";
  if (l < 3.5) return "Trung bình"; if (l < 4) return "Khá";
  if (l < 4.5) return "Giỏi"; return "Chuyên";
};

export default function TournamentDetailPage() {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("overview");
  const currentUser = useAuthStore(s => s.user);

  const { data: tournament, isLoading, isError } = useTournament(id);
  const { data: participantList } = useParticipants(id);
  const { data: matches } = useMatches(id);
  const { data: results } = useTournamentResults(id);

  const requestJoin = useRequestJoin(id);
  const respondToRequest = useRespondToRequest(id);

  // First group for standings (simplified — show first group's standings)
  const firstGroupId = tournament?.groups?.[0]?.id ?? "";
  const { data: standings } = useGroupStandings(id, firstGroupId);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    );
  }

  if (isError || !tournament) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 px-4 py-8 gap-3">
        <AlertCircle className="w-12 h-12 text-destructive opacity-50" />
        <p className="text-muted-foreground">Không tìm thấy giải đấu.</p>
        <Link to="/tournaments" className="text-green-600 hover:underline text-sm">
          ← Quay lại
        </Link>
      </div>
    );
  }

  const isCreator = tournament.currentUser?.role === "creator";
  const isParticipant = tournament.currentUser?.participantStatus === "Confirmed";
  const hasPendingRequest = tournament.currentUser?.participantStatus === "RequestPending";
  const canJoin = !isCreator && !isParticipant && !hasPendingRequest && tournament.status === "Open";

  const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: "overview", label: "Tổng quan", icon: List },
    { key: "participants", label: "Người chơi", icon: Users },
    { key: "matches", label: "Lịch đấu", icon: Swords },
    { key: "standings", label: "BXH", icon: BarChart2 },
    { key: "results", label: "Kết quả", icon: Trophy },
  ];

  return (
    <div className="max-w-2xl mx-auto lg:max-w-3xl">
      {/* Banner */}
      <div className="relative">
        {tournament.bannerUrl ? (
          <div className="h-48 lg:h-56 overflow-hidden">
            <img src={tournament.bannerUrl} alt={tournament.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        ) : (
          <div className="h-32 bg-gradient-to-br from-green-600 to-emerald-700" />
        )}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-8 h-8 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white hover:bg-black/50"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <span className={`text-xs px-2.5 py-1 rounded-full ${STATUS_COLORS[tournament.status] ?? "bg-muted text-muted-foreground"} mb-2 inline-block`}>
            {STATUS_LABELS[tournament.status] ?? tournament.status}
          </span>
          <h2 className="font-bold text-white line-clamp-2">{tournament.name}</h2>
        </div>
      </div>

      {/* Info bar */}
      <div className="bg-card border-b border-border px-4 py-3">
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {tournament.location ?? "Chưa có địa điểm"}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(tournament.date)}
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {tournament.participantCount}/{tournament.maxParticipants} người
          </div>
          <div className="px-2 py-0.5 bg-muted rounded-full">
            {tournament.type === "Singles" ? "Đơn" : "Đôi"}
          </div>
          <div className="px-2 py-0.5 bg-muted rounded-full">
            {tournament.scoringFormat === "BestOf3" ? "Best of 3" : "Best of 1"}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-3">
          {canJoin && (
            <button
              onClick={() => requestJoin.mutate()}
              disabled={requestJoin.isPending}
              className="flex items-center gap-1.5 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              {requestJoin.isPending ? "Đang gửi..." : "Xin tham gia"}
            </button>
          )}
          {hasPendingRequest && (
            <div className="flex items-center gap-1.5 text-yellow-600 dark:text-yellow-400 text-sm font-medium px-3 py-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
              Đang chờ duyệt...
            </div>
          )}
          {isParticipant && (
            <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 text-sm font-medium px-3 py-2 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <CheckCircle className="w-4 h-4" />
              Đã tham gia
            </div>
          )}
          {isCreator && (
            <button className="flex items-center gap-1.5 text-muted-foreground text-sm font-medium px-3 py-2 bg-muted rounded-xl hover:bg-accent transition-colors">
              <Settings className="w-4 h-4" />
              Quản lý
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="flex overflow-x-auto scrollbar-hide px-2">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm whitespace-nowrap border-b-2 transition-colors flex-shrink-0 ${
                tab === key
                  ? "border-green-600 text-green-700 dark:text-green-400 font-medium"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="px-4 py-4">
        {/* Overview */}
        {tab === "overview" && (
          <div className="space-y-4">
            {tournament.description && (
              <div className="bg-card rounded-2xl border border-border p-4">
                <h4 className="font-semibold text-foreground text-sm mb-2">Mô tả</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{tournament.description}</p>
              </div>
            )}
            <div className="bg-card rounded-2xl border border-border p-4">
              <h4 className="font-semibold text-foreground text-sm mb-3">Thông tin giải</h4>
              <div className="space-y-2.5">
                {[
                  ["Loại", tournament.type === "Singles" ? "Đơn" : "Đôi"],
                  ["Số bảng", `${tournament.numGroups} bảng`],
                  ["Thể thức", tournament.scoringFormat === "BestOf3" ? "Best of 3" : "Best of 1"],
                  ["Số người", `${tournament.participantCount}/${tournament.maxParticipants}`],
                  ["Người tổ chức", tournament.creator.name],
                  ["Ngày diễn ra", formatDate(tournament.date)],
                  ["Địa điểm", tournament.location ?? "Chưa xác định"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="text-foreground font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {(tournament.groups?.length ?? 0) > 0 && (
              <div className="bg-card rounded-2xl border border-border p-4">
                <h4 className="font-semibold text-foreground text-sm mb-3">Bảng đấu</h4>
                <div className="space-y-3">
                  {tournament.groups.map((g) => (
                    <div key={g.id}>
                      <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                        Bảng {g.name}
                      </div>
                      <div className="space-y-1.5">
                        {g.members.map((m) => (
                          <Link
                            key={m.id}
                            to={`/profile/${m.id}`}
                            className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-accent"
                          >
                            <div className="w-7 h-7 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center flex-shrink-0 overflow-hidden">
                              {m.avatarUrl ? (
                                <img src={m.avatarUrl} alt="" className="w-full h-full object-cover" />
                              ) : (
                                <span className="text-[10px] font-bold text-green-700 dark:text-green-400">
                                  {getInitials(m.name)}
                                </span>
                              )}
                            </div>
                            <span className="text-sm text-foreground flex-1">{m.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {m.skillLevel} · {skillLevelLabel(m.skillLevel)}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Participants */}
        {tab === "participants" && (
          <div className="space-y-4">
            <div className="flex gap-4 text-sm text-muted-foreground">
              <span className="text-green-600 dark:text-green-400 font-medium">
                {participantList?.confirmed.length ?? 0} đã xác nhận
              </span>
              <span>{participantList?.pending.length ?? 0} chờ duyệt</span>
              <span>{participantList?.invited.length ?? 0} đã mời</span>
            </div>

            {isCreator && (
              <button className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-border rounded-xl py-3 text-sm text-muted-foreground hover:border-green-400 hover:text-green-600 transition-colors">
                <Plus className="w-4 h-4" />
                Mời người chơi
              </button>
            )}

            {/* Confirmed */}
            {(participantList?.confirmed.length ?? 0) > 0 && (
              <div className="bg-card rounded-2xl border border-border divide-y divide-border">
                {participantList!.confirmed.map((p) => (
                  <Link key={p.id} to={`/profile/${p.userId}`} className="flex items-center gap-3 px-4 py-3 hover:bg-accent">
                    <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center overflow-hidden flex-shrink-0">
                      {p.avatarUrl ? (
                        <img src={p.avatarUrl} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xs font-bold text-green-700 dark:text-green-400">{getInitials(p.name)}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{p.name}</div>
                      <div className="text-xs text-muted-foreground">Trình độ: {p.skillLevel} · {skillLevelLabel(p.skillLevel)}</div>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400">Đã vào</span>
                  </Link>
                ))}
              </div>
            )}

            {/* Pending (creator can approve/reject) */}
            {isCreator && (participantList?.pending.length ?? 0) > 0 && (
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Chờ duyệt</div>
                <div className="bg-card rounded-2xl border border-border divide-y divide-border">
                  {participantList!.pending.map((p) => (
                    <div key={p.id} className="flex items-center gap-3 px-4 py-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-muted-foreground">{getInitials(p.name)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-foreground truncate">{p.name}</div>
                        <div className="text-xs text-muted-foreground">Skill: {p.skillLevel}</div>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => respondToRequest.mutate({ participantId: p.id, data: { action: "approve" } })}
                          className="w-7 h-7 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-600 dark:text-green-400 hover:bg-green-200"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => respondToRequest.mutate({ participantId: p.id, data: { action: "reject" } })}
                          className="w-7 h-7 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center text-red-500 dark:text-red-400 hover:bg-red-200"
                        >
                          <UserX className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!participantList && (
              <div className="text-center py-8 text-muted-foreground">
                <Loader2 className="w-8 h-8 mx-auto animate-spin mb-2 opacity-30" />
                <p className="text-sm">Đang tải...</p>
              </div>
            )}
          </div>
        )}

        {/* Matches */}
        {tab === "matches" && (
          <div className="space-y-3">
            {!matches ? (
              <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-green-600" /></div>
            ) : matches.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Swords className="w-10 h-10 mx-auto mb-2 opacity-20" />
                <p>Chưa có lịch thi đấu.</p>
              </div>
            ) : (
              <>
                {Array.from(new Set(matches.map((m) => m.groupName))).map((groupName) => (
                  <div key={groupName}>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                      Bảng {groupName}
                    </h4>
                    <div className="space-y-2">
                      {matches
                        .filter((m) => m.groupName === groupName)
                        .map((match) => (
                          <div key={match.id} className="bg-card rounded-xl border border-border p-4">
                            <div className="flex items-center gap-2 mb-3">
                              <span className="text-xs text-muted-foreground">Vòng {match.round}</span>
                              <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                                match.status === "Completed" ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                                : match.status === "InProgress" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400"
                                : "bg-muted text-muted-foreground"
                              }`}>
                                {match.status === "Completed" ? "Hoàn thành" : match.status === "InProgress" ? "Đang đấu" : "Chờ đấu"}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              {/* Player 1 */}
                              <div className={`flex-1 flex items-center gap-2 ${match.winnerId === match.player1.id ? "font-semibold" : ""}`}>
                                <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center flex-shrink-0">
                                  <span className="text-[9px] font-bold text-blue-700 dark:text-blue-400">{getInitials(match.player1.name)}</span>
                                </div>
                                <span className="text-sm text-foreground truncate">{match.player1.name}</span>
                                {match.winnerId === match.player1.id && <Crown className="w-3.5 h-3.5 text-yellow-500 flex-shrink-0" />}
                              </div>

                              {/* Score */}
                              <div className="text-center min-w-[80px]">
                                {match.scores ? (
                                  <div className="flex items-center justify-center gap-1 text-xs font-mono">
                                    {match.scores.player1Scores.map((s, i) => (
                                      <div key={i} className="flex flex-col items-center">
                                        <span className={s > match.scores!.player2Scores[i] ? "text-green-600 dark:text-green-400 font-bold" : "text-muted-foreground"}>{s}</span>
                                        <span className="text-muted-foreground/30 text-[8px]">—</span>
                                        <span className={match.scores!.player2Scores[i] > s ? "text-green-600 dark:text-green-400 font-bold" : "text-muted-foreground"}>{match.scores!.player2Scores[i]}</span>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="text-muted-foreground text-lg">vs</span>
                                )}
                              </div>

                              {/* Player 2 */}
                              <div className={`flex-1 flex items-center gap-2 justify-end ${match.winnerId === match.player2.id ? "font-semibold" : ""}`}>
                                {match.winnerId === match.player2.id && <Crown className="w-3.5 h-3.5 text-yellow-500 flex-shrink-0" />}
                                <span className="text-sm text-foreground truncate text-right">{match.player2.name}</span>
                                <div className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center flex-shrink-0">
                                  <span className="text-[9px] font-bold text-purple-700 dark:text-purple-400">{getInitials(match.player2.name)}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {/* Standings */}
        {tab === "standings" && (
          <div className="space-y-4">
            {tournament.status === "InProgress" || tournament.status === "Completed" ? (
              standings ? (
                tournament.groups.map((g) => (
                  <div key={g.id} className="bg-card rounded-2xl border border-border overflow-hidden">
                    <div className="px-4 py-3 border-b border-border">
                      <h4 className="font-semibold text-foreground text-sm">Bảng {g.name}</h4>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-muted text-xs text-muted-foreground uppercase">
                            <th className="text-left px-4 py-2">#</th>
                            <th className="text-left px-4 py-2">Người chơi</th>
                            <th className="text-center px-2 py-2">ĐĐ</th>
                            <th className="text-center px-2 py-2">T</th>
                            <th className="text-center px-2 py-2">B</th>
                            <th className="text-center px-2 py-2">Pts</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {standings.map((row) => (
                            <tr key={row.playerId} className={`hover:bg-accent transition-colors ${row.playerId === currentUser?.id ? "bg-green-50/30 dark:bg-green-900/10" : ""}`}>
                              <td className="px-4 py-3">
                                <span className={`font-bold text-sm ${row.rank === 1 ? "text-yellow-500" : row.rank === 2 ? "text-muted-foreground" : row.rank === 3 ? "text-amber-600" : "text-muted-foreground"}`}>
                                  {row.rank === 1 ? "🥇" : row.rank === 2 ? "🥈" : row.rank === 3 ? "🥉" : row.rank}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center flex-shrink-0">
                                    <span className="text-[9px] font-bold text-green-700 dark:text-green-400">{getInitials(row.playerName)}</span>
                                  </div>
                                  <span className="font-medium text-foreground">{row.playerName}</span>
                                  {row.playerId === currentUser?.id && <span className="text-xs text-green-600 dark:text-green-400">(Bạn)</span>}
                                </div>
                              </td>
                              <td className="px-2 py-3 text-center text-muted-foreground">{row.played}</td>
                              <td className="px-2 py-3 text-center text-green-600 dark:text-green-400 font-semibold">{row.wins}</td>
                              <td className="px-2 py-3 text-center text-destructive">{row.losses}</td>
                              <td className="px-2 py-3 text-center font-semibold text-foreground">{row.points}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-green-600" /></div>
              )
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <BarChart2 className="w-10 h-10 mx-auto mb-2 opacity-20" />
                <p>Bảng xếp hạng chưa khả dụng.</p>
              </div>
            )}
          </div>
        )}

        {/* Results */}
        {tab === "results" && (
          <div>
            {results?.isComplete ? (
              <div className="space-y-4">
                {results.groups.map((g) => (
                  <div key={g.groupId} className="bg-card rounded-2xl border border-border overflow-hidden">
                    <div className="px-4 py-3 border-b border-border flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      <h4 className="font-semibold text-foreground text-sm">Bảng {g.groupName}</h4>
                    </div>
                    <div className="divide-y divide-border">
                      {g.standings.slice(0, 3).map((s) => (
                        <div key={s.playerId} className="flex items-center gap-3 px-4 py-3">
                          <span className="text-lg">{s.rank === 1 ? "🥇" : s.rank === 2 ? "🥈" : "🥉"}</span>
                          <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center">
                            <span className="text-xs font-bold text-green-700 dark:text-green-400">{getInitials(s.playerName)}</span>
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-foreground">{s.playerName}</div>
                            <div className="text-xs text-muted-foreground">{s.wins}T · {s.losses}B · {s.points}pts</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Trophy className="w-10 h-10 mx-auto mb-2 opacity-20" />
                <p>Giải đấu chưa hoàn thành.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
