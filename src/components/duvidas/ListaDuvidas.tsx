import { CircleHelp, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { BotaoOuvir } from "@/components/acessibilidade/BotaoOuvir";
import { buttonVariants } from "@/components/ui/button";
import { duvidas } from "@/data/duvidas";
import { cn } from "@/lib/utils";

/** Perguntas sempre abertas: nada fica escondido atrás de um clique. */
export function ListaDuvidas() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
      <ul className="flex flex-col gap-6">
        {duvidas.map((duvida) => (
          <li
            key={duvida.id}
            id={`duvida-${duvida.id}`}
            className="rounded-3xl border-2 border-tinta bg-card p-6 sm:p-8"
          >
            <h2 className="flex gap-3 text-2xl font-semibold">
              <CircleHelp aria-hidden="true" className="mt-1 size-7 shrink-0 text-primary" />
              <span className="min-w-0">{duvida.pergunta}</span>
            </h2>
            <p className="mt-4 text-lg">{duvida.resposta}</p>
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <BotaoOuvir idAlvo={`duvida-${duvida.id}`} titulo={duvida.pergunta} />
              {duvida.fonte ? (
                <p>
                  Fonte:{" "}
                  <a href={duvida.fonte.url} className="py-2.5 font-semibold underline underline-offset-4">
                    {duvida.fonte.nome}
                  </a>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      <section
        id="sem-resposta"
        aria-labelledby="titulo-sem-resposta"
        className="mt-10 rounded-3xl bg-lilas-suave p-6 sm:p-8"
      >
        <h2 id="titulo-sem-resposta" className="text-2xl font-semibold">
          Não achou sua dúvida?
        </h2>
        <p className="mt-3 text-lg">Fale com a equipe do portal. Vamos responder com calma e em palavras simples.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BotaoOuvir idAlvo="sem-resposta" titulo="Não achou sua dúvida?" />
          <Link to="/suporte/" className={cn(buttonVariants({ size: "grande" }))}>
            <MessageCircle aria-hidden="true" />
            Ir para o Suporte
          </Link>
        </div>
      </section>
    </div>
  );
}
