import { studyModuleSchema } from "@/lib/domain/module-schema";
import type { StudyModule } from "@/lib/domain/module-types";
import { aes2Modules } from "./aes-2";
import { ic1Modules } from "./ic-1";
import { mac1Modules } from "./mac-1";

/**
 * Todos os módulos, validados ao carregar. Uma matéria nova entra com o seu
 * arquivo aqui; os testes (tests/modules.test.ts) cobram que cada tópico
 * esteja em exatamente um módulo.
 */
export const studyModules: readonly StudyModule[] = [
  ...mac1Modules,
  ...ic1Modules,
  ...aes2Modules,
].map((m) => {
  const parsed = studyModuleSchema.safeParse(m);
  if (!parsed.success) {
    throw new Error(
      `Módulo inválido (${m.id}): ${parsed.error.issues.map((i) => i.message).join("; ")}`,
    );
  }
  return m;
});

/** Como cada área aparece nos chips (o rótulo curto dos tópicos é "Parasito"). */
export const AREA_NAMES: Readonly<Record<string, string>> = {
  Anatomia: "Anatomia",
  Histologia: "Histologia",
  Embriologia: "Embriologia",
  Parasito: "Parasitologia",
  IC: "Iniciação científica",
  Celular: "Biologia celular",
};

/** A ordem das áreas dentro de uma matéria. */
export const AREA_ORDER: readonly string[] = [
  "Anatomia",
  "Histologia",
  "Embriologia",
  "Parasito",
  "IC",
  "Celular",
];
