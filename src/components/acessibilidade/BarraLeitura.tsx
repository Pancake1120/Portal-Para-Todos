import { Info, Volume2, X } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { useLeitura } from "@/lib/acessibilidade/ProvedorLeitura";
import { cn } from "@/lib/utils";

import { ControlesLeitura } from "./ControlesLeitura";

/** Barra fixa no pé da tela enquanto uma parte da página é lida em voz alta. */
export function BarraLeitura() {
  const { estado, tituloAtual, aviso, fecharAviso } = useLeitura();
  const ativa = estado !== "parado";
  const situacao = ativa
    ? `${estado === "lendo" ? "Lendo" : "Leitura pausada"}: ${tituloAtual ?? ""}`
    : "";

  return (
    <>
      {/* Sempre presente, para o leitor de tela avisar quando a leitura começa ou pausa. */}
      <p className="sr-only" aria-live="polite">
        {aviso ?? situacao}
      </p>

      {ativa || aviso ? (
        <>
          {/* Reserva espaço para a barra não cobrir o fim da página. */}
          <div aria-hidden="true" className="h-40 sm:h-24" />
          <section
            aria-label="Leitura em voz alta"
            className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-tinta bg-card text-card-foreground shadow-elevada"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              {aviso ? (
                <>
                  <p className="flex gap-3">
                    <Info aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
                    {aviso}
                  </p>
                  <button
                    type="button"
                    onClick={fecharAviso}
                    className={cn(buttonVariants({ variant: "contorno", size: "medio" }), "shrink-0")}
                  >
                    <X aria-hidden="true" />
                    Fechar aviso
                  </button>
                </>
              ) : (
                <>
                  <p className="flex min-w-0 items-center gap-3 font-display font-semibold">
                    <Volume2 aria-hidden="true" className="size-6 shrink-0 text-primary" />
                    <span className="min-w-0">{situacao}</span>
                  </p>
                  <ControlesLeitura className="shrink-0" />
                </>
              )}
            </div>
          </section>
        </>
      ) : null}
    </>
  );
}
