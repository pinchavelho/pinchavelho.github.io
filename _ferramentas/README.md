# _ferramentas/ — gerador do site (não é publicado)

> Documentação interna para pessoas e para o bot Grok. As pastas começadas por `_` não são publicadas pelo GitHub Pages.

**O que existe**

| Ficheiro | Para quê |
|---|---|
| `gerar_site.py` | Escreve **todas** as páginas `.html` (EN e PT), o `404.html`, os redirecionamentos dos endereços antigos e o `sitemap.xml` |
| `textos/TERMOS-1.12-EN-PT.md` | Termos de Venda e EULA do PinchaPlay 1.12, a versão em vigor, publicada no site (11/11/2026). Junta a limitação do portal cativo/proxy e a frase "a versão em vigor é a do site". Só existe no site; o pacote 1.0.1 leva a 1.11 |
| `textos/TERMOS-1.11-EN-PT.md` | Termos 1.11 do PinchaPlay (histórico): o texto dentro do pacote 1.0.1 (d6b8f640…) |
| `textos/PRIVACIDADE-1.8-EN-PT.md` | Política de Privacidade do PinchaPlay 1.8 (a extensão tem de levar o mesmo texto na 1.0.1) |
| `textos/PINCHAHIDE-TERMOS-1.1-EN-PT.md` | Termos do PinchaHide 1.1, a versão em vigor, publicada no site (11/11/2026), com a limitação do portal cativo/proxy e a frase "a versão em vigor é a do site". Só existe no site |
| `textos/PINCHAHIDE-TERMOS-1.0-EN-PT.md`, `textos/PINCHAHIDE-PRIVACIDADE-1.0-EN-PT.md` | Termos 1.0 (histórico) e Privacidade 1.0 do PinchaHide, iguais aos do pacote 1.0.0 (64188cf1…). O Reembolso do PinchaHide é o do PinchaPlay com o nome trocado (`refund(lang, "PinchaHide", "1.1")`) |
| `textos/PINCHAHIDE-TERMOS-1.0-EN-PT.md`, `textos/PINCHAHIDE-PRIVACIDADE-1.0-EN-PT.md` | Termos e Privacidade do PinchaHide 1.0 (iguais aos de `pinchahide/loja/PinchaHide-1.0.0-fonte.zip`). O Reembolso do PinchaHide é o do PinchaPlay com o nome trocado (`refund(lang, "PinchaHide", "1.0")`) |
| `cartoes/` | Cartões 1200×630 das páginas de partilha dos Shorts (`/videos/`), para o X. Ver `cartoes/README.md` |
| `textos/PINCHAHIDE-TRANSPARENCIA-EN-PT.md` | Relatório de transparência do PinchaHide (origem: `pinchahide/loja/transparencia/`). Atualizar o histórico em cada versão |

**Como usar:** na raiz do repositório, `python3 -I _ferramentas/gerar_site.py .` e depois o `check_site.py` da skill `pinchavelho-site`.

**Valores num só sítio** (bloco `CONFIG` no topo do script):
- `PINCHAPLAY_CHECKOUT`: link do checkout da Polar do produto "PinchaPlay Pro". `None` = botões "brevemente". **Nunca** acrescentar `custom_field_data` (pré-marcaria a caixa de renúncia). Os botões levam só `?amount=`.
- `PINCHAPLAY_VALORES`, `MIN_ATUAL`, `MIN_DEPOIS`, `FIM_MIN`, `INICIO_DEPOIS`: preço à escolha. A 1/02/2027 mudar para `(299, 399, 599)` e os mínimos, e gerar de novo.
- `VENDEDOR_*`: dados do vendedor, iguais aos Termos e à Política.

**Regras**
- Os textos legais em `textos/` só mudam quando mudam dentro da extensão (mesma versão e data). Usar a skill `pinchavelho-legal`.
- O gerador não pode escrever JavaScript nem recursos de outro domínio (a CSP bloqueia e viola os valores da marca).
- Nunca usar "donativo"/"donation" nos textos do preço.
