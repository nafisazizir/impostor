"use client";

import { useReducer } from "react";
import { gameReducer, initialGameState } from "@/lib/game-reducer";
import { SetupScreen } from "./setup-screen";
import { RoleReveal } from "./role-reveal";
import { DiscussionPhase } from "./discussion-phase";
import { VotingPhase } from "./voting-phase";
import { MrWhiteGuess } from "./mr-white-guess";
import { GameOverScreen } from "./game-over-screen";

export function GameContainer() {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);

  return (
    <>
      <div
        data-slot="game-container"
        className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-5 py-8 sm:max-w-xl sm:px-6 sm:py-12"
      >
        {state.phase === "setup" && (
          <div key="setup" className="animate-fade-in-up">
            <SetupScreen dispatch={dispatch} />
          </div>
        )}

        {state.phase === "role-reveal" && (
          <div key="role-reveal" className="animate-fade-in-up">
            <RoleReveal players={state.players} dispatch={dispatch} />
          </div>
        )}

        {state.phase === "discussion" && (
          <div key="discussion" className="animate-fade-in-up">
            <DiscussionPhase
              players={state.players}
              roundNumber={state.roundNumber}
              eliminatedPlayerId={state.eliminatedPlayerId}
              startingPlayerId={state.startingPlayerId}
              dispatch={dispatch}
            />
          </div>
        )}

        {state.phase === "voting" && (
          <div key="voting" className="animate-fade-in-up">
            <VotingPhase state={state} dispatch={dispatch} />
          </div>
        )}

        {state.phase === "mr-white-guess" && (
          <div key="mr-white-guess" className="animate-fade-in-up">
            <MrWhiteGuess
              players={state.players}
              eliminatedPlayerId={state.eliminatedPlayerId}
              dispatch={dispatch}
            />
          </div>
        )}

        {state.phase === "game-over" && (
          <div key="game-over" className="animate-fade-in-up">
            <GameOverScreen state={state} dispatch={dispatch} />
          </div>
        )}
      </div>
    </>
  );
}
