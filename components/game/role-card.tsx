"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Player } from "@/lib/game-types";
import { Eye, EyeOff } from "lucide-react";

type RoleCardProps = {
  player: Player;
};

export function RoleCard({ player }: RoleCardProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <div data-slot="role-card" className="perspective-[600px] w-full">
      <button
        type="button"
        onClick={() => setIsRevealed(!isRevealed)}
        className={cn(
          "relative h-56 w-full cursor-pointer transition-transform duration-500",
          "[transform-style:preserve-3d]",
          isRevealed && "[transform:rotateY(180deg)]",
        )}
      >
        {/* Front face - hidden */}
        <div
          className={cn(
            "bg-card ring-foreground/10 absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl ring-1",
            "[backface-visibility:hidden]",
          )}
        >
          <Eye className="text-muted-foreground size-10" />
          <p className="text-muted-foreground text-sm">
            Tap to reveal your word
          </p>
        </div>

        {/* Back face - revealed */}
        <div
          className={cn(
            "bg-card ring-foreground/10 absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-xl ring-1",
            "[backface-visibility:hidden] [transform:rotateY(180deg)]",
          )}
        >
          {isRevealed && (
            <>
              {player.word ? (
                <p className="text-2xl font-bold">{player.word}</p>
              ) : (
                <p className="text-muted-foreground text-lg italic">
                  No word assigned
                </p>
              )}
              <div className="text-muted-foreground mt-2 flex items-center gap-1 text-xs">
                <EyeOff className="size-3" />
                Tap to hide
              </div>
            </>
          )}
        </div>
      </button>
    </div>
  );
}
