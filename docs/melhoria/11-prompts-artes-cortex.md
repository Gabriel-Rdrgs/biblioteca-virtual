# Guia de Prompts para Artes Córtex Studio (Gemini)

Este documento reúne todos os prompts prontos para copiar e colar no **Gemini** (Nano Banana / Imagen 3) caso você queira gerar artes exclusivas adicionais para as telas e para os próximos laboratórios da graduação, mantendo 100% de coerência visual com a estética **Córtex Studio** (obsidiana fosca, vidro fumê e ouro champanhe escovado `#e2b552`, iluminação de museu/Apple Keynote, sem texto nem marcas d'água).

> **Onde salvar as imagens geradas:** coloque os arquivos `.jpg` (16:9, recomendável ~1600×900 ou 1920×1080, otimizados < 350 KB) dentro de `public/visuals/` com o nome indicado abaixo. Assim que o arquivo estiver lá, basta trocar a prop `image="/visuals/..."` no `CinematicHero` ou cartão correspondente.

---

## 1. Artes já geradas e ativas no projeto

| Arquivo | Onde é usado |
|---|---|
| `public/home/cortex-hero.jpg` | Banner principal da Home (`/`), `/disciplinas` e `/livros` |
| `public/visuals/portal-anatomia.jpg` | Portal Atlas 3D (Home, `/ferramentas`, `/anatomia`) |
| `public/visuals/portal-histologia.jpg` | Portal Microscópio Virtual (Home, `/ferramentas`, `/histologia`) |
| `public/visuals/portal-embriologia.jpg` | Portal Embriologia 2D/3D (Home, `/ferramentas`, `/topicos`) |
| `public/visuals/portal-treino.jpg` | Portal Arena de Estudo Ativo (Home, `/ferramentas`, `/estudar`, `/simulados`) |
| `public/visuals/portal-flashcards.jpg` | Hero de `/flashcards` e `/resumos` |

---

## 2. Prompts para gerar artes exclusivas adicionais (telas atuais)

### A. Biblioteca Médica & Matérias (`public/visuals/portal-biblioteca.jpg`)
- **Proporção:** `16:9`
- **Prompt (copiar e colar no Gemini):**
  > Ultra-luxury museum-grade editorial 3D architectural render of an open sculptural obsidian and brushed champagne gold medical folio floating softly in warm volumetric museum spotlight, surrounded by subtle translucent smoked-glass botanical and anatomical geometric plates on a deep dark charcoal background, refined quiet luxury Apple Pro keynote aesthetic, razor-sharp reflections, no text, no letters, no watermarks

### B. Agenda & Provas (`public/visuals/portal-agenda.jpg`)
- **Proporção:** `16:9`
- **Prompt:**
  > Ultra-luxury minimalist 3D studio render of a sculptural brushed champagne gold astronomical chronograph ring and translucent smoked-obsidian calendar slabs floating in precise orbital alignment, subtle warm amber rim lighting against a deep charcoal-black studio background, quiet luxury editorial aesthetic, razor-sharp focus, no text, no numbers, no watermarks

### C. Desempenho & Notas (`public/visuals/portal-progresso.jpg`)
- **Proporção:** `16:9`
- **Prompt:**
  > Minimalist luxury 3D abstract data sculpture made of translucent smoked-glass vertical prisms ascending in a graceful logarithmic curve with glowing brushed champagne gold top bevels and delicate floating golden light particles, dramatic dark charcoal studio lighting, Apple Pro keynote aesthetic, no text, no numbers, no watermarks

---

## 3. Prompts para os Laboratórios da Onda 3 e Fase 2

### D. Ausculta Cardíaca & Pulmonar (`public/visuals/portal-ausculta.jpg`)
- **Proporção:** `16:9`
- **Prompt:**
  > Ultra-luxury museum-grade 3D medical editorial render of a sculptural translucent smoked-obsidian human heart and bronchial tree with subtle luminous champagne gold acoustic sound wave rings radiating softly from the cardiac valves, dramatic rim lighting on a deep charcoal-black studio background, Apple Pro keynote aesthetic, no text, no labels, no watermarks
- **Referência de sons reais (domínio público / CC0 para o laboratório):**
  - Wikimedia Commons Heart Sounds: https://commons.wikimedia.org/wiki/Category:Heart_sounds
  - PhysioNet / CinC Challenge Heart Sounds (CC BY 4.0): https://physionet.org/content/challenge-2016/1.0.0/

### E. Laboratório de ECG 12 Derivações (`public/visuals/portal-ecg.jpg`)
- **Proporção:** `16:9`
- **Prompt:**
  > Ultra-luxury 3D editorial visualization of a razor-sharp luminous champagne gold electrocardiogram QRS complex waveform sculpted in liquid light floating above a dark matte obsidian glass surface with ultra-fine faint golden millimeter calibration lines, dramatic dark studio lighting, cinematic depth of field, no text, no numbers, no watermarks
- **Dataset aberto de referência para traçados reais:**
  - PTB-XL ECG Dataset (PhysioNet, CC BY 4.0): https://physionet.org/content/ptb-xl/1.0.3/

### F. Simuladores de Fisiologia Dinâmica (`public/visuals/portal-fisiologia.jpg`)
- **Proporção:** `16:9`
- **Prompt:**
  > Minimalist luxury 3D scientific sculpture of a translucent frosted-glass arterial pressure-volume loop and fluid hydrodynamic wave suspended in deep obsidian space, illuminated by warm champagne gold and subtle clinical sapphire volumetric rim light, Apple Pro visual language, no text, no labels, no watermarks

### G. Mapa Metabólico · Bioquímica (`public/visuals/portal-bioquimica.jpg`)
- **Proporção:** `16:9`
- **Prompt:**
  > Ultra-luxury minimalist 3D molecular studio render of an intricate translucent smoked-glass and brushed champagne gold ATP molecule and glowing circular metabolic pathway rings suspended in deep obsidian space, soft emerald-teal and warm gold bioluminescent refraction, museum-grade scientific art, no text, no labels, no watermarks

### H. Parasitologia & Microbiologia (`public/visuals/portal-microbiologia.jpg`)
- **Proporção:** `16:9`
- **Prompt:**
  > Artistic luxury dark-field optical microscopy render of sculptural translucent glass microorganisms and helical filaments illuminated by warm champagne gold and iridescent emerald rim light suspended in deep obsidian space, shallow depth of field bokeh, museum-grade scientific photography, no text, no labels, no watermarks
- **Referência científica de domínio público (para lâminas reais):**
  - CDC Public Health Image Library (PHIL — Domínio Público): https://phil.cdc.gov/

### I. Radiologia · PACS RX & TC (`public/visuals/portal-radiologia.jpg`)
- **Proporção:** `16:9`
- **Prompt:**
  > Ultra-luxury minimalist 3D editorial render of layered translucent obsidian-glass thoracic cross-sectional CT scan slices floating in precise parallel perspective, illuminated by cool silver-blue diagnostic rim light and a delicate brushed champagne gold focal plane line, deep dark studio background, Apple Pro aesthetic, no text, no watermarks
- **Datasets abertos de referência:**
  - NIH ChestX-ray14 (Domínio Público / CC0): https://nihcc.app.box.com/v/ChestXray-NIHCC
  - NCI Imaging Data Commons (CC BY): https://portal.imaging.datacommons.cancer.gov/
