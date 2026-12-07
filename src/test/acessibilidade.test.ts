import { describe, expect, it } from "vitest";

import {
  NIVEL_MAXIMO,
  NIVEL_PADRAO,
  PREFERENCIAS_PADRAO,
  aplicarPreferencias,
  aumentarNivel,
  diminuirNivel,
  lerPreferencias,
  porcentagemDoNivel,
} from "@/lib/acessibilidade/preferencias";
import { dividirEmFrases, escolherVoz, extrairTextoParaLeitura } from "@/lib/acessibilidade/texto";

describe("tamanho do texto", () => {
  it("começa em 100% e aumenta um passo por vez", () => {
    expect(porcentagemDoNivel(NIVEL_PADRAO)).toBe(100);
    expect(porcentagemDoNivel(aumentarNivel(NIVEL_PADRAO))).toBeGreaterThan(100);
  });

  it("diminui um passo por vez", () => {
    expect(porcentagemDoNivel(diminuirNivel(NIVEL_PADRAO))).toBeLessThan(100);
  });

  it("não passa do maior nem do menor tamanho", () => {
    expect(aumentarNivel(NIVEL_MAXIMO)).toBe(NIVEL_MAXIMO);
    expect(diminuirNivel(0)).toBe(0);
  });
});

describe("preferências salvas", () => {
  it("volta ao padrão quando o que foi salvo é inválido", () => {
    expect(lerPreferencias(null)).toEqual(PREFERENCIAS_PADRAO);
    expect(lerPreferencias("isto não é json")).toEqual(PREFERENCIAS_PADRAO);
    expect(lerPreferencias('{"nivelTexto":99,"tema":"rosa"}')).toEqual(PREFERENCIAS_PADRAO);
  });

  it("recupera o tamanho e as cores escolhidos", () => {
    expect(lerPreferencias('{"nivelTexto":3,"tema":"contraste"}')).toEqual({
      nivelTexto: 3,
      tema: "contraste",
    });
  });

  it("aplica e desfaz o alto contraste na página", () => {
    const raiz = document.createElement("html");
    aplicarPreferencias(raiz, { nivelTexto: NIVEL_MAXIMO, tema: "contraste" });
    expect(raiz.getAttribute("data-tema")).toBe("contraste");
    expect(raiz.style.getPropertyValue("--escala-texto")).toBe("1.5");

    aplicarPreferencias(raiz, PREFERENCIAS_PADRAO);
    expect(raiz.hasAttribute("data-tema")).toBe(false);
    expect(raiz.style.getPropertyValue("--escala-texto")).toBe("1");
  });
});

describe("leitura em voz alta", () => {
  it("lê somente a parte pedida, não a página inteira", () => {
    document.body.innerHTML = `
      <section id="saude"><h2>Saúde</h2><p>O SUS atende a todos.</p></section>
      <section id="inss"><h2>INSS</h2><p>Ligue 135.</p></section>`;

    const texto = extrairTextoParaLeitura(document.getElementById("saude")!);

    expect(texto).toBe("Saúde. O SUS atende a todos.");
  });

  it("não lê botões, imagens nem conteúdo escondido", () => {
    document.body.innerHTML = `
      <section id="parte">
        <h2>Título</h2>
        <button>Ouvir</button>
        <img alt="Ilustração" />
        <span aria-hidden="true">enfeite</span>
        <p data-nao-ler>não ler</p>
        <p>Texto <strong>importante</strong>.</p>
      </section>`;

    expect(extrairTextoParaLeitura(document.getElementById("parte")!)).toBe(
      "Título. Texto importante.",
    );
  });

  it("separa em frases sem cortar números", () => {
    expect(dividirEmFrases("Lei nº 10.741, de 2003. Atende das 7h às 22h! Certo?")).toEqual([
      "Lei nº 10.741, de 2003.",
      "Atende das 7h às 22h!",
      "Certo?",
    ]);
  });

  it("prefere a voz em português do Brasil", () => {
    const vozes = [{ lang: "en-US" }, { lang: "pt-PT" }, { lang: "pt_BR" }];
    expect(escolherVoz(vozes)).toEqual({ lang: "pt_BR" });
    expect(escolherVoz([{ lang: "en-US" }, { lang: "pt-PT" }])).toEqual({ lang: "pt-PT" });
    expect(escolherVoz([{ lang: "en-US" }])).toBeUndefined();
  });
});
