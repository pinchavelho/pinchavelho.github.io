# _ferramentas/cartoes/ — cartões 1200×630 para partilha (X)

> Documentação interna. As pastas começadas por `_` não são publicadas.

| Ficheiro | O quê |
|---|---|
| `short-05.htm` | Desenho do cartão do Short 05 (HTML + CSS, fontes e ícone do próprio site). Extensão `.htm` para o `check_site.py` não o tratar como página |
| `short-05-frame.jpg` | Fotograma aos 6 s de `pinchaplay-short-05-ano-novo_v1.mp4` (SHA-256 4e435a02…fdedd), 540×960 |
| `gerar_cartao.js` | Desenha um `.htm` desta pasta em PNG 1200×630 com o Playwright (Node) |

**Como usar** (na raiz do repositório):
`node _ferramentas/cartoes/gerar_cartao.js short-05 assets/img/short-05-card-1200x630.png`

**Regras:** identidade «Manípulo» (Noite, Âmbar, Space Grotesk e Inter); sem preço nem versão no cartão; texto curto, legível a 600 px de largura.
