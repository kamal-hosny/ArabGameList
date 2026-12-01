import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Game, GameStatus } from "@/types";

export interface GamesState {
  items: Game[];
  searchQuery: string;
  statusFilter: GameStatus | "all";
}

const initialGames: Game[] = [
  {
    id: "game-1",
    title: "Elden Ring: Shadow of the Erdtree",
    slug: "elden-ring-shadow-of-the-erdtree",
    genre: "Action RPG",
    platforms: ["PC", "PS5", "Xbox"],
    releaseYear: 2024,
    developer: "FromSoftware",
    rating: 9.6,
    hoursPlayed: 112,
    status: "playing",
    summary:
      "Explore the Realm of Shadow with seamless dark-fantasy progression, build crafting, and colossal boss encounters.",
    accentGradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    isFeatured: true,
  },
  {
    id: "game-2",
    title: "Hollow Knight: Silksong",
    slug: "hollow-knight-silksong",
    genre: "Metroidvania",
    platforms: ["PC", "Switch", "PS5"],
    releaseYear: 2025,
    developer: "Team Cherry",
    rating: 9.3,
    hoursPlayed: 0,
    status: "plan_to_play",
    summary:
      "Ascend a haunted kingdom of silk and song as Hornet with agile acrobatics and handcrafted quests.",
    accentGradient: "from-rose-500/20 via-red-500/10 to-transparent",
    isFeatured: true,
  },
  {
    id: "game-3",
    title: "Baldur's Gate 3",
    slug: "baldurs-gate-3",
    genre: "CRPG",
    platforms: ["PC", "PS5", "Xbox"],
    releaseYear: 2023,
    developer: "Larian Studios",
    rating: 9.8,
    hoursPlayed: 145,
    status: "completed",
    summary:
      "Gather your party and shape the Forgotten Realms through tactical turn-based combat and branching choices.",
    accentGradient: "from-violet-500/20 via-indigo-500/10 to-transparent",
    isFeatured: true,
  },
  {
    id: "game-4",
    title: "Cyberpunk 2077: Phantom Liberty",
    slug: "cyberpunk-2077-phantom-liberty",
    genre: "Sci-Fi RPG",
    platforms: ["PC", "PS5", "Xbox"],
    releaseYear: 2023,
    developer: "CD PROJEKT RED",
    rating: 9.1,
    hoursPlayed: 64,
    status: "completed",
    summary:
      "High-stakes spy-thriller expansion set in Dogtown with revamped cyberware and high-octane combat.",
    accentGradient: "from-yellow-500/20 via-cyan-500/10 to-transparent",
  },
  {
    id: "game-5",
    title: "Hades II",
    slug: "hades-ii",
    genre: "Roguelike",
    platforms: ["PC", "Switch"],
    releaseYear: 2025,
    developer: "Supergiant Games",
    rating: 9.4,
    hoursPlayed: 38,
    status: "playing",
    summary:
      "Battle beyond the Underworld using dark sorcery as Melinoe in Supergiant's fast-paced mythological roguelike.",
    accentGradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
  },
  {
    id: "game-6",
    title: "Clair Obscur: Expedition 33",
    slug: "clair-obscur-expedition-33",
    genre: "Turn-Based RPG",
    platforms: ["PC", "PS5", "Xbox"],
    releaseYear: 2025,
    developer: "Sandfall Interactive",
    rating: 9.5,
    hoursPlayed: 22,
    status: "on_hold",
    summary:
      "Lead Expedition 33 in a reactive turn-based RPG inspired by Belle Epoque art and real-time parries.",
    accentGradient: "from-sky-500/20 via-blue-500/10 to-transparent",
  },
];

const initialState: GamesState = {
  items: initialGames,
  searchQuery: "",
  statusFilter: "all",
};

const gamesSlice = createSlice({
  name: "games",
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<GameStatus | "all">) {
      state.statusFilter = action.payload;
    },
    updateGameStatus(
      state,
      action: PayloadAction<{ id: string; status: GameStatus }>
    ) {
      const target = state.items.find((g) => g.id === action.payload.id);
      if (target) {
        target.status = action.payload.status;
      }
    },
    resetFilters(state) {
      state.searchQuery = "";
      state.statusFilter = "all";
    },
  },
});

export const {
  setSearchQuery,
  setStatusFilter,
  updateGameStatus,
  resetFilters,
} = gamesSlice.actions;
export default gamesSlice.reducer;
