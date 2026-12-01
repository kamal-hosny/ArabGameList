"use client";

import { RotateCcw, Search } from "lucide-react";
import { FadeIn } from "@/components/animation/fade-in";
import { GameCard } from "@/components/molecules/game-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/hooks/use-redux";
import {
  resetFilters,
  setSearchQuery,
  setStatusFilter,
  updateGameStatus,
} from "@/store/slices/gamesSlice";
import type { GameStatus } from "@/types";
import { GAME_STATUS_LABELS } from "@/utils/formatters";

const FILTER_OPTIONS: Array<{ value: GameStatus | "all"; label: string }> = [
  { value: "all", label: "All Games" },
  { value: "playing", label: GAME_STATUS_LABELS.playing },
  { value: "completed", label: GAME_STATUS_LABELS.completed },
  { value: "plan_to_play", label: GAME_STATUS_LABELS.plan_to_play },
  { value: "on_hold", label: GAME_STATUS_LABELS.on_hold },
  { value: "dropped", label: GAME_STATUS_LABELS.dropped },
];

/**
 * Interactive game list catalog backed by Redux Toolkit and redux-persist.
 */
export function GameCatalog() {
  const dispatch = useAppDispatch();
  const { items, searchQuery, statusFilter } = useAppSelector(
    (state) => state.games
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredGames = items.filter((game) => {
    const matchesStatus =
      statusFilter === "all" || game.status === statusFilter;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      game.title.toLowerCase().includes(normalizedQuery) ||
      game.genre.toLowerCase().includes(normalizedQuery) ||
      game.developer.toLowerCase().includes(normalizedQuery);
    return matchesStatus && matchesQuery;
  });

  const hasActiveFilters = normalizedQuery.length > 0 || statusFilter !== "all";

  return (
    <section id="catalog" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Curated Game List
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Filter by play status or update any title&apos;s status directly in
            your persisted list.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            placeholder="Search title, genre, studio..."
            className="pl-9"
            aria-label="Search games"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((option) => {
            const active = statusFilter === option.value;
            return (
              <Button
                key={option.value}
                type="button"
                size="sm"
                variant={active ? "default" : "outline"}
                onClick={() => dispatch(setStatusFilter(option.value))}
              >
                {option.label}
              </Button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>
            Showing <strong className="text-foreground">{filteredGames.length}</strong>{" "}
            of {items.length} games
          </span>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => dispatch(resetFilters())}
            >
              <RotateCcw className="size-3.5" />
              Reset
            </Button>
          )}
        </div>
      </div>

      {filteredGames.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed bg-muted/20 p-12 text-center">
          <p className="text-base font-medium">No games match your filters</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing your search query or switching to All Games.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            onClick={() => dispatch(resetFilters())}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((game, index) => (
            <FadeIn key={game.id} delayMs={index * 50}>
              <GameCard
                game={game}
                onStatusChange={(id, status) =>
                  dispatch(updateGameStatus({ id, status }))
                }
              />
            </FadeIn>
          ))}
        </div>
      )}
    </section>
  );
}
