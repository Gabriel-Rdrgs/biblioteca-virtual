# Créditos, Licenças e Pesquisa de Referências (Embriologia 2D/3D)

Este arquivo registra todas as referências biomédicas, ferramentas de pipeline e repositórios open-source avaliados nas **Fases 1 e 5** do módulo de Embriologia do Atlas, garantindo **licenças limpas** compatíveis com uso educacional e futuro uso comercial (sem NC/ND, conforme `CLAUDE.md`).

## 1. Referências públicas avaliadas

| Projeto / Acervo | URL | Licença | Tecnologia | Pontos fortes | Decisão / O que reaproveitar |
| --- | --- | --- | --- | --- | --- |
| **pratikgx/embryo-explorer** | https://github.com/pratikgx/embryo-explorer | **MIT** | Three.js / WebGL | Slider contínuo entre 16 estágios, vista explodida e transições fluidas de câmera | **Referência arquitetural** (padrão de câmera guiada e controle contínuo); nossa implementação nativa em Next.js + React 19 + TS strict já integra localização anatômica, simulador clínico e ritmo didático. |
| **Z-Anatomy / BodyParts3D** | https://github.com/Z-Anatomy/Models-of-human-anatomy | **CC BY-SA 4.0** (modelos) | Blender / GLB / DICOM | Malhas 3D detalhadas de útero, tuba uterina e ovário baseadas em Terminologia Anatomica | **Candidato a integração futura** apenas para um modelo 3D opcional do trato genital feminino; exige atribuição + ShareAlike nos arquivos 3D derivados. |
| **ivershuo/somakine** | https://github.com/ivershuo/somakine | **MIT** (código) / CC BY-SA (modelos) | TypeScript / Three.js | Arquitetura limpa de alternância de camadas anatômicas e filtros em React/Three.js | **Referência de UX** para organização de camadas e seleção de estruturas. |
| **NIH 3D** | https://3d.nih.gov/ | **Domínio Público / CC BY** (varia por modelo) | GLB / STL / OBJ | Modelos biomédicos científicos abertos | **Acervo futuro** para organogênese avançada (semanas 5–8), conferindo a licença item a item. |
| **VirtualEmbryo/foambryo** | https://github.com/VirtualEmbryo/foambryo | **MIT** | Python / WebGL | Simulação física de tensões celulares em embriões iniciais | **Inspiração visual** para compactação celular (contato entre blastômeros). |
| **3D Atlas of Human Embryology** (AMC/UvA) | https://www.3dembryoatlas.com/ | **CC BY-NC-ND** | 3D-PDF (CS7–CS23) | Altíssima fidelidade histológica (Carnegie) | **Rejeitado para reuso de assets** (licença NC/ND incompatível; não cobre CS1–CS6 / mórula → blastocisto). |
| **HDBR Atlas** | https://hdbratlas.org/ | **CC BY-NC-SA** | Web / Cortes seriados | Dados histológicos humanos | **Rejeitado para reuso de assets** (cláusula NC incompatível). |

## 2. Decisão: Fork vs. Arquitetura Nativa no Atlas

- **Prós de fazer fork de `embryo-explorer` ou `somakine`:** acelera um protótipo genérico de visualização 3D estática.
- **Contras:** nenhum repositório público cobre a jornada completa **Dia 0 (ovulação na tuba) → Dia 28 (neurulação)** com **mini-mapa anatômico do sistema genital feminino**, **simulador clínico ("E se der errado?")**, **ritmo por etapa (6–10s)**, **pausa automática**, **botão "O que está acontecendo?"**, **prova no esquema** e **integração com o currículo de Medicina (MAC I)** em português.
- **Decisão recomendada:** **manter nossa arquitetura nativa** no Atlas e, caso deseje evoluir o mini-mapa SVG para um útero/tuba 3D completo no futuro, importar apenas os modelos `.glb` específicos do **Z-Anatomy (CC BY-SA 4.0)** mantendo a atribuição e o ShareAlike dos modelos derivados.

## 3. Ferramentas do Pipeline de GPU (`/colab`) e Licenças

- **Blender 4.2 LTS** (https://www.blender.org/) — GPL v3 para o software; todos os `.glb`, `.webm`, `.mp4` e texturas exportados são 100% livres de copyleft e pertencem ao projeto Atlas.
- **Google Draco** (https://github.com/google/draco) — **Apache 2.0** (compressão de malhas `.glb`).
- **Depth-Anything-V2-Small** (https://huggingface.co/depth-anything/Depth-Anything-V2-Small-hf) — **Apache 2.0** (mapas de profundidade 3D).
- **OpenCV / NumPy / Pillow / Trimesh / scikit-image** — **Apache 2.0 / BSD / MIT**.

## 4. Conteúdo Científico (Fontes de Referência)

- **Moore, K. L.; Persaud, T. V. N.; Torchia, M. G.** *Embriologia Clínica* (10ª/11ª ed.) — capítulos 2 a 5 (gametogênese, ovulação, fecundação na ampola, clivagem, compactação, blastocisto, implantação, disco bilaminar, gastrulação e neurulação) e cap. 17 (defeitos do tubo neural).
- **Sadler, T. W.** *Langman — Embriologia Médica* (13ª/14ª ed.) — capítulos 2 a 6 (1ª à 4ª semanas do desenvolvimento, gestação ectópica ampular e diferenciação do trofoblasto).

## 5. Assets Gerados para o Atlas

- Todos os esquemas 2D, quadros intermediários (`public/assets/embriologia/frames/`), mapas de profundidade (`depth/`), modelos 3D (`models/`), keyframes (`keyframes.json`), shaders GLSL e notebooks em `/colab/` são **originais do projeto Atlas**, sem material protegido por direitos autorais ou licenças NC/ND.
