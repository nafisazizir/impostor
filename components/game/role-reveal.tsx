"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { GameAction, Player } from "@/lib/game-types";
import { cn } from "@/lib/utils";
import { Play } from "lucide-react";

type RoleRevealProps = {
  players: Player[];
  dispatch: React.Dispatch<GameAction>;
};

export function RoleReveal({ players, dispatch }: RoleRevealProps) {
  const [claimedIds, setClaimedIds] = useState<Set<string>>(new Set());
  const [activePlayerId, setActivePlayerId] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState("");

  const activePlayer = players.find((p) => p.id === activePlayerId);
  const allClaimed = claimedIds.size >= players.length;

  function handleCardTap(playerId: string) {
    if (claimedIds.has(playerId)) return;
    setActivePlayerId(playerId);
    setNameInput("");
  }

  function handleDone() {
    if (!activePlayerId || !nameInput.trim()) return;
    dispatch({
      type: "RENAME_PLAYER",
      payload: { playerId: activePlayerId, name: nameInput.trim() },
    });
    setClaimedIds((prev) => new Set(prev).add(activePlayerId));
    dispatch({ type: "REVEAL_NEXT" });
    setActivePlayerId(null);
  }

  return (
    <div
      data-slot="role-reveal"
      className="flex flex-col items-center gap-6 py-8"
    >
      <div className="text-center">
        <h2 className="text-xl font-medium">Pick Your Card</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Tap an unclaimed card to see your word
        </p>
        <p className="text-muted-foreground mt-1.5 font-mono text-xs tabular-nums">
          {claimedIds.size} / {players.length} claimed
        </p>
      </div>

      <div className="grid w-full grid-cols-3 gap-3">
        {players.map((player, index) => {
          const isClaimed = claimedIds.has(player.id);
          return (
            <button
              key={player.id}
              type="button"
              onClick={() => handleCardTap(player.id)}
              disabled={isClaimed}
              className={cn(
                "flex aspect-3/4 flex-col items-center justify-center rounded-xl ring-1 ring-foreground/10 bg-card transition-all duration-150",
                isClaimed
                  ? "cursor-default"
                  : "hover:ring-foreground/20 hover:bg-muted/30 cursor-pointer active:scale-[0.97]",
              )}
            >
              {isClaimed ? (
                <span className="wrap-break-word text-center text-muted-foreground text-xl truncate">
                    {player.name}
                  </span>
              ) : (
                <span className="font-mono text-2xl text-muted-foreground tabular-nums">
                  {index + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {allClaimed && (
        <Button
          className="w-full cursor-pointer"
          size="lg"
          onClick={() => dispatch({ type: "START_DISCUSSION" })}
        >
          <Play className="size-4" />
          Start Discussion
        </Button>
      )}

      <Dialog open={!!activePlayerId} onOpenChange={() => {}}>
        <DialogContent showCloseButton={false}>
          {activePlayer && (
            <>
              <DialogHeader>
                <DialogTitle className="text-center text-sm font-normal text-muted-foreground">
                  Your Word
                </DialogTitle>
                <DialogDescription className="text-center">
                  Remember your word &mdash; don&apos;t show anyone!
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col items-center gap-3 py-4">
                {activePlayer.word ? (
                  <p className="font-mono text-3xl font-normal">
                    {activePlayer.word}
                  </p>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <p className="font-mono text-3xl text-muted-foreground">
                      ???
                    </p>
                    <p className="text-base font-medium">
                      You&apos;re Mr. White
                    </p>
                    <p className="text-xs text-muted-foreground">
                      You have no word. Blend in.
                    </p>
                  </div>
                )}
              </div>

              <Input
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your name"
                className="text-center"
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleDone();
                }}
              />

              <DialogFooter>
                <Button
                  className="w-full cursor-pointer"
                  onClick={handleDone}
                  disabled={!nameInput.trim()}
                >
                  Done
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
