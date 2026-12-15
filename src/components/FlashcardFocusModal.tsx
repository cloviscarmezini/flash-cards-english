"use client";

import { useEffect } from "react";
import { Flashcard } from "@/types/flashcard";
import { PostItTheme } from "@/lib/postitThemes";
import { stopSpeaking } from "@/lib/speech";
import { SpeakButton } from "./SpeakButton";

interface FlashcardFocusModalProps {
  card: Flashcard;
  theme: PostItTheme;
  currentIndex: number;
  totalCards: number;
  wordPlayCount: number;
  speechRate: number;
  onWordPlay: () => void;
  onClose: () => void;
  onNext: () => void;
}

export function FlashcardFocusModal({
  card,
  theme,
  currentIndex,
  totalCards,
  wordPlayCount,
  speechRate,
  onWordPlay,
  onClose,
  onNext,
}: FlashcardFocusModalProps) {
  const isLast = currentIndex === totalCards - 1;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopSpeaking();
        onClose();
      } else if (e.key === "ArrowRight") {
        stopSpeaking();
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="focus-card-word"
      onClick={() => {
        stopSpeaking();
        onClose();
      }}
    >
      <div
        className={`relative w-full max-w-xl scale-100 overflow-hidden rounded-sm rounded-br-3xl border p-6 pt-9 shadow-[0_20px_40px_rgba(0,0,0,0.28)] transition-all sm:p-8 sm:pt-10 ${theme.cardBorder} ${theme.cardBg}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-4 ${theme.stripBg}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 bottom-0 h-7 w-7 bg-gradient-to-tl ${theme.cornerGradient}`}
        />

        <div className="mb-6 flex items-center justify-between">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}
          >
            Card {currentIndex + 1} de {totalCards}
          </span>

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            aria-label="Fechar card em destaque"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition focus:outline-none focus:ring-2 ${theme.buttonText} ${theme.buttonHover} ${theme.focusRing}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="mb-6 flex items-center justify-between gap-4">
          <h2
            id="focus-card-word"
            className="text-3xl font-extrabold tracking-tight text-slate-900 capitalize sm:text-4xl"
          >
            {card.word}
          </h2>
          <div className="flex items-center gap-2">
            <span
              title="Repetições da palavra"
              aria-label={`Repetições da palavra ${card.word}: ${wordPlayCount}`}
              className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}
            >
              {wordPlayCount}x
            </span>
            <SpeakButton
              text={card.word}
              label={`Ouvir pronúncia de ${card.word}`}
              theme={theme}
              rate={speechRate}
              size="md"
              onPlay={onWordPlay}
            />
          </div>
        </div>

        <div className="mb-6">
          <span
            className={`mb-1 block text-xs font-semibold uppercase tracking-wider ${theme.labelText}`}
          >
            Significado
          </span>
          <p className="text-base leading-relaxed text-slate-800 sm:text-lg">
            {card.description}
          </p>
        </div>

        <div
          className={`mb-8 rounded-xl p-4 ring-1 sm:p-5 ${theme.exampleBg} ${theme.exampleRing}`}
        >
          <div className="mb-2 flex items-center justify-between gap-3">
            <span
              className={`text-xs font-semibold uppercase tracking-wider ${theme.labelText}`}
            >
              Caso de uso
            </span>
            <SpeakButton
              text={card.useCase}
              label={`Ouvir exemplo de ${card.word}`}
              theme={theme}
              rate={speechRate}
              size="md"
            />
          </div>
          <p className="text-base italic leading-relaxed text-slate-800 sm:text-lg">
            &ldquo;{card.useCase}&rdquo;
          </p>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className={`inline-flex items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 ${theme.buttonBorder} ${theme.buttonBg} ${theme.buttonText} ${theme.buttonHover} ${theme.focusRing}`}
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onNext();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <span>{isLast ? "Finalizar sessão" : "Próximo card"}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
