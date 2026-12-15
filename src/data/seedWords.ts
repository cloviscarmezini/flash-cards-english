import { Flashcard } from "@/types/flashcard";

/**
 * Pequena amostra local dedicada ao pré-carregamento instantâneo
 * do primeiro acesso, evitando espera pelo cold start do BFF.
 */
export const SEED_WORDS: Flashcard[] = [
  {
    word: "curious",
    description: "curioso; com vontade de saber ou aprender algo",
    useCase: "She is curious about how languages work.",
  },
  {
    word: "improve",
    description: "melhorar ou tornar algo melhor",
    useCase: "I practice every day to improve my English.",
  },
  {
    word: "borrow",
    description: "pegar algo emprestado de alguém, com a intenção de devolver",
    useCase: "Can I borrow your dictionary?",
  },
  {
    word: "although",
    description: "embora; usado para introduzir uma ideia contrastante",
    useCase: "Although it was raining, we went for a walk.",
  },
  {
    word: "reliable",
    description: "confiável; em que se pode confiar",
    useCase: "He is a reliable friend.",
  },
];
