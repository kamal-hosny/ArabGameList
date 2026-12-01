"use client";

import { Clock, Gamepad2, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Game, GameStatus } from "@/types";
import { formatHours, formatRating, GAME_STATUS_LABELS } from "@/utils/formatters";
import { cn } from "@/lib/utils";

interface GameCardProps {
  game: Game;
  onStatusChange: (id: string, status: GameStatus) => void;
}

const STATUS_BADGE_VARIANT: Record<
  GameStatus,
  "default" | "secondary" | "outline" | "destructive"
> = {
  playing: "default",
  completed: "secondary",
  plan_to_play: "outline",
  on_hold: "outline",
  dropped: "destructive",
};

const ALL_STATUSES: GameStatus[] = [
  "playing",
  "completed",
  "plan_to_play",
  "on_hold",
  "dropped",
];

/**
 * Game list item card built with shadcn Card primitives and interactive status selector.
 */
export function GameCard({ game, onStatusChange }: GameCardProps) {
  return (
    <Card className="group flex flex-col justify-between overflow-hidden rounded-xl border-border/80 bg-card transition-all hover:border-foreground/25 hover:shadow-md">
      <div>
        <div
          className={cn(
            "relative flex h-28 items-end justify-between border-b bg-gradient-to-br p-4",
            game.accentGradient
          )}
        >
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg border bg-background/80 backdrop-blur-xs">
              <Gamepad2 className="size-4 text-foreground" />
            </div>
            <div>
              <span className="text-xs font-medium text-muted-foreground">
                {game.developer} • {game.releaseYear}
              </span>
              <div className="flex items-center gap-1.5 text-xs font-medium">
                <span>{game.genre}</span>
              </div>
            </div>
          </div>

          <Badge variant={STATUS_BADGE_VARIANT[game.status]}>
            {GAME_STATUS_LABELS[game.status]}
          </Badge>
        </div>

        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-lg leading-snug">{game.title}</CardTitle>
            <div className="flex shrink-0 items-center gap-1 rounded-md border bg-muted/60 px-2 py-0.5 text-xs font-semibold">
              <Star className="size-3.5 fill-current text-amber-500" />
              <span>{formatRating(game.rating)}</span>
            </div>
          </div>
          <CardDescription className="line-clamp-2 pt-1">
            {game.summary}
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-4">
          <div className="flex flex-wrap gap-1.5">
            {game.platforms.map((platform) => (
              <Badge key={platform} variant="outline" className="font-normal">
                {platform}
              </Badge>
            ))}
          </div>
        </CardContent>
      </div>

      <CardFooter className="flex items-center justify-between gap-3 border-t bg-muted/20 pt-4">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5" />
          <span>{formatHours(game.hoursPlayed)} logged</span>
        </div>

        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="sr-only">Change status for {game.title}</span>
          <select
            value={game.status}
            onChange={(e) =>
              onStatusChange(game.id, e.target.value as GameStatus)
            }
            className="h-8 rounded-md border border-input bg-background px-2 text-xs font-medium text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 cursor-pointer"
          >
            {ALL_STATUSES.map((status) => (
              <option key={status} value={status}>
                {GAME_STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </label>
      </CardFooter>
    </Card>
  );
}
