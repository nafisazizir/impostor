import type { GameAction, GameState } from "./game-types"
import {
  assignRoles,
  checkWinCondition,
  pickRandomWordPair,
} from "./game-utils"
import wordPairs from "@/data/word-pairs.json"

export const initialGameState: GameState = {
  phase: "setup",
  players: [],
  wordPair: null,
  currentRevealIndex: 0,
  eliminatedPlayerId: null,
  winner: null,
  roundNumber: 1,
  startingPlayerId: null,
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START_GAME": {
      const { playerNames, impostorCount, mrWhiteCount } = action.payload
      const wordPair = pickRandomWordPair(wordPairs)
      const players = assignRoles(
        playerNames,
        impostorCount,
        mrWhiteCount,
        wordPair
      )
      return {
        ...state,
        phase: "role-reveal",
        players,
        wordPair,
        currentRevealIndex: 0,
        roundNumber: 1,
        eliminatedPlayerId: null,
        winner: null,
      }
    }

    case "RENAME_PLAYER": {
      const { playerId, name } = action.payload
      return {
        ...state,
        players: state.players.map((p) =>
          p.id === playerId ? { ...p, name } : p
        ),
      }
    }

    case "REVEAL_NEXT": {
      const nextIndex = state.currentRevealIndex + 1
      return {
        ...state,
        currentRevealIndex: nextIndex,
      }
    }

    case "START_DISCUSSION": {
      let startingPlayerId = state.startingPlayerId
      if (state.roundNumber === 1) {
        const eligible = state.players.filter(
          (p) => p.isAlive && p.role !== "mr-white"
        )
        startingPlayerId =
          eligible[Math.floor(Math.random() * eligible.length)].id
      }
      return {
        ...state,
        phase: "discussion",
        startingPlayerId,
      }
    }

    case "END_DISCUSSION": {
      return {
        ...state,
        phase: "voting",
        eliminatedPlayerId: null,
      }
    }

    case "ELIMINATE_PLAYER": {
      const { playerId } = action.payload
      const player = state.players.find((p) => p.id === playerId)
      const updatedPlayers = state.players.map((p) =>
        p.id === playerId ? { ...p, isAlive: false } : p
      )

      if (player?.role === "mr-white") {
        return {
          ...state,
          phase: "mr-white-guess",
          players: updatedPlayers,
          eliminatedPlayerId: playerId,
        }
      }

      const winResult = checkWinCondition(updatedPlayers)
      if (winResult) {
        return {
          ...state,
          phase: "game-over",
          players: updatedPlayers,
          eliminatedPlayerId: playerId,
          winner: winResult,
        }
      }

      return {
        ...state,
        players: updatedPlayers,
        eliminatedPlayerId: playerId,
      }
    }

    case "MR_WHITE_GUESS": {
      const { guess } = action.payload
      const isCorrect =
        guess.trim().toLowerCase() ===
        state.wordPair?.civilian.trim().toLowerCase()

      if (isCorrect) {
        return {
          ...state,
          phase: "game-over",
          winner: "mr-white",
        }
      }

      const winResult = checkWinCondition(state.players)
      if (winResult) {
        return {
          ...state,
          phase: "game-over",
          winner: winResult,
        }
      }

      return {
        ...state,
        phase: "discussion",
        roundNumber: state.roundNumber + 1,
      }
    }

    case "CONTINUE_GAME": {
      const winResult = checkWinCondition(state.players)
      if (winResult) {
        return {
          ...state,
          phase: "game-over",
          winner: winResult,
        }
      }
      return {
        ...state,
        phase: "discussion",
        roundNumber: state.roundNumber + 1,
      }
    }

    case "RESET": {
      return { ...initialGameState }
    }

    default:
      return state
  }
}
