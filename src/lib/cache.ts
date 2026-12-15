import { Flashcard } from "@/types/flashcard";

const CACHE_KEY = "flashcards-english:session-v1";

export interface FlashcardSessionCache {
  cards: Flashcard[];
  themeOrder: number[];
  visitedIndices: number[];
  wordPlayCounts: Record<number, number>;
  speechRate?: number;
}

export function loadFlashcardCache(): FlashcardSessionCache | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<FlashcardSessionCache>;
    if (!Array.isArray(parsed.cards) || parsed.cards.length === 0) {
      return null;
    }

    return {
      cards: parsed.cards,
      themeOrder: Array.isArray(parsed.themeOrder)
        ? parsed.themeOrder
        : [0, 1, 2, 3, 4],
      visitedIndices: Array.isArray(parsed.visitedIndices)
        ? parsed.visitedIndices
        : [],
      wordPlayCounts:
        parsed.wordPlayCounts && typeof parsed.wordPlayCounts === "object"
          ? parsed.wordPlayCounts
          : {},
      speechRate:
        typeof parsed.speechRate === "number" &&
        [0.25, 1, 2].includes(parsed.speechRate)
          ? parsed.speechRate
          : 1,
    };
  } catch {
    return null;
  }
}

export function saveFlashcardCache(data: FlashcardSessionCache): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}
