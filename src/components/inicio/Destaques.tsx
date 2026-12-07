import { Headset, Info, Phone, Scale, Siren, type LucideIcon } from "lucide-react";

import { BotaoOuvir } from "@/components/acessibilidade/BotaoOuvir";
import { TituloSecao } from "@/components/comuns/TituloSecao";
import { buttonVariants } from "@/components/ui/button";
import { destaques, type TipoDestaque } from "@/data/destaques";
import { cn } from "@/lib/utils";

// Cada tipo tem cor, ícone e nome escrito: a cor nunca é a única pista.
const estilos: Record<TipoDestaque, { rotulo: string; icone: LucideIcon; cartao: string; etiqueta: string }> = {
  emergencia: {
    rotulo: "Emergência",
    icone: Siren,
    cartao: "bg-emergencia",
    etiqueta: "bg-emergencia-foreground text-card",
  },
  direito: {
    rotulo: "Seu direito",
    icone: Scale,
    cartao: "bg-lilas-suave",
    etiqueta: "bg-primary text-primary-foreground",
  },
  atendimento: {
    rotulo: "Atendimento",
    icone: Headset,
    cartao: "bg-azul",
    etiqueta: "bg-azul-foreground text-card",
  },
};

/** Informações importantes, cada uma com a fonte oficial. */
export function Destaques() {
  return (
    <section id="secao-destaques" aria-labelledby="titulo-destaques" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <TituloSecao
        id="titulo-destaques"
        ouvir="secao-destaques"
        sobretitulo="Vale a pena saber"
        titulo="Informações importantes para guardar"
        descricao="Cada informação mostra a fonte oficial de onde foi tirada."
      />

      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {destaques.map((destaque) => {
          const estilo = estilos[destaque.tipo];
          const Icone = estilo.icone;
          return (
            <li
              key={destaque.id}
              id={`destaque-${destaque.id}`}
              className={cn("flex flex-col items-start rounded-3xl p-6 sm:p-7", estilo.cartao)}
            >
              <p
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-display text-sm font-semibold",
                  estilo.etiqueta,
                )}
              >
                <Icone aria-hidden="true" className="size-4" />
                {estilo.rotulo}
              </p>
              <h3 className="mt-4 text-2xl font-semibold">{destaque.titulo}</h3>
              <p className="mt-3 flex-1">{destaque.texto}</p>
              <BotaoOuvir
                idAlvo={`destaque-${destaque.id}`}
                titulo={destaque.titulo}
                className="mt-5"
              />

              {destaque.telefone ? (
                <a
                  href={`tel:${destaque.telefone.numero}`}
                  className={cn(buttonVariants({ size: "grande" }), "mt-3 w-full sm:w-auto")}
                >
                  <Phone aria-hidden="true" />
                  {destaque.telefone.rotulo}
                </a>
              ) : null}

              <p className="mt-5">
                Fonte:{" "}
                <a
                  href={destaque.fonte.url}
                  className="py-2.5 font-semibold underline underline-offset-4"
                >
                  {destaque.fonte.nome}
                </a>
              </p>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex gap-4 rounded-3xl bg-amarelo p-6 text-amarelo-foreground">
        <Info aria-hidden="true" className="mt-0.5 size-7 shrink-0" />
        <p>
          <strong className="font-display">Importante:</strong> o Portal Para Todos é educativo.
          Para pedir um benefício ou um atendimento, use sempre os canais oficiais indicados em
          cada assunto.
        </p>
      </div>
    </section>
  );
}
