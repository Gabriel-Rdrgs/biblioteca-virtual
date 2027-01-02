"use client";

import type { ReactNode } from "react";
import type { EmbryoStageId } from "@/lib/domain/embryology";

/**
 * Esquemas vetoriais interativos das 5 etapas da embriologia de MAC I.
 *
 * Cada estrutura é clicável e focável pelo teclado: ao escolher ou passar o
 * mouse, ela acende em dourado (como no microscópio de histologia) e o
 * restante recua suavemente.
 */

interface DiagramProps {
  readonly stageId: EmbryoStageId;
  readonly activeId: string | null;
  readonly hoveredId: string | null;
  readonly hideLabels?: boolean;
  readonly onSelect: (id: string) => void;
  readonly onHover: (id: string | null) => void;
}

interface PartProps {
  readonly id: string;
  readonly label: string;
  readonly activeId: string | null;
  readonly hoveredId: string | null;
  readonly onSelect: (id: string) => void;
  readonly onHover: (id: string | null) => void;
  readonly children: ReactNode;
}

function InteractivePart({
  id,
  label,
  activeId,
  hoveredId,
  onSelect,
  onHover,
  children,
}: PartProps) {
  const isLit = hoveredId === id || activeId === id;
  const isDim = Boolean((hoveredId || activeId) && !isLit);

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={activeId === id}
      onClick={() => onSelect(id)}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(id)}
      onBlur={() => onHover(null)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(id);
        }
      }}
      className="cursor-pointer transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
      style={{
        opacity: isDim ? 0.34 : 1,
        filter: isLit ? "drop-shadow(0 0 8px rgb(226 181 82 / 0.75))" : undefined,
      }}
    >
      {children}
    </g>
  );
}

export function StageDiagram({
  stageId,
  activeId,
  hoveredId,
  hideLabels = false,
  onSelect,
  onHover,
}: DiagramProps) {
  const common = { activeId, hoveredId, onSelect, onHover };

  return (
    <div className="bg-night rounded-panel relative overflow-hidden p-4 text-white sm:p-6">
      <svg
        viewBox="0 0 640 340"
        className={`mx-auto block h-auto w-full max-w-[640px]${hideLabels ? " [&_text]:opacity-0" : ""}`}
        role="img"
        aria-label={`Esquema interativo: ${stageId}`}
      >
        {stageId === "ovario" ? (
          <>
            <text x="320" y="26" textAnchor="middle" fill="rgb(255 255 255 / 0.55)" fontSize="12">
              Evolução folicular no córtex ovariano — toque em cada estágio
            </text>
            {/* Setas de progressão */}
            {[118, 224, 342, 472].map((x) => (
              <path
                key={x}
                d={`M${x} 175 L${x + 18} 175 M${x + 13} 170 L${x + 18} 175 L${x + 13} 180`}
                stroke="rgb(255 255 255 / 0.3)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            ))}

            <InteractivePart id="primordial" label="Folículo primordial" {...common}>
              <circle cx="78" cy="175" r="24" fill="rgb(226 181 82 / 0.16)" stroke="var(--gold)" strokeWidth="2" strokeDasharray="5 3" />
              <circle cx="78" cy="175" r="14" fill="rgb(245 208 130 / 0.7)" />
              <circle cx="78" cy="175" r="5" fill="#241703" />
              <text x="78" y="226" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                Primordial
              </text>
              <text x="78" y="242" textAnchor="middle" fill="rgb(255 255 255 / 0.65)" fontSize="10">
                1 camada achatada
              </text>
            </InteractivePart>

            <InteractivePart id="primario" label="Folículo primário" {...common}>
              <circle cx="176" cy="175" r="32" fill="rgb(96 165 250 / 0.2)" stroke="#60a5fa" strokeWidth="4" />
              <circle cx="176" cy="175" r="17" fill="rgb(245 208 130 / 0.8)" stroke="white" strokeWidth="2" />
              <circle cx="176" cy="175" r="5" fill="#241703" />
              <text x="176" y="232" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                Primário
              </text>
              <text x="176" y="248" textAnchor="middle" fill="rgb(255 255 255 / 0.65)" fontSize="10">
                cúbicas + zona pelúcida
              </text>
            </InteractivePart>

            <InteractivePart id="secundario" label="Folículo secundário" {...common}>
              <circle cx="290" cy="175" r="42" fill="rgb(244 114 182 / 0.22)" stroke="#f472b6" strokeWidth="3" />
              <circle cx="290" cy="175" r="32" fill="rgb(244 114 182 / 0.35)" />
              <circle cx="290" cy="175" r="16" fill="rgb(245 208 130 / 0.85)" stroke="white" strokeWidth="2" />
              <text x="290" y="240" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                Secundário
              </text>
              <text x="290" y="256" textAnchor="middle" fill="rgb(255 255 255 / 0.65)" fontSize="10">
                granulosa + tecas
              </text>
            </InteractivePart>

            <InteractivePart id="antral" label="Folículo terciário (antral)" {...common}>
              <circle cx="412" cy="175" r="48" fill="rgb(167 139 250 / 0.25)" stroke="#a78bfa" strokeWidth="3" />
              <path d="M384 152 Q415 128 446 156 Q436 186 392 184 Z" fill="rgb(56 189 248 / 0.55)" />
              <circle cx="408" cy="196" r="15" fill="rgb(245 208 130 / 0.9)" stroke="white" strokeWidth="2" />
              <text x="412" y="246" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                Antral
              </text>
              <text x="412" y="262" textAnchor="middle" fill="rgb(255 255 255 / 0.65)" fontSize="10">
                surge o antro
              </text>
            </InteractivePart>

            <InteractivePart id="graaf" label="Folículo maduro (de Graaf)" {...common}>
              <circle cx="554" cy="175" r="60" fill="rgb(226 181 82 / 0.22)" stroke="var(--gold)" strokeWidth="3" />
              <circle cx="558" cy="166" r="42" fill="rgb(56 189 248 / 0.45)" />
              <circle cx="536" cy="202" r="18" fill="rgb(245 208 130 / 0.95)" stroke="white" strokeWidth="2" />
              <circle cx="536" cy="202" r="5" fill="#241703" />
              <text x="554" y="258" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">
                Maduro (Graaf)
              </text>
              <text x="554" y="274" textAnchor="middle" fill="rgb(255 255 255 / 0.65)" fontSize="10">
                antro amplo + cúmulo
              </text>
            </InteractivePart>
          </>
        ) : null}

        {stageId === "luteo" ? (
          <>
            <text x="320" y="26" textAnchor="middle" fill="rgb(255 255 255 / 0.55)" fontSize="12">
              1ª semana: blastocisto e eixo endócrino do β-hCG — toque em cada elemento
            </text>
            {/* Blastocisto à esquerda */}
            <InteractivePart id="trofoblasto" label="Trofoblasto (sinciciotrofoblasto)" {...common}>
              <circle cx="170" cy="165" r="88" fill="rgb(244 114 182 / 0.16)" stroke="#f472b6" strokeWidth="10" />
              <text x="170" y="64" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="600">
                Trofoblasto (secreta β-hCG)
              </text>
            </InteractivePart>

            <InteractivePart id="embrioblasto" label="Embrioblasto (massa celular interna)" {...common}>
              <ellipse cx="170" cy="126" rx="46" ry="30" fill="rgb(96 165 250 / 0.85)" stroke="white" strokeWidth="2" />
              <text x="170" y="130" textAnchor="middle" fill="#0b172a" fontSize="12" fontWeight="700">
                Embrioblasto
              </text>
            </InteractivePart>
            <text x="170" y="206" textAnchor="middle" fill="rgb(255 255 255 / 0.5)" fontSize="11">
              Blastocele
            </text>

            {/* Seta hCG */}
            <path d="M270 140 L356 140" stroke="var(--gold)" strokeWidth="3" strokeDasharray="6 4" />
            <polygon points="362,140 350,133 350,147" fill="var(--gold)" />
            <text x="315" y="128" textAnchor="middle" fill="var(--gold)" fontSize="12" fontWeight="700">
              β-hCG
            </text>

            {/* Corpo lúteo à direita superior */}
            <InteractivePart id="corpo-luteo" label="Corpo lúteo gravídico" {...common}>
              <rect x="372" y="92" width="210" height="90" rx="22" fill="rgb(226 181 82 / 0.22)" stroke="var(--gold)" strokeWidth="2.5" />
              <text x="477" y="130" textAnchor="middle" fill="var(--gold)" fontSize="14" fontWeight="700">
                Corpo lúteo
              </text>
              <text x="477" y="152" textAnchor="middle" fill="rgb(255 255 255 / 0.78)" fontSize="11">
                Mantido pelo hCG → produz progesterona
              </text>
            </InteractivePart>

            {/* Seta Progesterona */}
            <path d="M477 186 L477 224" stroke="#4ade80" strokeWidth="3" />
            <polygon points="477,232 470,220 484,220" fill="#4ade80" />
            <text x="542" y="213" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">
              Progesterona
            </text>

            {/* Endométrio decidualizado */}
            <InteractivePart id="endometrio" label="Endométrio decidualizado" {...common}>
              <rect x="372" y="236" width="210" height="68" rx="18" fill="rgb(251 113 133 / 0.22)" stroke="#fb7185" strokeWidth="2.5" />
              <text x="477" y="266" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="700">
                Endométrio decidualizado
              </text>
              <text x="477" y="286" textAnchor="middle" fill="rgb(255 255 255 / 0.75)" fontSize="11">
                Mantém a gestação inicial
              </text>
            </InteractivePart>
          </>
        ) : null}

        {stageId === "extra" ? (
          <>
            <text x="320" y="26" textAnchor="middle" fill="rgb(255 255 255 / 0.55)" fontSize="12">
              2ª semana: disco bilaminar e anexos — toque em cada camada ou cavidade
            </text>
            <InteractivePart id="corion" label="Córion e cavidade coriônica" {...common}>
              <ellipse cx="320" cy="182" rx="230" ry="128" fill="rgb(244 114 182 / 0.14)" stroke="#f472b6" strokeWidth="5" strokeDasharray="10 4" />
              <text x="320" y="328" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="600">
                Córion e cavidade coriônica (saco gestacional na US)
              </text>
            </InteractivePart>

            <InteractivePart id="amnio" label="Âmnio e cavidade amniótica" {...common}>
              <path d="M210 165 A110 74 0 0 1 430 165 Z" fill="rgb(56 189 248 / 0.35)" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="320" y="132" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="600">
                Cavidade amniótica (âmnio)
              </text>
            </InteractivePart>

            <InteractivePart id="saco-vitelino" label="Saco vitelino" {...common}>
              <path d="M210 198 A110 74 0 0 0 430 198 Z" fill="rgb(251 191 36 / 0.28)" stroke="#fbbf24" strokeWidth="2.5" />
              <text x="320" y="236" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="600">
                Saco vitelino
              </text>
            </InteractivePart>

            <InteractivePart id="epiblasto" label="Epiblasto" {...common}>
              <rect x="210" y="164" width="220" height="17" rx="4" fill="#60a5fa" stroke="white" strokeWidth="1.5" />
              <text x="320" y="176" textAnchor="middle" fill="#0b172a" fontSize="11" fontWeight="700">
                Epiblasto (dorsal)
              </text>
            </InteractivePart>

            <InteractivePart id="hipoblasto" label="Hipoblasto" {...common}>
              <rect x="210" y="182" width="220" height="16" rx="4" fill="#fbbf24" stroke="white" strokeWidth="1.5" />
              <text x="320" y="194" textAnchor="middle" fill="#241703" fontSize="11" fontWeight="700">
                Hipoblasto (ventral)
              </text>
            </InteractivePart>
          </>
        ) : null}

        {stageId === "gastr" ? (
          <>
            <text x="320" y="26" textAnchor="middle" fill="rgb(255 255 255 / 0.55)" fontSize="12">
              3ª semana: corte transversal da gastrulação — toque em cada folheto
            </text>

            <InteractivePart id="ectoderma" label="Ectoderma embrionário" {...common}>
              <path
                d="M90 120 Q205 104 300 124 L320 140 L340 124 Q435 104 550 120 L550 156 Q435 142 320 162 Q205 142 90 156 Z"
                fill="rgb(96 165 250 / 0.85)"
                stroke="#bfdbfe"
                strokeWidth="2"
              />
              <text x="178" y="138" textAnchor="middle" fill="#0b172a" fontSize="13" fontWeight="700">
                Ectoderma
              </text>
            </InteractivePart>

            <InteractivePart id="linha-primitiva" label="Linha primitiva" {...common}>
              <path d="M294 96 L320 144 L346 96" fill="none" stroke="var(--gold)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="320" cy="134" r="10" fill="var(--gold)" />
              <text x="320" y="80" textAnchor="middle" fill="var(--gold)" fontSize="13" fontWeight="700">
                Linha primitiva (invaginação)
              </text>
            </InteractivePart>

            <InteractivePart id="mesoderma" label="Mesoderma intraembrionário" {...common}>
              <path
                d="M90 174 Q205 162 320 178 Q435 162 550 174 L550 220 Q435 208 320 222 Q205 208 90 220 Z"
                fill="rgb(248 113 113 / 0.82)"
                stroke="#fecaca"
                strokeWidth="2"
              />
              <text x="320" y="202" textAnchor="middle" fill="#2b0909" fontSize="13" fontWeight="700">
                Mesoderma intraembrionário
              </text>
            </InteractivePart>

            <InteractivePart id="endoderma" label="Endoderma embrionário" {...common}>
              <path
                d="M90 236 Q320 226 550 236 L550 274 Q320 264 90 274 Z"
                fill="rgb(251 191 36 / 0.85)"
                stroke="#fef08a"
                strokeWidth="2"
              />
              <text x="320" y="259" textAnchor="middle" fill="#241703" fontSize="13" fontWeight="700">
                Endoderma
              </text>
            </InteractivePart>

            <text x="320" y="308" textAnchor="middle" fill="rgb(255 255 255 / 0.55)" fontSize="11">
              Face dorsal (âmnio acima) · Face ventral (saco vitelino abaixo)
            </text>
          </>
        ) : null}

        {stageId === "neuro" ? (
          <>
            <text x="320" y="26" textAnchor="middle" fill="rgb(255 255 255 / 0.55)" fontSize="12">
              4ª semana: corte transversal — neurulação, notocorda e somitos
            </text>
            {/* Ectoderma superficial de fundo */}
            <path d="M70 88 Q320 56 570 88" fill="none" stroke="rgb(147 197 253 / 0.6)" strokeWidth="8" strokeLinecap="round" />

            <InteractivePart id="tubo-neural" label="Tubo neural" {...common}>
              <circle cx="320" cy="122" r="30" fill="rgb(96 165 250 / 0.85)" stroke="#dbeafe" strokeWidth="3" />
              <circle cx="320" cy="122" r="11" fill="#0f172a" />
              <text x="320" y="64" textAnchor="middle" fill="#bfdbfe" fontSize="12" fontWeight="700">
                Tubo neural
              </text>
            </InteractivePart>

            <InteractivePart id="crista-neural" label="Crista neural" {...common}>
              <circle cx="282" cy="96" r="10" fill="#c084fc" stroke="white" strokeWidth="1.5" />
              <circle cx="358" cy="96" r="10" fill="#c084fc" stroke="white" strokeWidth="1.5" />
              <text x="444" y="98" textAnchor="start" fill="#e9d5ff" fontSize="11" fontWeight="600">
                ← Crista neural
              </text>
            </InteractivePart>

            <InteractivePart id="notocorda" label="Notocorda" {...common}>
              <circle cx="320" cy="186" r="18" fill="var(--gold)" stroke="white" strokeWidth="2" />
              <text x="320" y="190" textAnchor="middle" fill="#241703" fontSize="10" fontWeight="700">
                Noto.
              </text>
            </InteractivePart>

            <InteractivePart id="somitos" label="Somitos (mesoderma paraxial)" {...common}>
              <rect x="206" y="138" width="66" height="62" rx="18" fill="rgb(248 113 113 / 0.82)" stroke="#fecaca" strokeWidth="2" />
              <rect x="368" y="138" width="66" height="62" rx="18" fill="rgb(248 113 113 / 0.82)" stroke="#fecaca" strokeWidth="2" />
              <text x="239" y="173" textAnchor="middle" fill="#2b0909" fontSize="11" fontWeight="700">
                Somito
              </text>
              <text x="401" y="173" textAnchor="middle" fill="#2b0909" fontSize="11" fontWeight="700">
                Somito
              </text>
            </InteractivePart>

            <InteractivePart id="mesoderma-lateral" label="Mesoderma intermediário e lateral" {...common}>
              <rect x="92" y="154" width="96" height="40" rx="14" fill="rgb(251 113 133 / 0.52)" stroke="#fda4af" strokeWidth="2" />
              <rect x="452" y="154" width="96" height="40" rx="14" fill="rgb(251 113 133 / 0.52)" stroke="#fda4af" strokeWidth="2" />
              <text x="140" y="178" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">
                M. interm./lat.
              </text>
              <text x="500" y="178" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">
                M. interm./lat.
              </text>
            </InteractivePart>

            <InteractivePart id="intestino-primitivo" label="Intestino primitivo (endoderma)" {...common}>
              <path
                d="M110 246 Q320 218 530 246 Q530 282 320 288 Q110 282 110 246 Z"
                fill="rgb(251 191 36 / 0.8)"
                stroke="#fef08a"
                strokeWidth="2"
              />
              <text x="320" y="264" textAnchor="middle" fill="#241703" fontSize="12" fontWeight="700">
                Endoderma · Intestino primitivo
              </text>
            </InteractivePart>
          </>
        ) : null}
      </svg>
    </div>
  );
}
