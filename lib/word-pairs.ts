import type { WordPair } from "./game-types"

const encoded = process.env.NEXT_PUBLIC_WORD_PAIRS

if (!encoded) {
  throw new Error(
    "NEXT_PUBLIC_WORD_PAIRS is not set. See .env.example for the expected format."
  )
}

const wordPairs: WordPair[] = JSON.parse(decodeURIComponent(encoded))

export default wordPairs
