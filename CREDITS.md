# Créditos, Licenças e Pesquisa de Referências (Embriologia 3D)

Este arquivo registra as referências biomédicas e open-source avaliadas na **Fase 1** da
reconstrução da Embriologia 3D do Atlas, garantindo **licenças limpas** compatíveis com uso
educacional e futuro uso comercial (sem NC/ND, conforme `CLAUDE.md`).

## Referências avaliadas

| Projeto / Acervo | URL | Licença | Tecnologia | Pontos fortes | Decisão / O que reaproveitar |
| --- | --- | --- | --- | --- | --- |
| **pratikgx/embryo-explorer** | https://github.com/pratikgx/embryo-explorer | **MIT** | Three.js / WebGL | Slider contínuo entre estágios, vista explodida e transições fluidas de câmera | **Referência arquitetural** (padrão de câmera guiada e controle contínuo); sem cópia direta de código. |
| **NIH 3D** | https://3d.nih.gov/ | **Domínio Público / CC BY** (varia por modelo) | GLB / STL / OBJ | Modelos biomédicos científicos abertos | **Acervo futuro** para organogênese avançada (semanas 5–8), sempre verificando licença item a item. |
| **VirtualEmbryo/foambryo** | https://github.com/VirtualEmbryo/foambryo | **MIT** | Python / WebGL | Simulação física de tensões celulares em embriões iniciais | **Inspiração visual** para compactação celular (contato entre blastômeros). |
| **3D Atlas of Human Embryology** (AMC/UvA) | https://www.3dembryoatlas.com/ | **CC BY-NC-ND** | 3D-PDF (CS7–CS23) | Altíssima fidelidade histológica (Carnegie) | **Rejeitado para reuso de assets** (licença NC/ND incompatível; não cobre CS1–CS6 / mórula → blastocisto). |
| **HDBR Atlas** | https://hdbratlas.org/ | **CC BY-NC-SA** | Web / Cortes seriados | Dados histológicos humanos | **Rejeitado para reuso de assets** (cláusula NC). |

## Conteúdo científico (fontes de referência)

- **Moore, K. L.; Persaud, T. V. N.; Torchia, M. G.** *Embriologia Clínica* (10ª/11ª ed.) — capítulos 2 a 5 (gametogênese, clivagem, compactação, blastocisto, implantação, disco bilaminar, gastrulação e neurulação) e cap. 17 (defeitos do tubo neural).
- **Sadler, T. W.** *Langman — Embriologia Médica* (13ª/14ª ed.) — capítulos 3 a 6 (1ª à 4ª semanas do desenvolvimento, gestação ectópica e diferenciação do trofoblasto).

## Assets gerados para o Atlas

- Todos os esquemas 2D, keyframes (`public/assets/embriologia/keyframes.json`), cenas 3D e notebooks em `/colab/` são **originais do projeto Atlas**, sem material protegido por direitos autorais ou licenças NC/ND.
