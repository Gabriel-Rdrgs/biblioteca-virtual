import type { Metadata } from "next";
import { Breadcrumbs, PageHeader } from "@/components/ui/primitives";
import { MyErrorsDeck } from "@/components/flashcards/my-errors-deck";

export const metadata: Metadata = {
  title: "Meus erros · Flashcards",
  description: "Cada questão que você errou, em forma de cartão, com revisão espaçada.",
  robots: { index: false },
};

export default async function MyErrorsPage({
  searchParams,
}: {
  searchParams: Promise<{ pendentes?: string }>;
}) {
  const { pendentes } = await searchParams;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        trail={[
          { label: "Início", href: "/" },
          { label: "Flashcards", href: "/flashcards" },
          { label: "Meus erros" },
        ]}
      />
      <PageHeader title="Meus erros" description="Cada objetiva que você errou vira cartão: o caso na frente, o gabarito comentado no verso." />
      <MyErrorsDeck pendingOnly={pendentes === "1"} />
    </div>
  );
}
