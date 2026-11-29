"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { inputClass } from "@/components/ui/field";
import { loadOwnDecks, newId, saveOwnDeck, type OwnDeck } from "@/lib/flashcard-storage";
import { cn } from "@/lib/utils";

/**
 * Um trecho selecionado no resumo (ou no livro) vira cartão: o trecho no
 * verso, a pergunta na frente — que a pessoa escreve, porque é escrever a
 * pergunta que faz o trecho ser estudado. Vai para um baralho próprio,
 * um por fonte por padrão.
 */

export interface CardSource {
  /** Nome do resumo ou do livro. */
  readonly title: string;
  readonly disciplineId?: string;
}

const NEW = "__novo__";
const BACK_LIMIT = 2400;

export function CardFromText({
  open,
  text,
  source,
  onClose,
}: {
  open: boolean;
  text: string;
  source: CardSource;
  onClose: () => void;
}) {
  const [decks, setDecks] = useState<OwnDeck[]>([]);
  const [deckId, setDeckId] = useState(NEW);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [saved, setSaved] = useState<{ id: string; title: string } | null>(null);
  const newTitle = `Trechos · ${source.title}`.slice(0, 100);

  useEffect(() => {
    if (!open) return;
    const own = loadOwnDecks();
    setDecks(own);
    // O baralho desta fonte, se já existir, é o padrão.
    setDeckId(own.find((d) => d.title === newTitle)?.id ?? NEW);
    setFront("");
    setBack(text.replace(/\s+/g, " ").trim().slice(0, BACK_LIMIT));
    setSaved(null);
  }, [open, text, newTitle]);

  function save() {
    const card = { id: newId("c"), front: front.trim(), back: back.trim() };
    if (!card.front || !card.back) return;
    const now = new Date().toISOString();
    const existing = deckId === NEW ? undefined : decks.find((d) => d.id === deckId);
    const deck: OwnDeck = existing
      ? { ...existing, cards: [...existing.cards, card], updatedAt: now }
      : {
          id: newId("b"),
          title: newTitle,
          description: `Cartões escritos a partir de "${source.title}".`,
          disciplineId: source.disciplineId ?? "",
          cards: [card],
          createdAt: now,
          updatedAt: now,
        };
    saveOwnDeck(deck);
    setSaved({ id: deck.id, title: deck.title });
  }

  return (
    <Dialog
      aberto={open}
      onFechar={onClose}
      titulo={saved ? "Cartão salvo" : "Criar cartão com o trecho"}
      descricao={
        saved ? undefined : "Escreva a pergunta que o trecho responde. O trecho vai para o verso."
      }
      rodape={
        saved ? (
          <>
            <Link href={`/flashcards/meus/${saved.id}`} className="text-sm underline">
              Abrir “{saved.title}”
            </Link>
            <Button className="ml-auto" onClick={onClose}>
              Voltar à leitura
            </Button>
          </>
        ) : (
          <>
            <Button variant="fantasma" className="ml-auto" onClick={onClose}>
              Cancelar
            </Button>
            <Button onClick={save} disabled={!front.trim() || !back.trim()}>
              Salvar cartão
            </Button>
          </>
        )
      }
    >
      {saved ? (
        <p className="text-ink-muted text-sm leading-relaxed">
          O cartão entrou em “{saved.title}” e volta na revisão espaçada como os outros. Selecione
          outro trecho para criar mais.
        </p>
      ) : (
        <div className="grid gap-4">
          <label className="grid gap-1.5 text-sm">
            <span className="text-ink-muted">Frente — a pergunta</span>
            <textarea
              value={front}
              autoFocus
              maxLength={1200}
              rows={2}
              onChange={(e) => setFront(e.target.value)}
              placeholder="Ex.: Quais são as camadas do disco embrionário trilaminar?"
              className={cn(inputClass, "text-base")}
            />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="text-ink-muted">Verso — o trecho (dá para enxugar)</span>
            <textarea
              value={back}
              maxLength={BACK_LIMIT}
              rows={6}
              onChange={(e) => setBack(e.target.value)}
              className={cn(inputClass, "text-base")}
            />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="text-ink-muted">Baralho</span>
            <select
              value={deckId}
              onChange={(e) => setDeckId(e.target.value)}
              className={cn(inputClass, "text-base")}
            >
              {decks.some((d) => d.title === newTitle) ? null : (
                <option value={NEW}>Novo: {newTitle}</option>
              )}
              {decks.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title} ({d.cards.length})
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
    </Dialog>
  );
}
