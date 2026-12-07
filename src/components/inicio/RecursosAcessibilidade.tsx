import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { BotaoOuvir } from "@/components/acessibilidade/BotaoOuvir";
import { buttonVariants } from "@/components/ui/button";
import { recursosAcessibilidade } from "@/data/recursos-acessibilidade";
import { cn } from "@/lib/utils";

/** Apresentação dos recursos de acessibilidade do portal. */
export function RecursosAcessibilidade() {
  return (
    <section id="secao-acessibilidade" aria-labelledby="titulo-acessibilidade" className="px-4 py-14 sm:px-6 lg:py-20">
      <div className="foco-claro mx-auto max-w-6xl rounded-[2rem] bg-primary px-5 py-10 text-primary-foreground sm:px-10 lg:py-14">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2.5 font-display font-semibold">
            <span aria-hidden="true" className="h-2 w-8 rounded-full bg-destaque" />
            Acessibilidade
          </p>
          <h2 id="titulo-acessibilidade" className="mt-3 text-3xl font-bold sm:text-4xl">
            Um portal feito para todas as pessoas
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90">
            Você pode deixar o portal do seu jeito. Estes recursos ficam no botão Acessibilidade, no
            topo de todas as páginas.
          </p>
          <BotaoOuvir
            idAlvo="secao-acessibilidade"
            titulo="Um portal feito para todas as pessoas"
            className="mt-5"
          />
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recursosAcessibilidade.map(({ id, titulo, texto, icone: Icone }) => (
            <li key={id} className="rounded-3xl bg-card p-5 text-card-foreground">
              <span
                aria-hidden="true"
                className="flex size-12 items-center justify-center rounded-2xl border-2 border-tinta bg-destaque text-destaque-foreground"
              >
                <Icone className="size-6" />
              </span>
              <h3 className="mt-4 text-xl font-semibold">{titulo}</h3>
              <p className="mt-1 text-muted-foreground">{texto}</p>
            </li>
          ))}
        </ul>

        <Link
          to="/suporte/"
          className={cn(buttonVariants({ variant: "destaque", size: "grande" }), "mt-8 w-full sm:w-auto")}
        >
          Aprender a usar os recursos
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
