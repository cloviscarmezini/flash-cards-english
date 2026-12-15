"use client";

import { useState } from "react";
import { speakEnglish } from "@/lib/speech";
import { PostItTheme } from "@/lib/postitThemes";

interface SpeakButtonProps {
  text: string;
  label: string;
  theme: PostItTheme;
  rate?: number;
  size?: "sm" | "md";
  onPlay?: () => void;
}

export function SpeakButton({
  text,
  label,
  theme,
  rate = 1,
  size = "sm",
  onPlay,
}: SpeakButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onPlay?.();
    speakEnglish(text, {
      rate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const sizeClasses = size === "md" ? "h-10 w-10" : "h-8 w-8";
  const iconClasses = size === "md" ? "h-5 w-5" : "h-4 w-4";

  return (
    <button
      type="button"
      onClick={handleSpeak}
      aria-label={label}
      title={label}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border transition focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95 ${sizeClasses} ${theme.buttonBorder} ${theme.buttonBg} ${theme.buttonText} ${theme.buttonHover} ${theme.focusRing} ${
        isSpeaking ? `animate-pulse ${theme.buttonActive}` : ""
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={iconClasses}
        aria-hidden="true"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    </button>
  );
}
