import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { PdfReader } from "@/components/book/pdf-reader";
import { SummaryView } from "@/components/topics/summary-view";
import { PrintButton } from "@/components/topics/topic-tools";
import { getNativeSummary } from "@/lib/data/resumos/nativos";
import { isLesson, lessonDayLabel, lessonLabel, summaryLabel } from "@/lib/domain/summary-types";
import { getDisciplines } from "@/lib/repository";
import { getSummaryBySlug } from "@/lib/repository/summaries";
import { signedFileUrl, storageMode } from "@/lib/storage";

// Com R2 a página carrega uma URL assinada que expira; renderiza por requisição.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const summary = await getSummaryBySlug(slug);
  if (!summary) notFound();
  return { title: `Resumo · ${summary.title}`, robots: { index: false } };
}

/**
 * O resumo aberto. Se ele já foi convertido para blocos nativos, abre como
 * página do Atlas (busca, modo escuro, links, figuras ampliáveis); o PDF
 * original continua a um clique (?pdf=1), no mesmo leitor dos livros.
 */
export default async function ResumoPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ pdf?: string }>;
}) {
  const [{ slug }, { pdf }] = await Promise.all([params, searchParams]);
  const summary = await getSummaryBySlug(slug);
  if (!summary) notFound();

  const route = `/api/resumos/${summary.pdfPath}`;
  const etiqueta = isLesson(summary)
    ? `${lessonLabel(summary)} · ${lessonDayLabel(summary.date)}`
    : summaryLabel(summary);
  const native = getNativeSummary(summary.pdfPath);

  if (native && pdf !== "1") {
    const discipline = (await getDisciplines()).find((d) => d.id === summary.disciplineId);
    const color = discipline?.color ?? "#0d795e";
    return (
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <Link
          href="/resumos"
          className="text-ink-muted hover:text-ink inline-flex items-center gap-1.5 text-sm print:hidden"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Resumos
        </Link>
        <header
          className="print-editorial-header rounded-hero mt-3 p-6 text-white sm:p-7"
          style={{
            background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 62%, #0b1020))`,
          }}
        >
          <p className="print-eyebrow text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
            {discipline?.name ?? summary.disciplineId} · {summaryLabel(summary)}
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold text-white sm:text-3xl">{summary.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            {isLesson(summary) ? (
              <span className="print-meta-pill rounded-full bg-white/15 px-2.5 py-1">
                {lessonDayLabel(summary.date)}
              </span>
            ) : null}
            {isLesson(summary) && summary.meeting ? (
              <span className="print-meta-pill rounded-full bg-white/15 px-2.5 py-1">
                Encontro {summary.meeting}
              </span>
            ) : null}
            <span className="flex-1 print:hidden" />
            <PrintButton mode="direct" variant="hero" />
            <Link
              href={`/resumos/${summary.slug}?pdf=1`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-medium hover:bg-white/25 print:hidden"
            >
              <FileText className="size-3.5" aria-hidden="true" />
              PDF original
            </Link>
            <a
              href={`${route}?baixar=1`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-medium hover:bg-white/25 print:hidden"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Baixar
            </a>
          </div>
        </header>
        <div className="mt-6">
          <SummaryView blocks={native.blocks} />
        </div>
      </div>
    );
  }

  const src =
    storageMode() === "r2"
      ? await signedFileUrl(summary.pdfPath, {
          download: false,
          downloadName: `${summary.slug}.pdf`,
          expiresIn: 3600,
          folder: "resumos",
        })
      : route;

  return (
    <div className="flex h-[calc(100dvh-4rem-3.5rem)] flex-col md:h-[calc(100dvh-4rem)]">
      <div className="border-line flex items-center gap-3 border-b px-4 py-2 sm:px-6">
        <Link
          href={native ? `/resumos/${summary.slug}` : "/resumos"}
          className="text-ink-muted hover:text-ink inline-flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {native ? "Versão do Atlas" : "Resumos"}
        </Link>
        <h1 className="min-w-0 flex-1 truncate text-sm font-semibold">
          <span className="text-ink-faint font-normal">{etiqueta} · </span>
          {summary.title}
        </h1>
      </div>
      <PdfReader
        src={src}
        title={summary.title}
        downloadHref={`${route}?baixar=1`}
        cardSource={{ title: summary.title, disciplineId: summary.disciplineId }}
      />
    </div>
  );
}
