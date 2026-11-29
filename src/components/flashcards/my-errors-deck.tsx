"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FlashcardSession } from "@/components/flashcards/flashcard-session";
import type { FlashDeck } from "@/lib/domain/flashcard-types";
import { missedQuestionIds } from "@/lib/my-errors";
import { loadStudyLog } from "@/lib/study-log";

/**
 * O baralho "Meus erros": lê no diário as questões erradas e pede ao
 * servidor os cartões delas. Cresce sozinho a cada erro novo; o progresso
 * de cada cartão fica, porque o id do baralho é sempre o mesmo.
 */
export function MyErrorsDeck({ pendingOnly }: { pendingOnly: boolean }) {
  const [deck, setDeck] = useState<FlashDeck | null>(null);
  const [state, setState] = useState<"carregando" | "vazio" | "erro" | "pronto">("carregando");

  useEffect(() => {
    const ids = missedQuestionIds(loadStudyLog().events);
    if (ids.length === 0) {
      setState("vazio");
      return;
    }
    const controller = new AbortController();
    fetch("/api/flashcards/erros", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids }),
      signal: controller.signal,
    })
      .then((res) => (res.ok ? (res.json() as Promise<FlashDeck>) : Promise.reject(res.status)))
      .then((data) => {
        setDeck(data);
        setState(data.cards.length ? "pronto" : "vazio");
      })
      .catch(() => {
        if (!controller.signal.aborted) setState("erro");
      });
    return () => controller.abort();
  }, []);

  if (state === "carregando") {
    return <p className="text-ink-muted py-16 text-center text-sm">Juntando os seus erros…</p>;
  }
  if (state === "erro") {
    return (
      <p className="text-ink-muted py-16 text-center text-sm">
        Não deu para montar o baralho agora. Verifique a conexão e recarregue a página.
      </p>
    );
  }
  if (state === "vazio" || !deck) {
    return (
      <div className="glass rounded-hero p-8 text-center">
        <p className="text-xl font-medium">Nenhum erro ainda.</p>
        <p className="text-ink-muted mx-auto mt-2 max-w-md text-sm leading-relaxed">
          Cada objetiva que você errar no{" "}
          <Link href="/estudar/rapido" className="underline">
            modo rápido
          </Link>{" "}
          ou num simulado vira um cartão aqui, com o caso na frente e o gabarito comentado no verso.
        </p>
      </div>
    );
  }
  return <FlashcardSession deck={deck} groupLabel="Meus erros" pendingOnly={pendingOnly} />;
}
