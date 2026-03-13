import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  MapPin,
  Calendar,
  Users,
  Filter,
  ChevronDown,
  Trophy,
  Loader2,
} from "lucide-react";
import { useTournaments } from "@/hooks/useTournament";
import { getInitials } from "@/data/mockData";
import type { TournamentType } from "@/types/tournament.types";

const STATUS_FILTERS = [
  { label: "Tất cả", value: "" },
  { label: "Đang mở", value: "Open" },
  { label: "Đang diễn ra", value: "InProgress" },
  { label: "Hoàn thành", value: "Completed" },
];

const TYPE_FILTERS = [
  { label: "Tất cả", value: "" },
  { label: "Đơn", value: "Singles" },
  { label: "Đôi", value: "Doubles" },
];

const STATUS_LABELS: Record<string, string> = {
  Draft: "Nháp",
  Open: "Đang mở",
  Ready: "Sẵn sàng",
  InProgress: "Đang diễn ra",
  Completed: "Hoàn thành",
  Cancelled: "Đã hủy",
};

const STATUS_COLORS: Record<string, string> = {
  Draft: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  Open: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  Ready: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
  InProgress: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400",
  Completed: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400",
  Cancelled: "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400",
};

export default function TournamentsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading, isError } = useTournaments({
    search: search || undefined,
    status: status || undefined,
    type: (type || undefined) as TournamentType | undefined,
    pageSize: 50,
  });

  const tournaments = data?.data ?? [];

  const formatDate = (d: string | null) => {
    if (!d) return "Chưa xác định";
    return new Date(d).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 lg:max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-foreground">Giải đấu</h1>
          <p className="text-muted-foreground text-sm">
            {isLoading ? "Đang tải..." : `${tournaments.length} giải đấu`}
          </p>
        </div>
        <Link
          to="/tournaments/create"
          className="flex items-center gap-1.5 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Tạo giải</span>
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-3">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm kiếm giải đấu..."
          className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
      </div>

      {/* Filter toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="flex items-center gap-2 text-sm text-muted-foreground mb-3 hover:text-foreground"
      >
        <Filter className="w-4 h-4" />
        Bộ lọc
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform ${showFilters ? "rotate-180" : ""}`}
        />
      </button>

      {showFilters && (
        <div className="bg-card rounded-xl border border-border p-4 mb-4 space-y-3">
          <div>
            <div className="text-xs font-medium text-muted-foreground uppercase mb-2">Trạng thái</div>
            <div className="flex flex-wrap gap-2">
              {STATUS_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setStatus(f.value)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    status === f.value
                      ? "bg-green-600 text-white"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-muted-foreground uppercase mb-2">Loại</div>
            <div className="flex flex-wrap gap-2">
              {TYPE_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setType(f.value)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    type === f.value
                      ? "bg-green-600 text-white"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Status quick filter tabs */}
      {!showFilters && (
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatus(f.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                status === f.value
                  ? "bg-green-600 text-white"
                  : "bg-background border border-border text-muted-foreground hover:bg-accent"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-green-600" />
        </div>
      )}

      {/* Error state */}
      {isError && (
        <div className="text-center py-16 text-muted-foreground">
          <Trophy className="w-12 h-12 mx-auto mb-3 opacity-20" />
          <p>Không thể tải danh sách giải đấu. Kiểm tra kết nối BE.</p>
        </div>
      )}

      {/* Tournament list */}
      {!isLoading && !isError && (
        <>
          {tournaments.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Trophy className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>Không tìm thấy giải đấu nào.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tournaments.map((t) => (
                <Link
                  key={t.id}
                  to={`/tournaments/${t.id}`}
                  className="block bg-card rounded-2xl border border-border overflow-hidden hover:shadow-md transition-shadow"
                >
                  {/* Banner */}
                  {t.bannerUrl ? (
                    <div className="h-36 overflow-hidden">
                      <img
                        src={t.bannerUrl}
                        alt={t.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-600" />
                  )}

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-semibold text-foreground text-sm leading-snug flex-1">
                        {t.name}
                      </h3>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full flex-shrink-0 ${STATUS_COLORS[t.status] ?? "bg-muted text-muted-foreground"}`}
                      >
                        {STATUS_LABELS[t.status] ?? t.status}
                      </span>
                    </div>

                    <div className="space-y-1 mb-3">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{t.location ?? "Chưa có địa điểm"}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3 flex-shrink-0" />
                        <span>{formatDate(t.date)}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      {/* Creator */}
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center overflow-hidden">
                          {t.creator.avatarUrl ? (
                            <img src={t.creator.avatarUrl} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-[8px] font-bold text-green-700 dark:text-green-400">
                              {getInitials(t.creator.name)}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground">{t.creator.name}</span>
                      </div>

                      {/* Meta */}
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {t.participantCount}/{t.maxParticipants}
                        </span>
                        <span className="px-2 py-0.5 bg-muted rounded-full">
                          {t.type === "Singles" ? "Đơn" : "Đôi"}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}