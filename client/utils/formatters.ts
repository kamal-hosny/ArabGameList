import type { GameStatus } from "@/types";

export const GAME_STATUS_LABELS: Record<GameStatus, string> = {
  playing: "Playing",
  completed: "Completed",
  plan_to_play: "Plan to Play",
  on_hold: "On Hold",
  dropped: "Dropped",
};

/**
 * Returns user initials (up to 2 uppercase characters) for avatar fallbacks.
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/[\s_]+/).filter(Boolean);
  if (parts.length === 0) return "AG";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

/**
 * Formats a numeric score (e.g. 9.4) consistently to one decimal place.
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

/**
 * Formats hours played into a compact label.
 */
export function formatHours(hours: number): string {
  if (hours <= 0) return "0h";
  return `${hours}h`;
}
