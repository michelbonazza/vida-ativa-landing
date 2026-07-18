import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("mantém conteúdo e conversão da Vida Ativa", async () => {
  const page = await readFile(new URL("app/page.tsx", root), "utf8");

  assert.match(page, /Seu ritmo\./);
  assert.match(page, /Vida Ativa/);
  assert.match(page, /5555999094012/);
  assert.match(page, /Rua Uruguai, 1241/);
  assert.match(page, /Plano Master/);
  assert.match(page, /Grade observada em julho de 2026/);
});

test("mantém identidade, SEO e imagens essenciais", async () => {
  const [layout, styles] = await Promise.all([
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);

  assert.match(layout, /Vida Ativa Academia \| Horizontina\/RS/);
  assert.match(layout, /lang="pt-BR"/);
  assert.match(styles, /--navy: #071d45/);
  assert.match(styles, /prefers-reduced-motion/);

  await Promise.all([
    access(new URL("public/images/logo-vida-ativa.png", root)),
    access(new URL("public/images/treino-acompanhado.jpg", root)),
    access(new URL("public/og.png", root)),
  ]);
});
