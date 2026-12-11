import { studyModuleSchema } from "@/lib/domain/module-schema";
import type { StudyModule } from "@/lib/domain/module-types";
import { aes1Modules } from "./aes-1";
import { aes2Modules } from "./aes-2";
import { aes3Modules } from "./aes-3";
import { ha1Modules } from "./ha-1";
import { hm1Modules } from "./hm-1";
import { ic1Modules } from "./ic-1";
import { iescg1Modules } from "./iescg-1";
import { mac1Modules } from "./mac-1";

/**
 * Todos os módulos, validados ao carregar — também os das matérias ainda sem
 * material, guiados pelo plano de ensino. Uma matéria nova entra com o seu
 * arquivo aqui; os testes (tests/modules.test.ts) cobram que cada tópico
 * esteja em exatamente um módulo.
 */
export const studyModules: readonly StudyModule[] = [
  ...mac1Modules,
  ...ha1Modules,
  ...iescg1Modules,
  ...hm1Modules,
  ...ic1Modules,
  ...aes1Modules,
  ...aes2Modules,
  ...aes3Modules,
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
  HA: "Habilidades e atitudes",
  IESCG: "Saúde coletiva",
  HM: "Humanidades médicas",
  AES: "AES",
};

/** A ordem das áreas dentro de uma matéria. */
export const AREA_ORDER: readonly string[] = [
  "Anatomia",
  "Histologia",
  "Embriologia",
  "Parasito",
  "IC",
  "Celular",
  "HA",
  "IESCG",
  "HM",
  "AES",
];
