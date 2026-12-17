# assets/img/screens/ — capturas de ecrã das apps

> Documentação interna para pessoas e para o bot Grok. Não é publicada no site.

**O que existe:** 8 capturas **definitivas** do PinchaPlay 1.0.0 (iguais às da Chrome Web Store, de `pinchaplay/loja/imagens/` nos ficheiros do projeto), 4 em inglês e 4 em português, usadas na galeria `.shots` de `/pinchaplay/` e `/pt/pinchaplay/`. Ao clicar, ampliam-se sem JS (`:target`).

| Ficheiro | Mostra |
|---|---|
| `pinchaplay_01_speed_<en/pt>_1280x800.png` | painel de velocidade ao lado de um vídeo, indicador no ecrã |
| `pinchaplay_02_study_<en/pt>_1280x800.png` | ferramentas de estudo (Pro): saltar silêncios, modo foco, loop A-B, marcadores, tempo poupado |
| `pinchaplay_03_focus_<en/pt>_1280x800.png` | modo foco (Pro) |
| `pinchaplay_04_panel_<en/pt>_1280x800.png` | painel com todos os vídeos da página (Pro) |

**WebP do início (desde 17/12/2026):** `pinchaplay_01_speed_<en/pt>_1280x800.webp` e `pinchahide_01_refuse_<en/pt>_1280x800.webp` são cópias mais leves (qualidade 85, mesmo tamanho) das capturas 01, usadas só nos cartões de produto da página inicial (`/` e `/pt/`). Não se editam à mão: `_ferramentas/gerar_site.py` (`make_home_webp`) cria-as a partir dos PNG quando faltam ou estão desatualizadas (precisa do Pillow). As galerias das páginas das apps continuam em PNG.

A 5.ª captura da loja (`05_limits_dark`) não entra no site: nomeia um serviço de vídeo e a página já tem o aviso "They'll always win." em texto.

**Regras**
- Imagens das versões 0.0.x são provisórias; as definitivas fazem-se com a 1.0.0. **Nunca mostrar o número da versão.**
- 1280×800 (o tamanho da Chrome Web Store), PNG (e WebP só no início, ver acima). Nome: `<app>_<nº>_<assunto>_<língua>_1280x800.png`.
- O vídeo de demonstração é um gradiente gerado (sem conteúdo de terceiros nem marcas). Sem dados pessoais.
- Nas páginas: `width="1280" height="800"` e um `alt` que descreva o que se vê, na língua da página.
