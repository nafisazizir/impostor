"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { GameAction, GameState } from "@/lib/game-types"
import { cn } from "@/lib/utils"

type GameOverScreenProps = {
  state: GameState
  dispatch: React.Dispatch<GameAction>
}

function getWinnerLabel(winner: GameState["winner"]) {
  switch (winner) {
    case "civilians":
      return "Civilians Win!"
    case "impostors":
      return "Impostors Win!"
    case "mr-white":
      return "Mr. White Wins!"
    default:
      return "Game Over"
  }
}

function getRoleBadgeVariant(role: string) {
  switch (role) {
    case "impostor":
      return "destructive" as const
    case "mr-white":
      return "outline" as const
    default:
      return "secondary" as const
  }
}

function getRoleLabel(role: string) {
  switch (role) {
    case "civilian":
      return "Civilian"
    case "impostor":
      return "Impostor"
    case "mr-white":
      return "Mr. White"
    default:
      return role
  }
}

export function GameOverScreen({ state, dispatch }: GameOverScreenProps) {
  const { players, wordPair, winner } = state

  return (
    <div
      data-slot="game-over-screen"
      className="flex flex-col items-center gap-8 py-8"
    >
      {/* Winner header */}
      <div className="text-center">
        <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
          Game Over
        </p>
        <h2
          className="mt-2 text-3xl font-medium tracking-tight"
        >
          {getWinnerLabel(winner)}
        </h2>
      </div>

      {/* Word pair */}
      {wordPair && (
        <div className="w-full rounded-xl ring-1 ring-foreground/10 bg-card">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <div className="py-4 text-center">
              <p className="text-xs text-muted-foreground">Civilian</p>
              <p className="mt-1 font-mono text-lg">{wordPair.civilian}</p>
            </div>
            <div className="flex h-full items-center border-x border-dashed border-foreground/10 px-3">
              <span className="text-xs text-muted-foreground">vs</span>
            </div>
            <div className="py-4 text-center">
              <p className="text-xs text-muted-foreground">Impostor</p>
              <p className="mt-1 font-mono text-lg">{wordPair.impostor}</p>
            </div>
          </div>
        </div>
      )}

      {/* All Roles */}
      <div className="w-full">
        <p className="text-muted-foreground mb-3 text-center text-xs uppercase tracking-wider">
          All Roles
        </p>
        <div className="rounded-xl ring-1 ring-foreground/10 bg-card">
          {players.map((player, index) => (
            <div key={player.id}>
              {index > 0 && (
                <div className="border-t border-dashed border-foreground/10" />
              )}
              <div
                className={cn(
                  "flex items-center justify-between px-4 py-3",
                  !player.isAlive && "opacity-40"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-7 items-center justify-center rounded-full bg-muted ring-1 ring-foreground/10">
                    <span className="font-mono text-xs">
                      {player.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "text-sm",
                      !player.isAlive && "line-through"
                    )}
                  >
                    {player.name}
                  </span>
                </div>
                <Badge variant={getRoleBadgeVariant(player.role)}>
                  {getRoleLabel(player.role)}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Button
        className="w-full cursor-pointer"
        size="lg"
        variant="outline"
        onClick={() => dispatch({ type: "RESET" })}
      >
        Play Again
      </Button>
    </div>
  )
}
