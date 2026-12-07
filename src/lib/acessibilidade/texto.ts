/** Preparação do texto que a leitura em voz alta vai falar. */

// Depois destes elementos a voz faz uma pausa, como no fim de uma frase.
const BLOCOS = new Set([
  "a",
  "blockquote",
  "br",
  "div",
  "figcaption",
  "figure",
  "h1",
  "h2",
  "h3",
  "h4",
  "li",
  "ol",
  "p",
  "section",
  "ul",
]);

const IGNORADOS = new Set(["button", "img", "script", "style", "svg"]);

/**
 * Junta o texto visível de uma parte da página, e somente dela. Botões, imagens e
 * elementos marcados com data-nao-ler ficam de fora.
 */
export function extrairTextoParaLeitura(raiz: Element): string {
  const partes: string[] = [];

  const visitar = (no: Node) => {
    if (no.nodeType === 3) {
      partes.push(no.textContent ?? "");
      return;
    }
    if (no.nodeType !== 1) return;
    const elemento = no as Element;
    const nome = elemento.tagName.toLowerCase();
    if (
      IGNORADOS.has(nome) ||
      elemento.hasAttribute("data-nao-ler") ||
      elemento.hasAttribute("hidden") ||
      elemento.getAttribute("aria-hidden") === "true"
    ) {
      return;
    }
    elemento.childNodes.forEach(visitar);
    if (BLOCOS.has(nome) || elemento.hasAttribute("data-pausa")) partes.push("\n");
  };

  visitar(raiz);

  return partes
    .join("")
    .split("\n")
    .map((linha) => linha.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map((linha) => (/[.!?…:]$/.test(linha) ? linha : `${linha}.`))
    .join(" ");
}

/** Separa o texto em frases. Números como "10.741" não são cortados. */
export function dividirEmFrases(texto: string): string[] {
  const frases: string[] = [];
  let inicio = 0;
  for (let i = 0; i < texto.length; i += 1) {
    const proximo = texto.charAt(i + 1);
    if (".!?…".includes(texto.charAt(i)) && (proximo === "" || /\s/.test(proximo))) {
      const frase = texto.slice(inicio, i + 1).trim();
      if (frase) frases.push(frase);
      inicio = i + 1;
    }
  }
  const resto = texto.slice(inicio).trim();
  if (resto) frases.push(resto);
  return frases;
}

/** Prefere uma voz em português do Brasil; depois, qualquer voz em português. */
export function escolherVoz<T extends { lang: string }>(vozes: readonly T[]): T | undefined {
  const idioma = (voz: T) => voz.lang.toLowerCase().replace("_", "-");
  return (
    vozes.find((voz) => idioma(voz) === "pt-br") ?? vozes.find((voz) => idioma(voz).startsWith("pt"))
  );
}
