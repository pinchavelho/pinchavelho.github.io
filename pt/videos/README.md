# pt/videos/ — páginas de partilha dos Shorts (pt-PT)

> Documentação interna para pessoas e para o bot Grok. Não é publicada no site.

**Para quê:** o X não mostra pré-visualização dos links do YouTube (a Google responde `HTTP 429` ao crawler do X). O post no X aponta para uma destas páginas, que tem um cartão 1200×630 nosso em `og:image` e `twitter:image` (`twitter:card` = `summary_large_image`).

| Ficheiro | O quê |
|---|---|
| `short-05.html` | Short 05 do PinchaPlay (Ano Novo 2027, loop A-B e volume): miniatura que abre o YouTube, botão para o YouTube, "Add to Chrome, free" e Grátis vs Pro. Gémea EN em `videos/short-05.html` |

**Regras**
- Gerado por `_ferramentas/gerar_site.py` (dicionário `VIDEOS`). Não editar o `.html` à mão.
- Sem leitor do YouTube incorporado: a miniatura é uma imagem local e o YouTube é só um link (o site promete "no third-party resources").
- Sem preços nem número de versão nestas páginas.
- Cartão: `_ferramentas/cartoes/` (ver o README dessa pasta). Ficheiro em `assets/img/short-NN-card-1200x630.png`.
- **Regra (Jose, 30/12/2026, depois do teste do Short 05 no X):** cada Short novo tem uma página `videos/short-NN.html` (EN e PT) com cartão 1200×630, e o post do X usa esse link.
- Depois do merge, confirmar a pré-visualização no X antes de publicar o post (o X guarda o cartão em cache durante uns dias).
