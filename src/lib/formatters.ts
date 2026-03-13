/**
 * Format a date string to a localized Vietnamese format.
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/**
 * Format a date string to include time.
 */
export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Returns relative time string (e.g. "3 phút trước").
 */
export function timeAgo(dateString: string): string {
  const now = Date.now();
  const past = new Date(dateString).getTime();
  const diff = Math.floor((now - past) / 1000);

  if (diff < 60) return 'Vừa xong';
  if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)} ngày trước`;
  return formatDate(dateString);
}

/**
 * Format score display: "21 - 15"
 */
export function formatScore(homeScore?: number, awayScore?: number): string {
  if (homeScore === undefined || awayScore === undefined) return '- : -';
  return `${homeScore} - ${awayScore}`;
}

/**
 * Format skill level to a display string (e.g. 3.5 → "3.5")
 */
export function formatSkillLevel(level?: number): string {
  if (!level) return 'Chưa xác định';
  return level.toFixed(1);
}

/**
 * Truncate text to a given length.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}
