"use client";

import { MapPin } from "lucide-react";
import {
  ANATOMICAL_ZONES,
  type AnatomicalJourneyState,
} from "@/lib/data/embriologia/anatomical-journey";
import { cn } from "@/lib/utils";

interface AnatomicalLocationMapProps {
  readonly state: AnatomicalJourneyState;
  readonly onJumpDay?: (day: number) => void;
  readonly compact?: boolean;
}

/**
 * Mini-mapa anatômico fixo do sistema genital feminino (ovário, fímbrias,
 * tuba uterina com infundíbulo, ampola e istmo, cavidade uterina e endométrio)
 * com marcador pulsante sincronizado ao evento embrionário atual e legenda
 * contextual "Onde | Quando | O que acontece".
 *
 * Referência: Moore (Embriologia Clínica, cap. 2–3) e Langman (cap. 3).
 */
export function AnatomicalLocationMap({
  state,
  onJumpDay,
  compact = false,
}: AnatomicalLocationMapProps) {
  const accent = state.isEctopicAlert ? "#ef4444" : "#facc15";

  return (
    <div
      className={cn(
        "border-t border-white/10 bg-[#0d1424] px-4 py-3 text-white",
        compact && "py-2.5",
      )}
      aria-label="Mapa anatômico de localização no sistema genital feminino"
    >
      <div className="grid items-center gap-3 md:grid-cols-[260px_1fr]">
        {/* Mini-mapa SVG do sistema genital feminino */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#080d18] p-2">
          <svg
            viewBox="0 0 340 165"
            className="block h-auto w-full"
            role="img"
            aria-label={`Localização anatômica atual: ${state.where}`}
          >
            <defs>
              <radialGradient id="ovaryGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#f9a8d4" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#be185d" stopOpacity="0.35" />
              </radialGradient>
              <linearGradient id="uterusWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e11d48" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#9f1239" stopOpacity="0.22" />
              </linearGradient>
            </defs>

            {/* Corpo do útero (miométrio + fundo uterino à direita) */}
            <path
              d="M 206 54 C 216 28, 286 24, 304 52 C 316 74, 302 114, 276 132 L 266 154 L 238 154 L 230 132 C 210 116, 200 84, 206 54 Z"
              fill="url(#uterusWall)"
              stroke="#fb7185"
              strokeWidth="1.6"
              strokeOpacity="0.7"
            />

            {/* Endométrio (camada interna onde ocorre a implantação) */}
            <path
              d="M 218 58 C 228 39, 276 37, 290 56 C 299 74, 288 106, 266 122 L 258 144 L 246 144 L 240 122 C 222 108, 214 82, 218 58 Z"
              fill="#f43f5e"
              fillOpacity="0.22"
              stroke="#fda4af"
              strokeWidth="1.4"
              strokeDasharray="3 2"
            />

            {/* Cavidade uterina interna */}
            <path
              d="M 226 64 C 236 48, 268 48, 278 64 C 284 78, 274 102, 256 116 L 252 132 L 248 132 L 244 116 C 230 102, 222 80, 226 64 Z"
              fill="#0b101b"
              fillOpacity="0.88"
            />

            {/* Tuba uterina esquerda (fímbrias -> infundíbulo -> ampola -> istmo -> útero) */}
            <path
              d="M 46 82 C 42 58, 62 38, 86 32 C 118 24, 152 30, 182 46 L 210 54 L 208 68 L 176 62 C 148 48, 118 44, 92 50 C 74 54, 64 68, 62 84 Z"
              fill="#f472b6"
              fillOpacity="0.22"
              stroke="#f9a8d4"
              strokeWidth="1.5"
              strokeOpacity="0.8"
            />

            {/* Fímbrias (projeções digitiformes abraçando o ovário) */}
            <path
              d="M 46 82 C 36 86, 32 94, 38 98 M 50 84 C 42 94, 44 102, 50 102 M 56 84 C 54 94, 58 100, 64 98 M 62 84 C 66 90, 70 94, 74 90"
              fill="none"
              stroke="#f9a8d4"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Ovário esquerdo + folículo de Graaf */}
            <ellipse
              cx="50"
              cy="120"
              rx="24"
              ry="16"
              fill="url(#ovaryGrad)"
              stroke="#f472b6"
              strokeWidth="1.5"
            />
            <circle cx="52" cy="112" r="5" fill="#fde68a" fillOpacity="0.7" stroke="#f59e0b" strokeWidth="1" />

            {/* Trajetória fisiológica da jornada embrionária */}
            <path
              d="M 48 114 C 48 86, 58 60, 74 52 C 92 42, 108 38, 120 38 C 146 38, 166 50, 192 62 C 212 70, 224 74, 234 74 C 246 74, 254 62, 256 48"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            {/* Pontos clicáveis de cada região anatômica */}
            {ANATOMICAL_ZONES.map((z) => {
              const isActive = state.zoneId === z.id;
              return (
                <g
                  key={z.id}
                  onClick={() => onJumpDay?.(z.jumpDay)}
                  className={onJumpDay ? "cursor-pointer" : undefined}
                >
                  <circle
                    cx={z.x}
                    cy={z.y}
                    r={isActive ? 4.2 : 2.6}
                    fill={isActive ? accent : "rgba(255,255,255,0.45)"}
                  />
                </g>
              );
            })}

            {/* Rótulos anatômicos legíveis */}
            <text x="50" y="150" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="600">
              Ovário
            </text>
            <text x="24" y="72" textAnchor="middle" fill="#f9a8d4" fontSize="8.5">
              Fímbrias
            </text>
            <text x="72" y="24" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">
              Infundíbulo
            </text>
            <text x="122" y="20" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">
              Ampola
            </text>
            <text x="176" y="34" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">
              Istmo
            </text>
            <text x="252" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="9">
              Útero
            </text>
            <text x="294" y="32" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="600">
              Endométrio
            </text>

            {/* Marcador pulsante no local exato do evento atual */}
            <g>
              <circle cx={state.x} cy={state.y} r="10" fill={accent} fillOpacity="0.22">
                <animate attributeName="r" values="6;13;6" dur="1.8s" repeatCount="indefinite" />
                <animate attributeName="fill-opacity" values="0.35;0.05;0.35" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <circle
                cx={state.x}
                cy={state.y}
                r="4.8"
                fill={accent}
                stroke="#0b101b"
                strokeWidth="1.6"
              />
            </g>
          </svg>
        </div>

        {/* Legenda contextual padronizada: Onde | Quando | O que acontece */}
        <div className="space-y-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                state.isEctopicAlert
                  ? "bg-red-500/20 text-red-300 ring-1 ring-red-400/50"
                  : "bg-gold/15 text-gold ring-1 ring-gold/40",
              )}
            >
              <MapPin className="size-3" aria-hidden="true" />
              Localização anatômica
            </span>
            {onJumpDay ? (
              <span className="text-[11px] text-white/50">
                Toque em qualquer ponto do mapa para ir ao estágio
              </span>
            ) : null}
          </div>

          <p className="leading-relaxed text-white/90">
            <strong className="text-gold">Onde:</strong> {state.where}{" "}
            <span className="text-white/40">|</span>{" "}
            <strong className="text-gold">Quando:</strong> {state.when}{" "}
            <span className="text-white/40">|</span>{" "}
            <strong className="text-gold">O que acontece:</strong> {state.what}
          </p>

          {state.clinical ? (
            <p
              className={cn(
                "text-[11px] leading-relaxed",
                state.isEctopicAlert ? "text-red-300" : "text-white/65",
              )}
            >
              <strong className="text-white/90">Nota clínica:</strong> {state.clinical}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
