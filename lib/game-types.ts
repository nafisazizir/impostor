export type GamePhase =
  | "setup"
  | "role-reveal"
  | "discussion"
  | "voting"
  | "mr-white-guess"
  | "game-over"

export type Role = "civilian" | "impostor" | "mr-white"

export type Player = {
  id: string
  name: string
  role: Role
  word: string | null
  isAlive: boolean
}

export type WordPair = {
  civilian: string
  impostor: string
}

export type GameState = {
  phase: GamePhase
  players: Player[]
  wordPair: WordPair | null
  currentRevealIndex: number
  eliminatedPlayerId: string | null
  winner: "civilians" | "impostors" | "mr-white" | null
  roundNumber: number
  startingPlayerId: string | null
}

export type GameAction =
  | {
      type: "START_GAME"
      payload: {
        playerNames: string[]
        impostorCount: number
        mrWhiteCount: number
      }
    }
  | { type: "RENAME_PLAYER"; payload: { playerId: string; name: string } }
  | { type: "REVEAL_NEXT" }
  | { type: "START_DISCUSSION" }
  | { type: "END_DISCUSSION" }
  | { type: "ELIMINATE_PLAYER"; payload: { playerId: string } }
  | { type: "MR_WHITE_GUESS"; payload: { guess: string } }
  | { type: "CONTINUE_GAME" }
  | { type: "RESET" }
