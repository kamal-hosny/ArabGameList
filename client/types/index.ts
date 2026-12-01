export type GameStatus =
  | "playing"
  | "completed"
  | "plan_to_play"
  | "on_hold"
  | "dropped";

export type GamePlatform = "PC" | "PS5" | "Xbox" | "Switch" | "Mobile";

export interface Game {
  id: string;
  title: string;
  slug: string;
  genre: string;
  platforms: GamePlatform[];
  releaseYear: number;
  developer: string;
  rating: number;
  hoursPlayed: number;
  status: GameStatus;
  summary: string;
  accentGradient: string;
  isFeatured?: boolean;
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
