import { Flashcard } from "@/types/flashcard";
import { SEED_WORDS } from "@/data/seedWords";

export async function GET() {
  if (process.env.USE_MOCK_WORDS === "true") {
    return Response.json(SEED_WORDS);
  }

  const bffUrl = process.env.BFF_API_URL;
  if (!bffUrl) {
    return Response.json(
      { error: "Variável de ambiente BFF_API_URL não configurada" },
      { status: 500 }
    );
  }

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
