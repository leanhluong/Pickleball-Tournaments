// =====================
// MOCK DATA FOR PICKLEBALL APP
// =====================

export const CURRENT_USER_ID = "user-001";

export const mockUsers = [
  {
    id: "user-001",
    email: "an@example.com",
    name: "Nguyễn Văn An",
    avatarUrl: "https://images.unsplash.com/photo-1697886562267-af0255ac773b?w=100&h=100&fit=crop&crop=face",
    bio: "Pickleball lover since 2024. Chơi đơn và đôi. Tìm đối thủ ở Q7, TP.HCM.",
    skillLevel: 3.5,
    dominantHand: "right",
    paddleType: "Joola Hyperion CFS 16",
    stats: {
      totalTournaments: 12,
      totalMatches: 48,
      wins: 30,
      losses: 18,
      winRate: 62.5,
      followingCount: 25,
      followersCount: 42,
    },
    createdAt: "2026-01-15T08:30:00Z",
  },
  {
    id: "user-002",
    email: "binh@example.com",
    name: "Trần Văn Bình",
    avatarUrl: "https://images.unsplash.com/photo-1768853972795-2739a9685567?w=100&h=100&fit=crop&crop=face",
    bio: "Pro player. Thích thi đấu giải chính thức.",
    skillLevel: 4.0,
    dominantHand: "right",
    paddleType: "Selkirk Power Air",
    stats: {
      totalTournaments: 20,
      totalMatches: 80,
      wins: 55,
      losses: 25,
      winRate: 68.75,
      followingCount: 30,
      followersCount: 120,
    },
    createdAt: "2025-11-10T10:00:00Z",
  },
  {
    id: "user-003",
    email: "chi@example.com",
    name: "Lê Thị Chi",
    avatarUrl: null,
    bio: "Mới học pickleball, đang cải thiện kỹ năng.",
    skillLevel: 2.5,
    dominantHand: "left",
    paddleType: "Onix Graphite Z5",
    stats: {
      totalTournaments: 3,
      totalMatches: 12,
      wins: 5,
      losses: 7,
      winRate: 41.7,
      followingCount: 10,
      followersCount: 8,
    },
    createdAt: "2026-02-01T09:00:00Z",
  },
  {
    id: "user-004",
    email: "duc@example.com",
    name: "Phạm Văn Đức",
    avatarUrl: null,
    bio: "Cựu tay vợt cầu lông, chuyển sang pickleball.",
    skillLevel: 4.5,
    dominantHand: "right",
    paddleType: "Paddletek Tempest Wave",
    stats: {
      totalTournaments: 30,
      totalMatches: 120,
      wins: 90,
      losses: 30,
      winRate: 75.0,
      followingCount: 50,
      followersCount: 200,
    },
    createdAt: "2025-06-20T07:00:00Z",
  },
  {
    id: "user-005",
    email: "em@example.com",
    name: "Hoàng Thị Em",
    avatarUrl: null,
    bio: "Chơi pickleball để giải trí. Tìm bạn cùng chơi.",
    skillLevel: 3.0,
    dominantHand: "right",
    paddleType: "Head Radical Pro",
    stats: {
      totalTournaments: 7,
      totalMatches: 28,
      wins: 15,
      losses: 13,
      winRate: 53.6,
      followingCount: 18,
      followersCount: 25,
    },
    createdAt: "2026-01-05T11:00:00Z",
  },
  {
    id: "user-006",
    email: "phong@example.com",
    name: "Vũ Văn Phong",
    avatarUrl: null,
    bio: "Thi đấu chuyên nghiệp tại TP.HCM và Hà Nội.",
    skillLevel: 4.0,
    dominantHand: "right",
    paddleType: "Engage Poach Advantage",
    stats: {
      totalTournaments: 18,
      totalMatches: 72,
      wins: 48,
      losses: 24,
      winRate: 66.7,
      followingCount: 45,
      followersCount: 98,
    },
    createdAt: "2025-09-15T14:00:00Z",
  },
  {
    id: "user-007",
    email: "giang@example.com",
    name: "Ngô Thị Giang",
    avatarUrl: null,
    bio: "Huấn luyện viên pickleball, dạy tại Q3.",
    skillLevel: 5.0,
    dominantHand: "right",
    paddleType: "Wilson Blade Pro V2",
    stats: {
      totalTournaments: 45,
      totalMatches: 180,
      wins: 150,
      losses: 30,
      winRate: 83.3,
      followingCount: 100,
      followersCount: 500,
    },
    createdAt: "2024-05-10T08:00:00Z",
  },
  {
    id: "user-008",
    email: "hung@example.com",
    name: "Bùi Văn Hùng",
    avatarUrl: null,
    bio: "Chơi pickleball mỗi buổi sáng.",
    skillLevel: 3.0,
    dominantHand: "left",
    paddleType: "Babolat RBEL Touch",
    stats: {
      totalTournaments: 5,
      totalMatches: 20,
      wins: 10,
      losses: 10,
      winRate: 50.0,
      followingCount: 12,
      followersCount: 15,
    },
    createdAt: "2026-01-28T10:00:00Z",
  },
];

export const mockTournaments = [
  {
    id: "tour-001",
    name: "Giải Mùa Xuân 2026",
    description: "Giải đấu pickleball lớn nhất đầu năm tại TP.HCM. Dành cho tất cả tay vợt từ trình độ 3.0 trở lên.",
    type: "singles",
    numGroups: 2,
    scoringFormat: "best_of_3",
    status: "in_progress",
    date: "2026-04-15",
    location: "Sân XYZ, Quận 1, TP.HCM",
    bannerUrl: "https://images.unsplash.com/photo-1761644695629-7227bba59fc4?w=800&h=300&fit=crop",
    creator: { id: "user-004", name: "Phạm Văn Đức", avatarUrl: null },
    participantCount: 8,
    maxParticipants: 8,
    currentUserRole: "player",
    currentUserParticipantStatus: "confirmed",
    groups: [
      {
        id: "group-001",
        name: "A",
        members: [
          { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null, skillLevel: 3.5 },
          { id: "user-002", name: "Trần Văn Bình", avatarUrl: null, skillLevel: 4.0 },
          { id: "user-005", name: "Hoàng Thị Em", avatarUrl: null, skillLevel: 3.0 },
          { id: "user-008", name: "Bùi Văn Hùng", avatarUrl: null, skillLevel: 3.0 },
        ],
      },
      {
        id: "group-002",
        name: "B",
        members: [
          { id: "user-003", name: "Lê Thị Chi", avatarUrl: null, skillLevel: 2.5 },
          { id: "user-006", name: "Vũ Văn Phong", avatarUrl: null, skillLevel: 4.0 },
          { id: "user-007", name: "Ngô Thị Giang", avatarUrl: null, skillLevel: 5.0 },
          { id: "user-004", name: "Phạm Văn Đức", avatarUrl: null, skillLevel: 4.5 },
        ],
      },
    ],
    createdAt: "2026-03-01T10:00:00Z",
    updatedAt: "2026-04-14T08:00:00Z",
  },
  {
    id: "tour-002",
    name: "Cup Hà Nội Open 2026",
    description: "Giải đấu đôi hàng năm tại Hà Nội. Cơ hội gặp gỡ và giao lưu với các tay vợt trên cả nước.",
    type: "doubles",
    numGroups: 1,
    scoringFormat: "best_of_3",
    status: "open",
    date: "2026-05-20",
    location: "Sân ABC, Cầu Giấy, Hà Nội",
    bannerUrl: "https://images.unsplash.com/photo-1686721135016-49949bd23352?w=800&h=300&fit=crop",
    creator: { id: "user-007", name: "Ngô Thị Giang", avatarUrl: null },
    participantCount: 3,
    maxParticipants: 8,
    currentUserRole: null,
    currentUserParticipantStatus: null,
    groups: [],
    createdAt: "2026-03-10T09:00:00Z",
    updatedAt: "2026-03-10T09:00:00Z",
  },
  {
    id: "tour-003",
    name: "Giải Nội Bộ Công Ty Tech Việt",
    description: "Giải đấu nội bộ cho nhân viên công ty Tech Việt. Vui vẻ, giao lưu là chính.",
    type: "singles",
    numGroups: 1,
    scoringFormat: "best_of_1",
    status: "completed",
    date: "2026-03-05",
    location: "Sân Phước Kiển, Nhà Bè, TP.HCM",
    bannerUrl: "https://images.unsplash.com/photo-1756477558468-b3e485757470?w=800&h=300&fit=crop",
    creator: { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null },
    participantCount: 4,
    maxParticipants: 4,
    currentUserRole: "creator",
    currentUserParticipantStatus: "confirmed",
    groups: [
      {
        id: "group-003",
        name: "A",
        members: [
          { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null, skillLevel: 3.5 },
          { id: "user-003", name: "Lê Thị Chi", avatarUrl: null, skillLevel: 2.5 },
          { id: "user-005", name: "Hoàng Thị Em", avatarUrl: null, skillLevel: 3.0 },
          { id: "user-008", name: "Bùi Văn Hùng", avatarUrl: null, skillLevel: 3.0 },
        ],
      },
    ],
    createdAt: "2026-02-15T10:00:00Z",
    updatedAt: "2026-03-05T18:00:00Z",
  },
  {
    id: "tour-004",
    name: "Giải Pickleball Q7 League",
    description: "Giải league hàng tuần tại Quận 7. Đăng ký ngay để bảo đảm suất.",
    type: "singles",
    numGroups: 2,
    scoringFormat: "best_of_3",
    status: "open",
    date: "2026-04-25",
    location: "Sân Pickleball Q7, Nguyễn Thị Thập, Q7, TP.HCM",
    bannerUrl: null,
    creator: { id: "user-006", name: "Vũ Văn Phong", avatarUrl: null },
    participantCount: 5,
    maxParticipants: 8,
    currentUserRole: null,
    currentUserParticipantStatus: null,
    groups: [],
    createdAt: "2026-03-15T11:00:00Z",
    updatedAt: "2026-03-15T11:00:00Z",
  },
  {
    id: "tour-005",
    name: "VN Pickleball Championship 2026",
    description: "Giải vô địch pickleball toàn quốc lần đầu tiên tại Việt Nam. Cơ hội tranh tài với các tay vợt đẳng cấp quốc gia.",
    type: "singles",
    numGroups: 4,
    scoringFormat: "best_of_3",
    status: "draft",
    date: "2026-07-10",
    location: "Nhà thi đấu Phú Thọ, TP.HCM",
    bannerUrl: null,
    creator: { id: "user-007", name: "Ngô Thị Giang", avatarUrl: null },
    participantCount: 0,
    maxParticipants: 16,
    currentUserRole: null,
    currentUserParticipantStatus: null,
    groups: [],
    createdAt: "2026-03-12T15:00:00Z",
    updatedAt: "2026-03-12T15:00:00Z",
  },
];

export const mockMatches = [
  {
    id: "match-001",
    tournamentId: "tour-001",
    group: { id: "group-001", name: "A" },
    round: 1,
    matchOrder: 1,
    player1: { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null },
    player2: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null },
    player1Scores: [11, 9, 11],
    player2Scores: [7, 11, 8],
    winnerId: "user-001",
    status: "completed",
    updatedAt: "2026-04-15T10:30:00Z",
  },
  {
    id: "match-002",
    tournamentId: "tour-001",
    group: { id: "group-001", name: "A" },
    round: 1,
    matchOrder: 2,
    player1: { id: "user-005", name: "Hoàng Thị Em", avatarUrl: null },
    player2: { id: "user-008", name: "Bùi Văn Hùng", avatarUrl: null },
    player1Scores: [11, 11],
    player2Scores: [5, 8],
    winnerId: "user-005",
    status: "completed",
    updatedAt: "2026-04-15T11:00:00Z",
  },
  {
    id: "match-003",
    tournamentId: "tour-001",
    group: { id: "group-001", name: "A" },
    round: 2,
    matchOrder: 1,
    player1: { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null },
    player2: { id: "user-005", name: "Hoàng Thị Em", avatarUrl: null },
    player1Scores: null,
    player2Scores: null,
    winnerId: null,
    status: "scheduled",
    updatedAt: null,
  },
  {
    id: "match-004",
    tournamentId: "tour-001",
    group: { id: "group-001", name: "A" },
    round: 2,
    matchOrder: 2,
    player1: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null },
    player2: { id: "user-008", name: "Bùi Văn Hùng", avatarUrl: null },
    player1Scores: null,
    player2Scores: null,
    winnerId: null,
    status: "in_progress",
    updatedAt: null,
  },
  {
    id: "match-005",
    tournamentId: "tour-001",
    group: { id: "group-002", name: "B" },
    round: 1,
    matchOrder: 1,
    player1: { id: "user-007", name: "Ngô Thị Giang", avatarUrl: null },
    player2: { id: "user-004", name: "Phạm Văn Đức", avatarUrl: null },
    player1Scores: [11, 13],
    player2Scores: [9, 11],
    winnerId: "user-007",
    status: "completed",
    updatedAt: "2026-04-15T09:30:00Z",
  },
];

export const mockStandings = {
  groupId: "group-001",
  groupName: "A",
  standings: [
    {
      rank: 1,
      player: { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null },
      matchesPlayed: 1,
      wins: 1,
      losses: 0,
      pointsFor: 31,
      pointsAgainst: 22,
      pointDiff: 9,
    },
    {
      rank: 2,
      player: { id: "user-005", name: "Hoàng Thị Em", avatarUrl: null },
      matchesPlayed: 1,
      wins: 1,
      losses: 0,
      pointsFor: 22,
      pointsAgainst: 13,
      pointDiff: 9,
    },
    {
      rank: 3,
      player: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null },
      matchesPlayed: 1,
      wins: 0,
      losses: 1,
      pointsFor: 22,
      pointsAgainst: 31,
      pointDiff: -9,
    },
    {
      rank: 4,
      player: { id: "user-008", name: "Bùi Văn Hùng", avatarUrl: null },
      matchesPlayed: 1,
      wins: 0,
      losses: 1,
      pointsFor: 13,
      pointsAgainst: 22,
      pointDiff: -9,
    },
  ],
};

export const mockParticipants = [
  {
    id: "part-001",
    user: { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null, skillLevel: 3.5 },
    status: "confirmed",
    joinedAt: "2026-03-05T10:00:00Z",
  },
  {
    id: "part-002",
    user: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null, skillLevel: 4.0 },
    status: "confirmed",
    joinedAt: "2026-03-06T11:00:00Z",
  },
  {
    id: "part-003",
    user: { id: "user-003", name: "Lê Thị Chi", avatarUrl: null, skillLevel: 2.5 },
    status: "request_pending",
    joinedAt: null,
  },
  {
    id: "part-004",
    user: { id: "user-005", name: "Hoàng Thị Em", avatarUrl: null, skillLevel: 3.0 },
    status: "confirmed",
    joinedAt: "2026-03-07T09:00:00Z",
  },
  {
    id: "part-005",
    user: { id: "user-006", name: "Vũ Văn Phong", avatarUrl: null, skillLevel: 4.0 },
    status: "confirmed",
    joinedAt: "2026-03-08T08:00:00Z",
  },
  {
    id: "part-006",
    user: { id: "user-007", name: "Ngô Thị Giang", avatarUrl: null, skillLevel: 5.0 },
    status: "confirmed",
    joinedAt: "2026-03-09T07:00:00Z",
  },
  {
    id: "part-007",
    user: { id: "user-004", name: "Phạm Văn Đức", avatarUrl: null, skillLevel: 4.5 },
    status: "confirmed",
    joinedAt: "2026-03-10T06:00:00Z",
  },
  {
    id: "part-008",
    user: { id: "user-008", name: "Bùi Văn Hùng", avatarUrl: null, skillLevel: 3.0 },
    status: "invited_pending",
    joinedAt: null,
  },
];

export const mockCommunityGames = [
  {
    id: "game-001",
    title: "Giao hữu cuối tuần Q7",
    description: "Đánh vui cuối tuần, ai rảnh vào nhé! Trình độ từ 2.5-3.5. Mang nước và năng lượng tốt.",
    gameType: "doubles",
    skillLevel: "intermediate",
    location: {
      latitude: 10.7321,
      longitude: 106.7215,
      address: "Sân Pickleball Q7, 123 Nguyễn Thị Thập, Q7, TP.HCM",
    },
    distance: 2.3,
    scheduledAt: "2026-03-15T08:00:00Z",
    maxPlayers: 8,
    currentPlayers: 5,
    status: "open",
    creator: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null },
    myStatus: "confirmed",
    participants: [
      { id: "gp-001", user: { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null, skillLevel: 3.5 }, status: "confirmed", joinedAt: "2026-03-12T10:00:00Z" },
      { id: "gp-002", user: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null, skillLevel: 4.0 }, status: "confirmed", joinedAt: "2026-03-12T09:00:00Z" },
      { id: "gp-003", user: { id: "user-005", name: "Hoàng Thị Em", avatarUrl: null, skillLevel: 3.0 }, status: "confirmed", joinedAt: "2026-03-12T11:00:00Z" },
    ],
    waitlist: [],
    createdAt: "2026-03-12T10:00:00Z",
    updatedAt: "2026-03-12T10:30:00Z",
  },
  {
    id: "game-002",
    title: "Buổi sáng Q3 - Tìm người chơi đơn",
    description: "Tìm đối thủ chơi đơn buổi sáng. Trình độ 4.0+",
    gameType: "singles",
    skillLevel: "advanced",
    location: {
      latitude: 10.7820,
      longitude: 106.6919,
      address: "Sân Thể Dục TT Q3, 75 Trần Quốc Toản, Q3, TP.HCM",
    },
    distance: 5.1,
    scheduledAt: "2026-03-16T07:00:00Z",
    maxPlayers: 2,
    currentPlayers: 1,
    status: "open",
    creator: { id: "user-004", name: "Phạm Văn Đức", avatarUrl: null },
    myStatus: null,
    participants: [
      { id: "gp-004", user: { id: "user-004", name: "Phạm Văn Đức", avatarUrl: null, skillLevel: 4.5 }, status: "confirmed", joinedAt: "2026-03-12T08:00:00Z" },
    ],
    waitlist: [],
    createdAt: "2026-03-12T08:00:00Z",
    updatedAt: "2026-03-12T08:00:00Z",
  },
  {
    id: "game-003",
    title: "Game Doubles Tân Bình - 10 người",
    description: "Đánh doubles vui vẻ, mọi trình độ đều được chào đón. Có phí sân chia đều.",
    gameType: "doubles",
    skillLevel: "any",
    location: {
      latitude: 10.8019,
      longitude: 106.6524,
      address: "Sân Cầu Lông Tân Bình, 45 Hoàng Văn Thụ, Tân Bình, TP.HCM",
    },
    distance: 8.7,
    scheduledAt: "2026-03-17T18:00:00Z",
    maxPlayers: 10,
    currentPlayers: 10,
    status: "full",
    creator: { id: "user-006", name: "Vũ Văn Phong", avatarUrl: null },
    myStatus: "waitlist",
    participants: [],
    waitlist: [
      { id: "gp-005", user: { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null, skillLevel: 3.5 }, status: "waitlist", joinedAt: "2026-03-12T14:00:00Z" },
    ],
    createdAt: "2026-03-11T20:00:00Z",
    updatedAt: "2026-03-12T12:00:00Z",
  },
  {
    id: "game-004",
    title: "Giao lưu Q1 - Cần thêm 2 người",
    description: "Nhóm 6 người cần thêm 2 để đủ chơi doubles. Trình độ trung bình.",
    gameType: "doubles",
    skillLevel: "beginner",
    location: {
      latitude: 10.7769,
      longitude: 106.7009,
      address: "Sân Vận Động Q1, 48 Điện Biên Phủ, Q1, TP.HCM",
    },
    distance: 3.8,
    scheduledAt: "2026-03-18T16:00:00Z",
    maxPlayers: 8,
    currentPlayers: 6,
    status: "open",
    creator: { id: "user-003", name: "Lê Thị Chi", avatarUrl: null },
    myStatus: null,
    participants: [],
    waitlist: [],
    createdAt: "2026-03-12T16:00:00Z",
    updatedAt: "2026-03-12T16:00:00Z",
  },
  {
    id: "game-005",
    title: "Luyện tập sáng thứ 7 - Bình Thạnh",
    description: "Game thường lệ mỗi thứ 7. Nhóm thân quen nhưng vẫn mở cho người mới.",
    gameType: "doubles",
    skillLevel: "intermediate",
    location: {
      latitude: 10.8132,
      longitude: 106.7115,
      address: "Sân Pickleball Bình Thạnh, 200 Xô Viết Nghệ Tĩnh, Bình Thạnh, TP.HCM",
    },
    distance: 6.2,
    scheduledAt: "2026-03-21T07:30:00Z",
    maxPlayers: 8,
    currentPlayers: 4,
    status: "open",
    creator: { id: "user-007", name: "Ngô Thị Giang", avatarUrl: null },
    myStatus: null,
    participants: [],
    waitlist: [],
    createdAt: "2026-03-13T10:00:00Z",
    updatedAt: "2026-03-13T10:00:00Z",
  },
];

export const mockChatRooms = [
  {
    id: "chat-001",
    type: "direct",
    name: null,
    otherUser: {
      id: "user-002",
      name: "Trần Văn Bình",
      avatarUrl: null,
      isOnline: true,
    },
    lastMessage: {
      id: "msg-010",
      content: "Hẹn gặp sân lúc 5h nhé!",
      type: "text",
      senderName: "Trần Văn Bình",
      createdAt: "2026-03-12T10:30:00Z",
    },
    unreadCount: 3,
    lastMessageAt: "2026-03-12T10:30:00Z",
    createdAt: "2026-03-10T08:00:00Z",
  },
  {
    id: "chat-002",
    type: "group",
    name: "Giải Mùa Xuân 2026 🏆",
    avatarUrl: null,
    memberCount: 8,
    lastMessage: {
      id: "msg-020",
      content: "Lịch thi đấu đã được cập nhật",
      type: "system",
      senderName: "Hệ thống",
      createdAt: "2026-03-12T09:00:00Z",
    },
    unreadCount: 0,
    lastMessageAt: "2026-03-12T09:00:00Z",
    createdAt: "2026-03-08T14:00:00Z",
  },
  {
    id: "chat-003",
    type: "direct",
    name: null,
    otherUser: {
      id: "user-007",
      name: "Ngô Thị Giang",
      avatarUrl: null,
      isOnline: false,
    },
    lastMessage: {
      id: "msg-030",
      content: "Cảm ơn bạn đã tham gia giải!",
      type: "text",
      senderName: "Ngô Thị Giang",
      createdAt: "2026-03-11T15:00:00Z",
    },
    unreadCount: 1,
    lastMessageAt: "2026-03-11T15:00:00Z",
    createdAt: "2026-03-05T10:00:00Z",
  },
  {
    id: "chat-004",
    type: "group",
    name: "Nhóm Giao Hữu Q7 🏓",
    avatarUrl: null,
    memberCount: 5,
    lastMessage: {
      id: "msg-040",
      content: "Ai có thể đến sớm 15 phút không?",
      type: "text",
      senderName: "Trần Văn Bình",
      createdAt: "2026-03-10T18:00:00Z",
    },
    unreadCount: 5,
    lastMessageAt: "2026-03-10T18:00:00Z",
    createdAt: "2026-03-09T12:00:00Z",
  },
];

export const mockMessages: Record<string, any[]> = {
  "chat-001": [
    {
      id: "msg-001",
      chatRoomId: "chat-001",
      sender: { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null },
      type: "text",
      content: "Chào Bình, bạn có rảnh chơi pickleball tuần này không?",
      imageUrl: null,
      createdAt: "2026-03-12T09:00:00Z",
    },
    {
      id: "msg-002",
      chatRoomId: "chat-001",
      sender: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null },
      type: "text",
      content: "Có! Mình rảnh thứ 6 và thứ 7 này.",
      imageUrl: null,
      createdAt: "2026-03-12T09:05:00Z",
    },
    {
      id: "msg-003",
      chatRoomId: "chat-001",
      sender: { id: "user-001", name: "Nguyễn Văn An", avatarUrl: null },
      type: "text",
      content: "Thứ 6 nhé! Sân Q7 lúc 5h chiều?",
      imageUrl: null,
      createdAt: "2026-03-12T09:10:00Z",
    },
    {
      id: "msg-004",
      chatRoomId: "chat-001",
      sender: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null },
      type: "text",
      content: "OK! Mình mang thêm vợt dự phòng nhé.",
      imageUrl: null,
      createdAt: "2026-03-12T10:00:00Z",
    },
    {
      id: "msg-010",
      chatRoomId: "chat-001",
      sender: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null },
      type: "text",
      content: "Hẹn gặp sân lúc 5h nhé!",
      imageUrl: null,
      createdAt: "2026-03-12T10:30:00Z",
    },
  ],
  "chat-002": [
    {
      id: "msg-011",
      chatRoomId: "chat-002",
      sender: null,
      type: "system",
      content: "Ngô Thị Giang đã tạo nhóm",
      imageUrl: null,
      createdAt: "2026-03-08T14:00:00Z",
    },
    {
      id: "msg-012",
      chatRoomId: "chat-002",
      sender: { id: "user-004", name: "Phạm Văn Đức", avatarUrl: null },
      type: "text",
      content: "Chào mọi người! Mình rất vui được tham gia giải này.",
      imageUrl: null,
      createdAt: "2026-03-08T14:05:00Z",
    },
    {
      id: "msg-020",
      chatRoomId: "chat-002",
      sender: null,
      type: "system",
      content: "Lịch thi đấu đã được cập nhật",
      imageUrl: null,
      createdAt: "2026-03-12T09:00:00Z",
    },
  ],
  "chat-003": [
    {
      id: "msg-030",
      chatRoomId: "chat-003",
      sender: { id: "user-007", name: "Ngô Thị Giang", avatarUrl: null },
      type: "text",
      content: "Cảm ơn bạn đã tham gia giải!",
      imageUrl: null,
      createdAt: "2026-03-11T15:00:00Z",
    },
  ],
  "chat-004": [
    {
      id: "msg-040",
      chatRoomId: "chat-004",
      sender: { id: "user-002", name: "Trần Văn Bình", avatarUrl: null },
      type: "text",
      content: "Ai có thể đến sớm 15 phút không?",
      imageUrl: null,
      createdAt: "2026-03-10T18:00:00Z",
    },
  ],
};

export const mockNotifications = [
  {
    id: "notif-001",
    type: "tournament_invite",
    title: "Lời mời tham gia giải",
    body: "Ngô Thị Giang đã mời bạn tham gia 'VN Pickleball Championship 2026'",
    isRead: false,
    data: { tournamentId: "tour-005" },
    createdAt: "2026-03-12T14:00:00Z",
  },
  {
    id: "notif-002",
    type: "match_scheduled",
    title: "Trận đấu đã được lên lịch",
    body: "Trận đấu vòng 2 của bạn với Hoàng Thị Em đã được lên lịch vào 15:00 hôm nay.",
    isRead: false,
    data: { matchId: "match-003", tournamentId: "tour-001" },
    createdAt: "2026-03-12T10:00:00Z",
  },
  {
    id: "notif-003",
    type: "match_result",
    title: "Kết quả trận đấu",
    body: "Bạn đã thắng trận đấu với Trần Văn Bình với tỷ số 11-7, 9-11, 11-8",
    isRead: true,
    data: { matchId: "match-001", tournamentId: "tour-001" },
    createdAt: "2026-03-12T10:35:00Z",
  },
  {
    id: "notif-004",
    type: "new_follower",
    title: "Người theo dõi mới",
    body: "Phạm Văn Đức đã bắt đầu theo dõi bạn.",
    isRead: false,
    data: { userId: "user-004" },
    createdAt: "2026-03-11T16:00:00Z",
  },
  {
    id: "notif-005",
    type: "game_invite",
    title: "Lời mời chơi game",
    body: "Trần Văn Bình đã mời bạn tham gia 'Giao hữu cuối tuần Q7'",
    isRead: true,
    data: { gameId: "game-001" },
    createdAt: "2026-03-12T08:00:00Z",
  },
  {
    id: "notif-006",
    type: "request_approved",
    title: "Yêu cầu được chấp nhận",
    body: "Yêu cầu tham gia 'Giải Mùa Xuân 2026' của bạn đã được chấp nhận.",
    isRead: true,
    data: { tournamentId: "tour-001" },
    createdAt: "2026-03-06T11:00:00Z",
  },
  {
    id: "notif-007",
    type: "new_message",
    title: "Tin nhắn mới",
    body: "Ngô Thị Giang: Cảm ơn bạn đã tham gia giải!",
    isRead: true,
    data: { chatRoomId: "chat-003" },
    createdAt: "2026-03-11T15:00:00Z",
  },
  {
    id: "notif-008",
    type: "tournament_started",
    title: "Giải đấu bắt đầu",
    body: "'Giải Mùa Xuân 2026' đã bắt đầu. Chúc bạn thi đấu tốt!",
    isRead: true,
    data: { tournamentId: "tour-001" },
    createdAt: "2026-04-15T08:00:00Z",
  },
];

export const mockFollowing = [
  { id: "user-002", name: "Trần Văn Bình", avatarUrl: null, skillLevel: 4.0, isMutual: true },
  { id: "user-004", name: "Phạm Văn Đức", avatarUrl: null, skillLevel: 4.5, isMutual: false },
  { id: "user-007", name: "Ngô Thị Giang", avatarUrl: null, skillLevel: 5.0, isMutual: true },
];

export const mockFollowers = [
  { id: "user-002", name: "Trần Văn Bình", avatarUrl: null, skillLevel: 4.0, isMutual: true },
  { id: "user-003", name: "Lê Thị Chi", avatarUrl: null, skillLevel: 2.5, isMutual: false },
  { id: "user-007", name: "Ngô Thị Giang", avatarUrl: null, skillLevel: 5.0, isMutual: true },
  { id: "user-008", name: "Bùi Văn Hùng", avatarUrl: null, skillLevel: 3.0, isMutual: false },
];

export const mockMyTournamentHistory = [
  {
    id: "tour-001",
    name: "Giải Mùa Xuân 2026",
    type: "singles",
    status: "in_progress",
    date: "2026-04-15",
    location: "Sân XYZ, Quận 1, TP.HCM",
    role: "player",
    result: null,
  },
  {
    id: "tour-003",
    name: "Giải Nội Bộ Công Ty Tech Việt",
    type: "singles",
    status: "completed",
    date: "2026-03-05",
    location: "Sân Phước Kiển, Nhà Bè, TP.HCM",
    role: "creator",
    result: { groupName: "A", rank: 1, wins: 3, losses: 0 },
  },
];

// Helper: Get user by ID
export function getUserById(id: string) {
  return mockUsers.find((u) => u.id === id) || null;
}

// Helper: Get tournament by ID
export function getTournamentById(id: string) {
  return mockTournaments.find((t) => t.id === id) || null;
}

// Helper: Get game by ID
export function getCommunityGameById(id: string) {
  return mockCommunityGames.find((g) => g.id === id) || null;
}

// Helper: Format skill level
export function formatSkillLevel(level: number): string {
  return level.toFixed(1);
}

// Helper: Skill level to label
export function skillLevelLabel(level: string | number): string {
  const n = typeof level === "string" ? parseFloat(level) : level;
  if (n <= 2.0) return "Mới học";
  if (n <= 2.5) return "Cơ bản";
  if (n <= 3.0) return "Trung bình";
  if (n <= 3.5) return "Khá";
  if (n <= 4.0) return "Tốt";
  if (n <= 4.5) return "Giỏi";
  return "Chuyên nghiệp";
}

export function getStatusLabel(status: string): string {
  const map: Record<string, string> = {
    draft: "Nháp",
    open: "Đang mở",
    ready: "Sẵn sàng",
    in_progress: "Đang diễn ra",
    completed: "Hoàn thành",
    cancelled: "Đã hủy",
    scheduled: "Chờ thi đấu",
    walkover: "Bỏ cuộc",
    full: "Đã đầy",
  };
  return map[status] || status;
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    draft: "bg-gray-100 text-gray-600",
    open: "bg-green-100 text-green-700",
    ready: "bg-blue-100 text-blue-700",
    in_progress: "bg-orange-100 text-orange-700",
    completed: "bg-purple-100 text-purple-700",
    cancelled: "bg-red-100 text-red-600",
    scheduled: "bg-sky-100 text-sky-700",
    walkover: "bg-gray-100 text-gray-600",
    full: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-green-100 text-green-700",
    invited_pending: "bg-blue-100 text-blue-700",
    request_pending: "bg-yellow-100 text-yellow-700",
    rejected: "bg-red-100 text-red-600",
    waitlist: "bg-orange-100 text-orange-700",
  };
  return map[status] || "bg-gray-100 text-gray-600";
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function formatDateTime(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "Vừa xong";
  if (minutes < 60) return `${minutes} phút trước`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} giờ trước`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} ngày trước`;
  return formatDate(dateStr);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
