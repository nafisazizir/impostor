"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { GameAction, GameState } from "@/lib/game-types"
import { cn } from "@/lib/utils"
import { Check, Skull } from "lucide-react"

type VotingPhaseProps = {
  state: GameState
  dispatch: React.Dispatch<GameAction>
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

function getRoleDisplayName(role: string) {
  switch (role) {
    case "impostor":
      return "Impostor"
    case "mr-white":
      return "Mr. White"
    default:
      return "Civilian"
  }
}

export function VotingPhase({ state, dispatch }: VotingPhaseProps) {
  const { players, eliminatedPlayerId } = state
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const alivePlayers = players.filter((p) => p.isAlive)
  const eliminatedPlayer = eliminatedPlayerId
    ? players.find((p) => p.id === eliminatedPlayerId)
    : null

  // View B: Role reveal after elimination
  if (eliminatedPlayerId && eliminatedPlayer) {
    return (
      <div
        data-slot="voting-phase"
        className="flex flex-col items-center gap-8 py-8"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10 ring-1 ring-destructive/20">
            <Skull className="size-8 text-destructive" />
          </div>
          <h2 className="font-mono text-lg">
            {eliminatedPlayer.name}
          </h2>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            Their role
          </p>
          <Badge
            variant={getRoleBadgeVariant(eliminatedPlayer.role)}
            className="px-4 py-1.5 text-base"
          >
            {getRoleDisplayName(eliminatedPlayer.role)}
          </Badge>
        </div>

        <Button
          className="w-full cursor-pointer"
          size="lg"
          onClick={() => dispatch({ type: "CONTINUE_GAME" })}
        >
          Next Round
        </Button>
      </div>
    )
  }

  // View A: Player selection
  const selectedPlayer = selectedId
    ? players.find((p) => p.id === selectedId)
    : null

  function handleEliminate() {
    if (!selectedId) return
    dispatch({ type: "ELIMINATE_PLAYER", payload: { playerId: selectedId } })
    setConfirmOpen(false)
    setSelectedId(null)
  }

  return (
    <div
      data-slot="voting-phase"
      className="flex flex-col items-center gap-6 py-4"
    >
      <div className="text-center">
        <h2 className="text-xl font-medium">Eliminate a Player</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Choose who to eliminate from the game
        </p>
      </div>

      <div className="flex w-full flex-col gap-2">
        {alivePlayers.map((player) => (
          <button
            key={player.id}
            type="button"
            className={cn(
              "flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-left transition-all duration-150",
              selectedId === player.id
                ? "bg-foreground/[0.08] ring-1 ring-foreground/20"
                : "ring-1 ring-transparent hover:bg-muted/50"
            )}
            onClick={() => setSelectedId(player.id)}
          >
            <span className="font-normal">{player.name}</span>
            {selectedId === player.id && (
              <Check className="text-primary size-5" />
            )}
          </button>
        ))}
      </div>

      <Button
        className="w-full cursor-pointer"
        size="lg"
        variant="destructive"
        onClick={() => setConfirmOpen(true)}
        disabled={!selectedId}
      >
        Eliminate
      </Button>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Eliminate {selectedPlayer?.name}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              className="cursor-pointer"
              onClick={handleEliminate}
            >
              Eliminate
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
