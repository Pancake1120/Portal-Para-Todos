import {
  AArrowDown,
  AArrowUp,
  Accessibility,
  Check,
  ChevronDown,
  RotateCcw,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { useAcessibilidade } from "@/lib/acessibilidade/ProvedorAcessibilidade";
import { NIVEL_MAXIMO, porcentagemDoNivel, type Tema } from "@/lib/acessibilidade/preferencias";
import { cn } from "@/lib/utils";

import { BotaoOuvir } from "./BotaoOuvir";
import { ControlesLeitura } from "./ControlesLeitura";

// As amostras mostram as cores de cada opção, por isso não usam as cores do tema atual.
const temas: { id: Tema; nome: string; descricao: string; amostra: string }[] = [
  {
    id: "padrao",
    nome: "Cores originais",
    descricao: "Roxo e lilás sobre fundo claro.",
    amostra: "linear-gradient(90deg, oklch(0.985 0.008 305) 50%, oklch(0.43 0.21 295) 50%)",
  },
  {
    id: "contraste",
    nome: "Alto contraste",
    descricao: "Fundo preto com letras claras.",
    amostra: "linear-gradient(90deg, oklch(0 0 0) 50%, oklch(0.93 0.19 100) 50%)",
  },
  {
    id: "creme",
    nome: "Fundo creme",
    descricao: "Fundo amarelado, com menos brilho.",
    amostra: "linear-gradient(90deg, oklch(0.965 0.028 90) 50%, oklch(0.43 0.21 295) 50%)",
  },
];

const estiloGrupo = "min-w-0 rounded-3xl border border-border p-5";

/** Faixa no topo de todas as páginas, com o menu de acessibilidade. */
export function BarraAcessibilidade() {
  const [aberto, setAberto] = useState(false);
  const idPainel = useId();
  const idExplicacao = useId();
  const botaoAbrir = useRef<HTMLButtonElement>(null);
  const {
    nivelTexto,
    tema,
    aumentarTexto,
    diminuirTexto,
    restaurarTexto,
    definirTema,
    restaurarTudo,
  } = useAcessibilidade();

  const fechar = () => {
    setAberto(false);
    botaoAbrir.current?.focus();
  };

  // Esc fecha o menu e devolve o foco ao botão que o abriu.
  useEffect(() => {
    if (!aberto) return undefined;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setAberto(false);
        botaoAbrir.current?.focus();
      }
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  const noMinimo = nivelTexto === 0;
  const noMaximo = nivelTexto === NIVEL_MAXIMO;

  return (
    <div>
      <div className="foco-claro bg-tinta text-tinta-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2 sm:px-6">
          <p className="hidden sm:block">Ajuste as letras, as cores e ouça o conteúdo.</p>
          <button
            ref={botaoAbrir}
            type="button"
            aria-expanded={aberto}
            aria-controls={idPainel}
            onClick={() => setAberto((valor) => !valor)}
            className={cn(buttonVariants({ variant: "destaque", size: "medio" }), "ml-auto px-4")}
          >
            <Accessibility aria-hidden="true" />
            Acessibilidade
            <ChevronDown
              aria-hidden="true"
              className={cn("hidden transition-transform sm:block", aberto && "rotate-180")}
            />
          </button>
        </div>
      </div>

      <section
        id={idPainel}
        aria-label="Opções de acessibilidade"
        hidden={!aberto}
        className="border-b-2 border-tinta bg-card text-card-foreground"
      >
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className={estiloGrupo}>
              <h2 className="text-xl font-semibold">Tamanho das letras</h2>
              <p className="mt-1 text-muted-foreground" aria-live="polite">
                Tamanho atual: {porcentagemDoNivel(nivelTexto)}%
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={aumentarTexto}
                  aria-disabled={noMaximo}
                  className={cn(
                    buttonVariants({ size: "medio" }),
                    "justify-start",
                    noMaximo && "opacity-60",
                  )}
                >
                  <AArrowUp aria-hidden="true" />
                  Aumentar letras
                </button>
                <button
                  type="button"
                  onClick={diminuirTexto}
                  aria-disabled={noMinimo}
                  className={cn(
                    buttonVariants({ size: "medio" }),
                    "justify-start",
                    noMinimo && "opacity-60",
                  )}
                >
                  <AArrowDown aria-hidden="true" />
                  Diminuir letras
                </button>
                <button
                  type="button"
                  onClick={restaurarTexto}
                  className={cn(buttonVariants({ variant: "contorno", size: "medio" }), "justify-start")}
                >
                  <RotateCcw aria-hidden="true" />
                  Tamanho original
                </button>
              </div>
            </div>

            <div className={estiloGrupo}>
              <h2 className="text-xl font-semibold">Cores da página</h2>
              <p className="mt-1 text-muted-foreground">Escolha a opção mais confortável.</p>
              <div className="mt-4 flex flex-col gap-2">
                {temas.map((opcao) => {
                  const escolhido = tema === opcao.id;
                  return (
                    <button
                      key={opcao.id}
                      type="button"
                      aria-pressed={escolhido}
                      onClick={() => definirTema(opcao.id)}
                      className={cn(
                        "flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-2 text-left transition-colors hover:bg-secondary",
                        escolhido ? "border-primary bg-secondary" : "border-border",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="size-9 shrink-0 rounded-full border-2 border-foreground"
                        style={{ background: opcao.amostra }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-display font-semibold">{opcao.nome}</span>
                        <span className="block text-sm text-muted-foreground">{opcao.descricao}</span>
                      </span>
                      {escolhido ? (
                        <span className="flex items-center gap-1 text-sm font-semibold text-primary">
                          <Check aria-hidden="true" className="size-5" />
                          Em uso
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={estiloGrupo}>
              <h2 className="text-xl font-semibold">Leitura em voz alta</h2>
              <p id={idExplicacao} className="mt-1 text-muted-foreground">
                Para ouvir o conteúdo, toque no botão verde com o desenho de um alto-falante e a
                palavra Ouvir. Ele aparece em cada parte da página e lê somente aquela parte.
              </p>
              <BotaoOuvir
                idAlvo={idExplicacao}
                titulo="Como funciona a leitura em voz alta"
                className="mt-4"
              />
              <ControlesLeitura className="mt-3" />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={restaurarTudo}
              className={cn(buttonVariants({ variant: "contorno", size: "medio" }))}
            >
              <RotateCcw aria-hidden="true" />
              Voltar tudo ao original
            </button>
            <button
              type="button"
              onClick={fechar}
              className={cn(buttonVariants({ variant: "contorno", size: "medio" }))}
            >
              <X aria-hidden="true" />
              Fechar
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
