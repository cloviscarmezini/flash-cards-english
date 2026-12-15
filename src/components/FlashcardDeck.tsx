"use client";

import { useCallback, useEffect, useState } from "react";
import { Flashcard } from "@/types/flashcard";
import { POST_IT_THEMES, shuffleThemeIndices } from "@/lib/postitThemes";
import { loadFlashcardCache, saveFlashcardCache } from "@/lib/cache";
import { FlashcardItem } from "./FlashcardItem";
import { FlashcardFocusModal } from "./FlashcardFocusModal";
import { NewWordsModal } from "./NewWordsModal";

const SPEECH_RATES = [
  { label: "0.25x", value: 0.25 },
  { label: "0.5x", value: 0.5 },
  { label: "0.75x", value: 0.75 },
  { label: "1x", value: 1 },
  { label: "1.25x", value: 1.25 },
  { label: "2x", value: 2 },
] as const;

async function fetchWords(): Promise<Flashcard[]> {
  const response = await fetch("/api/words", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Não foi possível carregar as palavras.");
  }
  return response.json();
}

export function FlashcardDeck() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [visitedIndices, setVisitedIndices] = useState<Set<number>>(new Set());
  const [wordPlayCounts, setWordPlayCounts] = useState<Record<number, number>>(
    {}
  );
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [showNewWordsModal, setShowNewWordsModal] = useState<boolean>(false);
  const [themeOrder, setThemeOrder] = useState<number[]>([0, 1, 2, 3, 4]);

  const loadWords = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setSelectedIndex(null);
    setShowNewWordsModal(false);

    try {
      const data = await fetchWords();
      const nextOrder = shuffleThemeIndices(themeOrder);
      setCards(data);
      setVisitedIndices(new Set());
      setWordPlayCounts({});
      setThemeOrder(nextOrder);
      saveFlashcardCache({
        cards: data,
        themeOrder: nextOrder,
        visitedIndices: [],
        wordPlayCounts: {},
        speechRate,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erro inesperado ao buscar palavras."
      );
    } finally {
      setIsLoading(false);
    }
  }, [speechRate, themeOrder]);

  useEffect(() => {
    const cached = loadFlashcardCache();
    if (cached) {
      queueMicrotask(() => {
        setCards(cached.cards);
        setThemeOrder(cached.themeOrder);
        setVisitedIndices(new Set(cached.visitedIndices));
        setWordPlayCounts(cached.wordPlayCounts);
        if (cached.speechRate) {
          setSpeechRate(cached.speechRate);
        }
        setIsLoading(false);
      });
      return;
    }

    let cancelled = false;

    fetchWords()
      .then((data) => {
        if (!cancelled) {
          const initialOrder = [0, 1, 2, 3, 4];
          setCards(data);
          setVisitedIndices(new Set());
          setWordPlayCounts({});
          setThemeOrder(initialOrder);
          saveFlashcardCache({
            cards: data,
            themeOrder: initialOrder,
            visitedIndices: [],
            wordPlayCounts: {},
            speechRate: 1,
          });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Erro inesperado ao buscar palavras."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (cards.length > 0 && !isLoading) {
      saveFlashcardCache({
        cards,
        themeOrder,
        visitedIndices: Array.from(visitedIndices),
        wordPlayCounts,
        speechRate,
      });
    }
  }, [cards, themeOrder, visitedIndices, wordPlayCounts, speechRate, isLoading]);

  const handleWordPlay = (index: number) => {
    setWordPlayCounts((prev) => ({
      ...prev,
      [index]: (prev[index] ?? 0) + 1,
    }));
  };

  const handleSelectCard = (index: number) => {
    if (isLoading) return;
    setSelectedIndex(index);
    setVisitedIndices((prev) => new Set(prev).add(index));
  };

  const handleUnvisitCard = (index: number) => {
    if (isLoading) return;
    setVisitedIndices((prev) => {
      const next = new Set(prev);
      next.delete(index);
      return next;
    });
  };

  const handleNextCard = () => {
    if (selectedIndex === null) return;
    const nextIndex = selectedIndex + 1;

    if (nextIndex < cards.length) {
      setSelectedIndex(nextIndex);
      setVisitedIndices((prev) => new Set(prev).add(nextIndex));
    } else {
      setSelectedIndex(null);
      setShowNewWordsModal(true);
    }
  };

  const getThemeForIndex = (index: number) => {
    const themeIdx = themeOrder[index % themeOrder.length];
    return POST_IT_THEMES[themeIdx];
  };

  const selectedCard =
    selectedIndex !== null ? cards[selectedIndex] ?? null : null;

  return (
    <div className="relative flex-1">
      {/* Loading overlay blocking user actions while fetching */}
      {isLoading && cards.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/50 backdrop-blur-sm"
          role="status"
          aria-live="polite"
        >
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-8 py-6 shadow-xl">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
            <p className="text-sm font-semibold text-slate-700">
              Buscando novas palavras...
            </p>
          </div>
        </div>
      )}

      {/* Top action bar */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-600">
            Clique em um card para focar ou use os ícones de áudio para ouvir em
            inglês.
          </p>
          {cards.length > 0 && (
            <p className="mt-1 text-xs font-medium text-indigo-600">
              Progresso da sessão: {visitedIndices.size} de {cards.length}{" "}
              palavras vistas
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
            role="group"
            aria-label="Velocidade da fala"
          >
            <span className="px-2 text-xs font-medium text-slate-500">
              Velocidade:
            </span>
            {SPEECH_RATES.map((option) => {
              const active = speechRate === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  disabled={isLoading}
                  onClick={() => setSpeechRate(option.value)}
                  aria-pressed={active}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    active
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={loadWords}
            disabled={isLoading}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
              aria-hidden="true"
            >
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            <span>{isLoading ? "Carregando..." : "Novas palavras"}</span>
          </button>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div
          className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 p-5 sm:flex-row sm:items-center"
          role="alert"
        >
          <div>
            <h2 className="text-sm font-semibold text-rose-900">
              Erro ao carregar flashcards
            </h2>
            <p className="text-sm text-rose-700">{error}</p>
          </div>
          <button
            type="button"
            onClick={loadWords}
            disabled={isLoading}
            className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-60"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Initial loading skeleton */}
      {isLoading && cards.length === 0 ? (
        <div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          aria-busy="true"
          aria-label="Carregando flashcards"
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="flex h-60 animate-pulse flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="mb-4 h-4 w-12 rounded-full bg-slate-200" />
                <div className="mb-3 h-7 w-2/3 rounded-lg bg-slate-200" />
                <div className="mb-2 h-4 w-full rounded bg-slate-100" />
                <div className="h-4 w-4/5 rounded bg-slate-100" />
              </div>
              <div className="h-16 rounded-xl bg-slate-100" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <FlashcardItem
              key={`${card.word}-${index}`}
              card={card}
              index={index}
              theme={getThemeForIndex(index)}
              isVisited={visitedIndices.has(index)}
              wordPlayCount={wordPlayCounts[index] ?? 0}
              speechRate={speechRate}
              disabled={isLoading}
              onSelect={() => handleSelectCard(index)}
              onUnvisit={() => handleUnvisitCard(index)}
              onWordPlay={() => handleWordPlay(index)}
            />
          ))}
        </div>
      )}

      {/* Focus modal */}
      {selectedCard && selectedIndex !== null && (
        <FlashcardFocusModal
          card={selectedCard}
          theme={getThemeForIndex(selectedIndex)}
          currentIndex={selectedIndex}
          totalCards={cards.length}
          wordPlayCount={wordPlayCounts[selectedIndex] ?? 0}
          speechRate={speechRate}
          onWordPlay={() => handleWordPlay(selectedIndex)}
          onClose={() => setSelectedIndex(null)}
          onNext={handleNextCard}
        />
      )}

      {/* Prompt for new words after finishing all cards */}
      {showNewWordsModal && (
        <NewWordsModal
          onConfirm={loadWords}
          onCancel={() => setShowNewWordsModal(false)}
        />
      )}
    </div>
  );
}
