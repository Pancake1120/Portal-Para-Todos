import { MessageCircle } from "lucide-react";

import { BotaoOuvir } from "@/components/acessibilidade/BotaoOuvir";
import { TituloSecao } from "@/components/comuns/TituloSecao";
import { buttonVariants } from "@/components/ui/button";
import { guiasUso, whatsappSuporte } from "@/data/suporte";
import { cn } from "@/lib/utils";

/** Passo a passo dos recursos e o contato de ajuda do portal. */
export function ConteudoSuporte() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <section id="secao-guias" aria-labelledby="titulo-guias">
        <TituloSecao
          id="titulo-guias"
          ouvir="secao-guias"
          sobretitulo="Passo a passo"
          titulo="Como usar o portal"
          descricao="Escolha o que você quer fazer e siga os passos com calma."
        />
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {guiasUso.map(({ id, titulo, icone: Icone, passos }) => (
            <li key={id} id={`guia-${id}`} className="flex flex-col items-start rounded-3xl border-2 border-tinta bg-card p-6">
              <h3 className="flex items-center gap-3 text-2xl font-semibold">
                <Icone aria-hidden="true" className="size-7 shrink-0 text-primary" />
                <span className="min-w-0">{titulo}</span>
              </h3>
              <ol className="mt-4 flex flex-1 flex-col gap-3">
                {passos.map((passo, indice) => (
                  <li key={passo} className="flex gap-3">
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-display font-semibold text-primary-foreground">
                      {indice + 1}
                    </span>
                    <span className="min-w-0 pt-0.5">
                      <span className="sr-only">Passo {indice + 1}: </span>
                      {passo}
                    </span>
                  </li>
                ))}
              </ol>
              <BotaoOuvir idAlvo={`guia-${id}`} titulo={titulo} className="mt-5" />
            </li>
          ))}
        </ul>
      </section>

      <section
        id="secao-ajuda"
        aria-labelledby="titulo-ajuda"
        className="mt-16 rounded-3xl bg-lilas-suave p-6 sm:p-10"
      >
        <TituloSecao
          id="titulo-ajuda"
          sobretitulo="Fale com a gente"
          titulo="Precisa de ajuda?"
          descricao={`Mande uma mensagem pelo WhatsApp para a equipe do portal: ${whatsappSuporte.rotulo}. Conte o que aconteceu e em qual página você estava.`}
        />
        <p className="mt-4 max-w-2xl">
          Este é o contato do Portal Para Todos, não de um órgão público. Para pedir benefícios ou
          atendimento, use os telefones da página Contatos.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BotaoOuvir idAlvo="secao-ajuda" titulo="Precisa de ajuda?" />
          <a
            href={whatsappSuporte.link}
            data-nao-ler
            className={cn(buttonVariants({ size: "grande" }))}
          >
            <MessageCircle aria-hidden="true" />
            Conversar no WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
