import { redirect } from "next/navigation";

/** O baralho de erros mora agora em Meus erros, na aba dos cartões. */
export default async function MyErrorsDeckRedirect({
  searchParams,
}: {
  searchParams: Promise<{ pendentes?: string }>;
}) {
  const { pendentes } = await searchParams;
  redirect(`/estudar/erros?modo=cartoes${pendentes === "1" ? "&pendentes=1" : ""}`);
}
