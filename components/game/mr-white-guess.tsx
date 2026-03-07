"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { GameAction, Player } from "@/lib/game-types"

type MrWhiteGuessProps = {
  players: Player[]
  eliminatedPlayerId: string | null
  dispatch: React.Dispatch<GameAction>
}

export function MrWhiteGuess({
  players,
  eliminatedPlayerId,
  dispatch,
}: MrWhiteGuessProps) {
  const [guess, setGuess] = useState("")
  const mrWhite = players.find((p) => p.id === eliminatedPlayerId)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!guess.trim()) return
    dispatch({ type: "MR_WHITE_GUESS", payload: { guess: guess.trim() } })
  }

  return (
    <div
      data-slot="mr-white-guess"
      className="flex flex-col items-center gap-6 py-8"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex size-16 items-center justify-center rounded-full bg-muted/30 ring-1 ring-foreground/10">
          <span className="font-mono text-2xl text-muted-foreground">?</span>
        </div>
        <div className="text-center">
          <h2 className="text-xl font-medium">Last Chance</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            {mrWhite?.name} was Mr. White — one guess at the civilian word.
          </p>
        </div>
      </div>

      <div className="w-full rounded-lg border border-dashed border-foreground/10 px-4 py-3 text-center text-sm text-muted-foreground">
        Pass the phone to <span className="font-medium text-foreground">{mrWhite?.name}</span>
      </div>

      <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3">
        <Input
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Enter your guess..."
          className="h-12 text-base font-mono text-center"
          autoFocus
        />
        <Button
          type="submit"
          className="w-full cursor-pointer"
          size="lg"
          disabled={!guess.trim()}
        >
          Submit Guess
        </Button>
      </form>
    </div>
  )
}
