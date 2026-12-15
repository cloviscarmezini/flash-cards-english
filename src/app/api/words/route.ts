import { Flashcard } from "@/types/flashcard";

const DEFAULT_BFF_URL = "https://one1aojr-bff.onrender.com/ask";

const MOCK_WORDS: Flashcard[] = [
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

export async function GET() {
  if (process.env.USE_MOCK_WORDS === "true") {
    return Response.json(MOCK_WORDS);
  }

  const bffUrl = process.env.BFF_API_URL || DEFAULT_BFF_URL;

  try {
    const response = await fetch(bffUrl, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      return Response.json(
        { error: `BFF retornou status ${response.status}` },
        { status: 502 }
      );
    }

    const data: unknown = await response.json();

    if (!Array.isArray(data)) {
      return Response.json(
        { error: "Formato inválido retornado pela API" },
        { status: 502 }
      );
    }

    return Response.json(data as Flashcard[]);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro ao consultar a API";
    return Response.json({ error: message }, { status: 502 });
  }
}
