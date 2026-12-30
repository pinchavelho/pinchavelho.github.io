# assets/video

Os vídeos curtos (Shorts) de cada app aparecem nas páginas /pinchaplay/ e /pinchahide/, **até 3 por app** (secção "Short demos", pedido do Jose a 30/12/2026). A lista e a ordem estão em `SHORTS` no gerador; com mais de 3, só as 3 primeiras aparecem e surge um link para o canal (`YOUTUBE_CANAL`).

- `pinchaplay-short.mp4` e `pinchahide-short.mp4`: versões leves para o site (720x1280, H.264, **sem som**), feitas a partir dos Shorts publicados no YouTube.
  - PinchaPlay: original `pinchaplay-short-01-velocidade_v4.mp4`, SHA-256 c3aa921a9138e634b6a869b3b777c30f465b0f987ebdc78a73039cbfd2e56169
  - PinchaHide: original `pinchahide-short-01-recusa-cookies_v4.mp4`, SHA-256 085ebcfff215dcf9a7b4f5bf6fb62e4852779f131fc1c8df31871d2d6fb8cc9d
  - O som foi tirado de propósito: as páginas são uma demonstração sem voz, e assim a música da Biblioteca de Áudio do YouTube não sai do YouTube.
- SHA-256 dos ficheiros do site: `pinchaplay-short.mp4` c045ca0cd23b70084c6f117618c29b23d413fa38b0771093e166ad523a679fd0; `pinchahide-short.mp4` d85448958d5f8174229aec5237f2f66141153bd2d6d05bb5c83fcbd3ee3072cb
- Acrescentados a 30/12/2026 (mesmo formato: 720x1280, H.264 CRF 30, sem som, faststart):
  - `pinchaplay-short-03.mp4` (saltar silêncios, YouTube BnQf_SyYTwg): original `pinchaplay-short-03-silencios_v3.mp4` 91eea93d144ea879e4404cd7706cf1003d456394d727dde323142a950051e439; site 60fe7299d3989263b145f91eb5e007f0d146b89e53fe148d593dc4e7f7f29f5e
  - `pinchaplay-short-05.mp4` (Ano Novo 2027, loop A-B e volume, YouTube BOLGjF9Bn1g): original `pinchaplay-short-05-ano-novo_v1.mp4` 4e435a0296436156d600c3c2d37d213025cc7a140b04a8ed2b5c00d2591fdedd; site 9aa677e1ba7683c0df190c03c6a0dce526945fd722b42223f86c6ef443e36201
  - `pinchahide-short-04.mp4` (rastreadores e pop-ups, YouTube ZDD7BqyePtg): original `pinchahide-short-04-trackers-popups_v3.mp4` e11becb639bd0460dacfadaae1b2e275ca71a5a68a5bbac385691fe67bba8def; site e754cf9bac325e4e3cbd147e72c8a9f3b996ec6dd4b1d109d2b5164177f01cb8
- `*-poster.jpg`: a imagem que aparece antes de carregar em play (um fotograma do início de cada Short).

Regras:
- O site serve os vídeos ele próprio, com `media-src 'self'` na CSP. Não se incorpora o leitor do YouTube, porque esse leitor faz pedidos e guarda dados da Google, e o site promete "No tracking". O YouTube aparece só como link de texto.
- `preload="none"`: o vídeo só se descarrega quando a pessoa carrega em play.
- Para pôr um vídeo novo, grava-se com outro nome (ex.: `-short-06`) e acrescenta-se ao `SHORTS` em `_ferramentas/gerar_site.py`, na posição em que deve aparecer.
