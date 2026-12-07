import { describe, expect, it } from "vitest";

import { contatos } from "@/data/contatos";
import { assuntos } from "@/data/informacoes";

// Regra do projeto: toda informação oficial aponta para uma fonte gov.br ou Planalto.
describe("fontes oficiais", () => {
  it.each(contatos.map((c) => [c.numero, c.fonte.url]))("telefone %s tem fonte oficial", (_n, url) => {
    expect(url).toMatch(/^https:\/\/www\.(gov|planalto\.gov)\.br\//);
  });
  it.each(assuntos.map((a) => [a.id, a.fontes]))("assunto %s tem fonte oficial", (_id, fontes) => {
    expect(fontes.length).toBeGreaterThan(0);
    for (const f of fontes) expect(f.url).toMatch(/^https:\/\/www\.(gov|planalto\.gov)\.br\//);
  });
});
