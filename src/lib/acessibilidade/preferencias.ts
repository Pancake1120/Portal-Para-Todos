/** Regras das preferências de acessibilidade: tamanho do texto e cores da página. */

/** Tamanhos de texto disponíveis; 1 é o tamanho original. */
export const ESCALAS = [0.9, 1, 1.15, 1.3, 1.5] as const;
export const NIVEL_PADRAO = 1;
export const NIVEL_MAXIMO = ESCALAS.length - 1;

export const TEMAS = ["padrao", "contraste", "creme"] as const;
export type Tema = (typeof TEMAS)[number];

export type Preferencias = { nivelTexto: number; tema: Tema };

export const PREFERENCIAS_PADRAO: Preferencias = { nivelTexto: NIVEL_PADRAO, tema: "padrao" };

export const CHAVE_PREFERENCIAS = "portal-para-todos:acessibilidade";

export function aumentarNivel(nivel: number): number {
  return Math.min(nivel + 1, NIVEL_MAXIMO);
}

export function diminuirNivel(nivel: number): number {
  return Math.max(nivel - 1, 0);
}

export function escalaDoNivel(nivel: number): number {
  return ESCALAS[nivel] ?? 1;
}

/** Tamanho do texto em porcentagem, para mostrar ao visitante. */
export function porcentagemDoNivel(nivel: number): number {
  return Math.round(escalaDoNivel(nivel) * 100);
}

function ehTema(valor: unknown): valor is Tema {
  return typeof valor === "string" && (TEMAS as readonly string[]).includes(valor);
}

/** Lê o que foi salvo no aparelho; qualquer valor estranho volta ao padrão. */
export function lerPreferencias(salvo: string | null): Preferencias {
  if (!salvo) return PREFERENCIAS_PADRAO;
  try {
    const dados: unknown = JSON.parse(salvo);
    if (typeof dados !== "object" || dados === null) return PREFERENCIAS_PADRAO;
    const { nivelTexto, tema } = dados as Record<string, unknown>;
    const nivelValido =
      typeof nivelTexto === "number" &&
      Number.isInteger(nivelTexto) &&
      nivelTexto >= 0 &&
      nivelTexto <= NIVEL_MAXIMO;
    return {
      nivelTexto: nivelValido ? nivelTexto : NIVEL_PADRAO,
      tema: ehTema(tema) ? tema : "padrao",
    };
  } catch {
    return PREFERENCIAS_PADRAO;
  }
}

/** Aplica as preferências na página inteira. */
export function aplicarPreferencias(raiz: HTMLElement, preferencias: Preferencias): void {
  raiz.style.setProperty("--escala-texto", String(escalaDoNivel(preferencias.nivelTexto)));
  if (preferencias.tema === "padrao") raiz.removeAttribute("data-tema");
  else raiz.setAttribute("data-tema", preferencias.tema);
}

/**
 * Roda antes de a página aparecer, para quem já escolheu letras maiores ou outras cores
 * não ver a página "piscar" no formato original.
 */
export const scriptPreferencias = `(function(){try{var p=JSON.parse(localStorage.getItem(${JSON.stringify(
  CHAVE_PREFERENCIAS,
)})||"{}");var e=${JSON.stringify(ESCALAS)}[p.nivelTexto];var d=document.documentElement;if(e)d.style.setProperty("--escala-texto",e);if(${JSON.stringify(
  TEMAS.filter((tema) => tema !== "padrao"),
)}.indexOf(p.tema)>=0)d.setAttribute("data-tema",p.tema);}catch(e){}})();`;
