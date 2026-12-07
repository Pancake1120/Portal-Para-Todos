import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { TituloSecao } from "@/components/comuns/TituloSecao";
import { atalhos } from "@/data/inicio";

/** Atalhos ilustrados para as outras páginas. */
export function Atalhos() {
  return (
    <section id="secao-atalhos" aria-labelledby="titulo-atalhos" className="bg-lilas-suave">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <TituloSecao
          id="titulo-atalhos"
          ouvir="secao-atalhos"
          sobretitulo="Páginas do portal"
          titulo="Por onde você quer começar?"
          descricao="Toque em um dos cartões para abrir a página."
        />

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {atalhos.map((atalho) => (
            <li key={atalho.to}>
              <Link
                to={atalho.to}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-border bg-card shadow-suave transition duration-200 hover:-translate-y-1 hover:border-primary"
              >
                <img
                  src={atalho.imagem}
                  alt={atalho.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="aspect-[4/3] w-full bg-ilustracao object-cover"
                />
                <span className="flex flex-1 flex-col p-5">
                  <span data-pausa className="font-display text-xl font-semibold">{atalho.titulo}</span>
                  <span data-pausa className="mt-2 flex-1 text-muted-foreground">{atalho.texto}</span>
                  <span className="mt-5 inline-flex items-center gap-2 font-display font-semibold text-primary underline underline-offset-4">
                    {atalho.acao}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
