"use client";

import { Flashcard } from "@/types/flashcard";
import { PostItTheme } from "@/lib/postitThemes";
import { SpeakButton } from "./SpeakButton";

interface FlashcardItemProps {
  card: Flashcard;
  index: number;
  theme: PostItTheme;
  isVisited: boolean;
  wordPlayCount: number;
  speechRate: number;
  disabled: boolean;
  onSelect: () => void;
  onUnvisit: () => void;
  onWordPlay: () => void;
}

export function FlashcardItem({
  card,
  index,
  theme,
  isVisited,
  wordPlayCount,
  speechRate,
  disabled,
  onSelect,
  onUnvisit,
  onWordPlay,
}: FlashcardItemProps) {
  const tiltClass = isVisited
    ? "rotate-0 scale-[0.96] opacity-90"
    : index % 2 === 0
      ? "-rotate-1"
      : "rotate-1";

  return (
    <article
      onClick={() => {
        if (!disabled) onSelect();
      }}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect();
        }
      }}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      aria-label={`Selecionar flashcard ${card.word}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-sm border p-5 pt-7 shadow-[0_6px_14px_rgba(15,23,42,0.10)] transition-all duration-300 focus:outline-none focus:ring-2 ${
        isVisited ? "rounded-br-[2.5rem]" : "rounded-br-2xl"
      } ${theme.cardBorder} ${theme.cardBg} ${theme.focusRing} ${tiltClass} ${
        disabled
          ? "cursor-not-allowed opacity-60"
          : "cursor-pointer hover:rotate-0 hover:scale-100 hover:-translate-y-1.5 hover:opacity-100 hover:shadow-[0_14px_24px_rgba(15,23,42,0.16)]"
      }`}
    >
      {/* Faixa adesiva superior do Post-it */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-3 ${theme.stripBg}`}
      />
      {/* Dobrinha no canto inferior direito (maior quando visto/dobrado) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 bg-gradient-to-tl transition-all duration-300 ${theme.cornerGradient} ${
          isVisited
            ? "h-10 w-10 shadow-[-3px_-3px_8px_rgba(15,23,42,0.16)]"
            : "h-5 w-5"
        }`}
      />

      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}
          >
            #{index + 1}
          </span>
          {isVisited && (
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-400/60">
                Visto
              </span>
              <button
                type="button"
                disabled={disabled}
                onClick={(e) => {
                  e.stopPropagation();
                  onUnvisit();
                }}
                aria-label={`Desver card ${card.word}`}
                className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-300 transition hover:bg-white hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                Desver
              </button>
            </div>
          )}
        </div>

        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 capitalize">
            {card.word}
          </h2>
          <div className="flex items-center gap-1.5">
            <span
              title="Repetições da palavra"
              aria-label={`Repetições da palavra ${card.word}: ${wordPlayCount}`}
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}
            >
              {wordPlayCount}x
            </span>
            <SpeakButton
              text={card.word}
              label={`Ouvir pronúncia de ${card.word}`}
              theme={theme}
              rate={speechRate}
              onPlay={onWordPlay}
            />
          </div>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-slate-800">
          {card.description}
        </p>
      </div>

      <div className={`rounded-lg p-3.5 ring-1 ${theme.exampleBg} ${theme.exampleRing}`}>
        <div className="mb-1 flex items-center justify-between gap-2">
          <span
            className={`text-xs font-semibold uppercase tracking-wider ${theme.labelText}`}
          >
            Exemplo
          </span>
          <SpeakButton
            text={card.useCase}
            label={`Ouvir exemplo de ${card.word}`}
            theme={theme}
            rate={speechRate}
          />
        </div>
        <p className="text-sm italic text-slate-800">
          &ldquo;{card.useCase}&rdquo;
        </p>
      </div>
    </article>
  );
}
