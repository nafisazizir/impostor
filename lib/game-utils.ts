import type { Player, Role, WordPair } from "./game-types"

export function shuffle<T>(array: T[]): T[] {
  const result = [...array]
  const randomValues = new Uint32Array(result.length)
  crypto.getRandomValues(randomValues)
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomValues[i] % (i + 1)
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function assignRoles(
  playerNames: string[],
  impostorCount: number,
  mrWhiteCount: number,
  wordPair: WordPair
): Player[] {
  const roles: Role[] = []

  for (let i = 0; i < impostorCount; i++) {
    roles.push("impostor")
  }
  for (let i = 0; i < mrWhiteCount; i++) {
    roles.push("mr-white")
  }
  while (roles.length < playerNames.length) {
    roles.push("civilian")
  }

  const shuffledRoles = shuffle(roles)

  return playerNames.map((name, index) => {
    const role = shuffledRoles[index]
    return {
      id: `player-${index}`,
      name,
      role,
      word:
        role === "civilian"
          ? wordPair.civilian
          : role === "impostor"
            ? wordPair.impostor
            : null,
      isAlive: true,
    }
  })
}

export function checkWinCondition(
  players: Player[]
): "civilians" | "impostors" | null {
  const alive = players.filter((p) => p.isAlive)
  const aliveCivilians = alive.filter((p) => p.role === "civilian").length
  const aliveBadTeam = alive.filter(
    (p) => p.role === "impostor" || p.role === "mr-white"
  ).length

  if (aliveBadTeam === 0) return "civilians"
  if (aliveBadTeam >= aliveCivilians) return "impostors"
  return null
}

export function tallyVotes(
  votes: Record<string, string>,
  players: Player[]
): {
  eliminatedId: string | null
  isTie: boolean
  tallies: Record<string, number>
} {
  const tallies: Record<string, number> = {}
  const alivePlayers = players.filter((p) => p.isAlive)

  for (const player of alivePlayers) {
    tallies[player.id] = 0
  }

  for (const targetId of Object.values(votes)) {
    tallies[targetId] = (tallies[targetId] ?? 0) + 1
  }

  let maxVotes = 0
  let maxIds: string[] = []

  for (const [id, count] of Object.entries(tallies)) {
    if (count > maxVotes) {
      maxVotes = count
      maxIds = [id]
    } else if (count === maxVotes) {
      maxIds.push(id)
    }
  }

  if (maxIds.length !== 1) {
    return { eliminatedId: null, isTie: true, tallies }
  }

  return { eliminatedId: maxIds[0], isTie: false, tallies }
}

export function pickRandomWordPair(wordPairs: WordPair[]): WordPair {
  const randomValues = new Uint32Array(1)
  crypto.getRandomValues(randomValues)
  const index = randomValues[0] % wordPairs.length
  return wordPairs[index]
}
