"use client";

import Image from "next/image";
import { useState } from "react";
import { MotifArtwork, motifPalettes } from "@/components/book/cover-motifs";
import type { ModuleCover as Cover } from "@/lib/domain/module-types";
import type { CoverMotif } from "@/lib/domain/types";

/**
 * O fundo do card de um módulo: a arte gerada por código sempre por baixo e,
 * quando o módulo tem imagem, a imagem por cima. Se a imagem falhar (ainda
 * não subiu ao R2, por exemplo), fica a arte — o card nunca fica vazio.
 *
 * A imagem está atrás da senha, então o otimizador do Next não a alcança:
 * `unoptimized`, e o tamanho certo vem do script que gera a capa (≤ 80 KB).
 *
 * O véu (night/55 em tudo, mais escuro à esquerda, onde está o texto) é o que
 * garante o contraste do texto branco sobre qualquer imagem, nos dois temas.
 */
export function ModuleCover({ cover, motif }: { cover: Cover; motif: CoverMotif }) {
  const [failed, setFailed] = useState(false);
  const artMotif = cover.kind === "arte" ? cover.motif : motif;
  const seed = cover.kind === "arte" ? cover.seed : 7;
  return (
    <div className="absolute inset-0" aria-hidden={cover.kind === "arte" || failed}>
      <svg
        viewBox="0 0 300 450"
        className="absolute inset-y-0 right-0 h-full w-2/3 opacity-70"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g style={{ color: motifPalettes[artMotif].art }}>
          <MotifArtwork motif={artMotif} seed={seed} />
        </g>
      </svg>
      {cover.kind === "imagem" && !failed ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          unoptimized
          loading="lazy"
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 100vw"
          className="object-cover object-right"
          onError={() => setFailed(true)}
        />
      ) : null}
      <div className="bg-night/55 absolute inset-0" />
      <div className="from-night/90 absolute inset-0 bg-gradient-to-r to-transparent" />
    </div>
  );
}
