import type { Metadata } from "next";
import { TissueQuiz } from "@/components/histologia/tissue-quiz";
import { Breadcrumbs } from "@/components/ui/primitives";
import {
  SLIDES_CREDIT,
  histologyCatalog as histologySlides,
} from "@/lib/data/histologia/catalog";

export const metadata: Metadata = {
  title: "Que tecido é esse? · Histologia",
  description: "Um campo sorteado de uma lâmina, sem nome: reconheça o tecido.",
};

export default function TissueQuizPage() {
  const slides = histologySlides.map((s) => ({
    slug: s.slug,
    title: s.title,
    organ: s.organ,
    category: s.category,
    width: s.width,
    height: s.height,
    mpp: s.mpp,
    tissuePoints: s.tissuePoints,
    recognize: s.recognize,
  }));
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs trail={[{ label: "Histologia", href: "/histologia" }, { label: "Que tecido é esse?" }]} />
      <TissueQuiz slides={slides} />
      <p className="text-ink-faint mt-6 text-xs">Lâminas: {SLIDES_CREDIT}.</p>
    </div>
  );
}
