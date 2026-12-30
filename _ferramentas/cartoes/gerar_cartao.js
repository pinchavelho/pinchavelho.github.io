// Desenha um cartao HTML desta pasta em PNG 1200x630 (Playwright + Chromium).
// Uso, na raiz do repositorio:  node _ferramentas/cartoes/gerar_cartao.js short-05 assets/img/short-05-card-1200x630.png
const path = require("path");
const { chromium } = require("playwright");
const [nome, destino] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await pg.goto("file://" + path.join(__dirname, nome + ".htm"));
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(300);
  await pg.screenshot({ path: destino, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  await b.close();
  console.log("OK:", destino);
})();
