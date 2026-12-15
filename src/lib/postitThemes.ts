export interface PostItTheme {
  id: string;
  cardBg: string;
  cardBorder: string;
  stripBg: string;
  cornerGradient: string;
  badgeBg: string;
  badgeText: string;
  exampleBg: string;
  exampleRing: string;
  labelText: string;
  focusRing: string;
  buttonBorder: string;
  buttonBg: string;
  buttonText: string;
  buttonHover: string;
  buttonActive: string;
}

export const POST_IT_THEMES: PostItTheme[] = [
  {
    id: "yellow",
    cardBg: "bg-amber-100",
    cardBorder: "border-amber-200/90",
    stripBg: "bg-amber-200/75",
    cornerGradient: "from-amber-300/80 via-amber-200/70 to-transparent",
    badgeBg: "bg-amber-200/70",
    badgeText: "text-amber-950",
    exampleBg: "bg-amber-50/85",
    exampleRing: "ring-amber-200/80",
    labelText: "text-amber-900/75",
    focusRing: "focus:ring-amber-600",
    buttonBorder: "border-amber-300/90",
    buttonBg: "bg-amber-50/90",
    buttonText: "text-amber-950",
    buttonHover: "hover:bg-amber-200/80",
    buttonActive: "border-amber-500 bg-amber-200",
  },
  {
    id: "pink",
    cardBg: "bg-rose-100",
    cardBorder: "border-rose-200/90",
    stripBg: "bg-rose-200/75",
    cornerGradient: "from-rose-300/80 via-rose-200/70 to-transparent",
    badgeBg: "bg-rose-200/70",
    badgeText: "text-rose-950",
    exampleBg: "bg-rose-50/85",
    exampleRing: "ring-rose-200/80",
    labelText: "text-rose-900/75",
    focusRing: "focus:ring-rose-600",
    buttonBorder: "border-rose-300/90",
    buttonBg: "bg-rose-50/90",
    buttonText: "text-rose-950",
    buttonHover: "hover:bg-rose-200/80",
    buttonActive: "border-rose-500 bg-rose-200",
  },
  {
    id: "blue",
    cardBg: "bg-sky-100",
    cardBorder: "border-sky-200/90",
    stripBg: "bg-sky-200/75",
    cornerGradient: "from-sky-300/80 via-sky-200/70 to-transparent",
    badgeBg: "bg-sky-200/70",
    badgeText: "text-sky-950",
    exampleBg: "bg-sky-50/85",
    exampleRing: "ring-sky-200/80",
    labelText: "text-sky-900/75",
    focusRing: "focus:ring-sky-600",
    buttonBorder: "border-sky-300/90",
    buttonBg: "bg-sky-50/90",
    buttonText: "text-sky-950",
    buttonHover: "hover:bg-sky-200/80",
    buttonActive: "border-sky-500 bg-sky-200",
  },
  {
    id: "green",
    cardBg: "bg-lime-100",
    cardBorder: "border-lime-200/90",
    stripBg: "bg-lime-200/75",
    cornerGradient: "from-lime-300/80 via-lime-200/70 to-transparent",
    badgeBg: "bg-lime-200/70",
    badgeText: "text-lime-950",
    exampleBg: "bg-lime-50/85",
    exampleRing: "ring-lime-200/80",
    labelText: "text-lime-900/75",
    focusRing: "focus:ring-lime-700",
    buttonBorder: "border-lime-300/90",
    buttonBg: "bg-lime-50/90",
    buttonText: "text-lime-950",
    buttonHover: "hover:bg-lime-200/80",
    buttonActive: "border-lime-600 bg-lime-200",
  },
  {
    id: "violet",
    cardBg: "bg-violet-100",
    cardBorder: "border-violet-200/90",
    stripBg: "bg-violet-200/75",
    cornerGradient: "from-violet-300/80 via-violet-200/70 to-transparent",
    badgeBg: "bg-violet-200/70",
    badgeText: "text-violet-950",
    exampleBg: "bg-violet-50/85",
    exampleRing: "ring-violet-200/80",
    labelText: "text-violet-900/75",
    focusRing: "focus:ring-violet-600",
    buttonBorder: "border-violet-300/90",
    buttonBg: "bg-violet-50/90",
    buttonText: "text-violet-950",
    buttonHover: "hover:bg-violet-200/80",
    buttonActive: "border-violet-500 bg-violet-200",
  },
];

export function shuffleThemeIndices(previousOrder?: number[]): number[] {
  const indices = [0, 1, 2, 3, 4];
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  if (
    previousOrder &&
    indices.every((value, idx) => value === previousOrder[idx])
  ) {
    [indices[0], indices[1]] = [indices[1], indices[0]];
  }
  return indices;
}
