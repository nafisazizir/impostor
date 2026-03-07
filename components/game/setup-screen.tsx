"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { GameAction } from "@/lib/game-types"
import { Minus, Plus } from "lucide-react"

type SetupScreenProps = {
  dispatch: React.Dispatch<GameAction>
}

export function SetupScreen({ dispatch }: SetupScreenProps) {
  const [playerCount, setPlayerCount] = useState(4)
  const [impostorCount, setImpostorCount] = useState(1)
  const [mrWhiteCount, setMrWhiteCount] = useState(0)

  const civilianCount = playerCount - impostorCount - mrWhiteCount
  const isValid = civilianCount > impostorCount + mrWhiteCount

  function handlePlayerCountChange(delta: number) {
    const newCount = Math.min(20, Math.max(3, playerCount + delta))
    setPlayerCount(newCount)
    const maxBad = Math.floor((newCount - 1) / 2)
    if (impostorCount + mrWhiteCount > maxBad) {
      const newImpostor = Math.min(impostorCount, maxBad)
      const newMrWhite = Math.min(mrWhiteCount, maxBad - newImpostor)
      setImpostorCount(newImpostor)
      setMrWhiteCount(newMrWhite)
    }
  }

  function handleImpostorChange(delta: number) {
    const newCount = impostorCount + delta
    if (newCount < 1) return
    if (newCount + mrWhiteCount >= playerCount) return
    if (playerCount - newCount - mrWhiteCount <= newCount + mrWhiteCount) return
    setImpostorCount(newCount)
  }

  function handleMrWhiteChange(delta: number) {
    const newCount = mrWhiteCount + delta
    if (newCount < 0) return
    if (impostorCount + newCount >= playerCount) return
    if (playerCount - impostorCount - newCount <= impostorCount + newCount)
      return
    setMrWhiteCount(newCount)
  }

  function handleStart() {
    if (!isValid) return
    const playerNames = Array.from(
      { length: playerCount },
      (_, i) => `Player ${i + 1}`
    )
    dispatch({
      type: "START_GAME",
      payload: {
        playerNames,
        impostorCount,
        mrWhiteCount,
      },
    })
  }

  return (
    <div data-slot="setup-screen" className="flex flex-col gap-8">
      {/* Branded header */}
      <div className="text-center">
        <h1
          className="text-4xl font-light tracking-tighter sm:text-5xl"
        >
          Impostor
        </h1>
        <p className="text-muted-foreground mt-2 text-sm text-balance">
          One word. Two teams. Figure out who doesn&apos;t belong.
        </p>
      </div>

      {/* Settings panel */}
      <div className="rounded-xl ring-1 ring-foreground/10 bg-card">
        {/* Players row */}
        <div className="flex items-center justify-between px-4 py-3.5">
          <div>
            <span className="text-sm font-medium">Players</span>
            <p className="text-muted-foreground text-xs mt-0.5">
              You&apos;ll set names when passing the phone.
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon-sm"
              className="cursor-pointer"
              onClick={() => handlePlayerCountChange(-1)}
              disabled={playerCount <= 3}
            >
              <Minus className="size-3.5" />
            </Button>
            <span className="w-8 text-center font-mono font-normal tabular-nums">
              {playerCount}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              className="cursor-pointer"
              onClick={() => handlePlayerCountChange(1)}
              disabled={playerCount >= 20}
            >
              <Plus className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Dashed divider */}
        <div className="border-t border-dashed border-foreground/10" />

        {/* Impostors row */}
        <div className="flex items-center justify-between px-4 py-3.5">
          <div>
            <span className="text-sm font-medium">Impostors</span>
            <p className="text-muted-foreground text-xs mt-0.5">Get a similar word</p>
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon-sm"
              className="cursor-pointer"
              onClick={() => handleImpostorChange(-1)}
              disabled={impostorCount <= 1}
            >
              <Minus className="size-3.5" />
            </Button>
            <span className="w-8 text-center font-mono font-normal tabular-nums">
              {impostorCount}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              className="cursor-pointer"
              onClick={() => handleImpostorChange(1)}
            >
              <Plus className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Dashed divider */}
        <div className="border-t border-dashed border-foreground/10" />

        {/* Mr. White row */}
        <div className="flex items-center justify-between px-4 py-3.5">
          <div>
            <span className="text-sm font-medium">Mr. White</span>
            <p className="text-muted-foreground text-xs mt-0.5">Gets no word at all</p>
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon-sm"
              className="cursor-pointer"
              onClick={() => handleMrWhiteChange(-1)}
              disabled={mrWhiteCount <= 0}
            >
              <Minus className="size-3.5" />
            </Button>
            <span className="w-8 text-center font-mono font-normal tabular-nums">
              {mrWhiteCount}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              className="cursor-pointer"
              onClick={() => handleMrWhiteChange(1)}
            >
              <Plus className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Dashed divider */}
        <div className="border-t border-dashed border-foreground/10" />

        {/* Role breakdown footer */}
        <div className="flex justify-between px-4 py-3 bg-muted/30 rounded-b-xl text-xs text-muted-foreground font-mono">
          <span>
            Civilians: <span className="tabular-nums">{civilianCount}</span>
          </span>
          <span>
            Bad team: <span className="tabular-nums">{impostorCount + mrWhiteCount}</span>
          </span>
        </div>
      </div>

      {!isValid && civilianCount <= impostorCount + mrWhiteCount && (
        <p className="text-destructive text-xs text-center">
          Civilians must outnumber the bad team.
        </p>
      )}

      <Button
        className="cursor-pointer"
        size="lg"
        onClick={handleStart}
        disabled={!isValid}
      >
        Start Game
      </Button>
    </div>
  )
}
