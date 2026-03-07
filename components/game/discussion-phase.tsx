"use client"

import { Button } from "@/components/ui/button"
import type { GameAction, Player } from "@/lib/game-types"
import { cn } from "@/lib/utils"

type DiscussionPhaseProps = {
  players: Player[]
  roundNumber: number
  eliminatedPlayerId: string | null
  startingPlayerId: string | null
  dispatch: React.Dispatch<GameAction>
}

export function DiscussionPhase({
  players,
  roundNumber,
  eliminatedPlayerId,
  startingPlayerId,
  dispatch,
}: DiscussionPhaseProps) {
  const eliminatedPlayer = eliminatedPlayerId
    ? players.find((p) => p.id === eliminatedPlayerId)
    : null

  return (
    <div data-slot="discussion-phase" className="flex flex-col items-center gap-6 py-4">
      <div className="text-center">
        <div className="mb-2 inline-flex items-center rounded-full bg-muted/50 px-3 py-1 text-xs font-mono text-muted-foreground ring-1 ring-foreground/5">
          Round <span className="ml-1 tabular-nums">{roundNumber}</span>
        </div>
        <h2 className="text-xl font-medium">Discussion</h2>
      </div>

      {roundNumber === 1 && startingPlayerId && (
        <div className="w-full rounded-lg border border-dashed border-foreground/10 px-4 py-3 text-center text-sm">
          <span className="font-medium">
            {players.find((p) => p.id === startingPlayerId)?.name}
          </span>{" "}
          <span className="text-muted-foreground">goes first</span>
        </div>
      )}

      {eliminatedPlayer && (
        <div className="w-full rounded-lg border border-dashed border-foreground/10 px-4 py-3 text-center text-sm">
          <span className="font-medium">{eliminatedPlayer.name}</span>{" "}
          <span className="text-muted-foreground">was eliminated — they were</span>{" "}
          <span
            className={cn(
              "font-medium",
              eliminatedPlayer.role === "impostor" && "text-destructive",
              eliminatedPlayer.role === "mr-white" && "text-muted-foreground"
            )}
          >
            {eliminatedPlayer.role === "mr-white"
              ? "Mr. White"
              : eliminatedPlayer.role === "impostor"
                ? "an Impostor"
                : "a Civilian"}
          </span>
        </div>
      )}

      {/* Players grid with initial circles */}
      <div className="flex w-full flex-wrap justify-center gap-4">
        {players.map((player) => (
          <div
            key={player.id}
            className={cn(
              "flex flex-col items-center gap-1.5",
              !player.isAlive && "opacity-30"
            )}
          >
            <div className="flex size-9 items-center justify-center rounded-full bg-muted ring-1 ring-foreground/10">
              <span className="font-mono text-sm">
                {player.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <span
              className={cn(
                "max-w-[3.5rem] truncate text-center text-[10px] text-muted-foreground",
                !player.isAlive && "line-through"
              )}
            >
              {player.name}
            </span>
          </div>
        ))}
      </div>

      <Button
        className="w-full cursor-pointer"
        size="lg"
        onClick={() => dispatch({ type: "END_DISCUSSION" })}
      >
        Proceed to Vote
      </Button>
    </div>
  )
}
