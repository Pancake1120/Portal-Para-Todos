import { CheckCircle2, Info, Phone } from "lucide-react";

import { BotaoOuvir } from "@/components/acessibilidade/BotaoOuvir";
import { buttonVariants } from "@/components/ui/button";
import { buscarContato } from "@/data/contatos";
import { assuntos } from "@/data/informacoes";
import { cn } from "@/lib/utils";

/** Lista de assuntos para pular direto ao que interessa. */
export function IndiceAssuntos() {
  return (
    <nav aria-label="Assuntos desta página" className="mt-8">
      <p className="font-display font-semibold">Escolha um assunto:</p>
      <ul className="mt-3 flex flex-wrap gap-3">
        {assuntos.map(({ id, titulo, icone: Icone }) => (
          <li key={id}>
            <a href={`#assunto-${id}`} className={cn(buttonVariants({ variant: "contorno", size: "medio" }))}>
              <Icone aria-hidden="true" />
              {titulo}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Cada assunto explicado em poucas frases, com telefones e fontes oficiais. */
export function Biblioteca() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="flex flex-col gap-8">
        {assuntos.map((assunto) => {
          const Icone = assunto.icone;
          return (
            <section
              key={assunto.id}
              id={`assunto-${assunto.id}`}
              aria-labelledby={`titulo-assunto-${assunto.id}`}
              className="scroll-mt-24 rounded-3xl border-2 border-tinta bg-card p-6 sm:p-8"
            >
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-2xl bg-lilas-suave text-primary">
                  <Icone className="size-7" />
                </span>
                <h2 id={`titulo-assunto-${assunto.id}`} className="min-w-0 text-3xl font-bold">
                  {assunto.titulo}
                </h2>
              </div>
              <p className="mt-5 text-lg">{assunto.resumo}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {assunto.pontos.map((ponto) => (
                  <li key={ponto} className="flex gap-3">
                    <CheckCircle2 aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    <span>{ponto}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <BotaoOuvir idAlvo={`assunto-${assunto.id}`} titulo={assunto.titulo} />
                {assunto.telefones.map((idTelefone) => {
                  const contato = buscarContato(idTelefone);
                  return (
                    <a
                      key={idTelefone}
                      data-nao-ler
                      href={`tel:${contato.numero}`}
                      aria-label={`Ligar para ${contato.nome}: ${contato.numero}`}
                      className={cn(buttonVariants({ variant: "contorno", size: "medio" }))}
                    >
                      <Phone aria-hidden="true" />
                      Ligar {contato.numero}
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 border-t-2 border-border pt-4">
                <p className="font-semibold">Fontes oficiais:</p>
                <ul className="mt-1">
                  {assunto.fontes.map((fonte) => (
                    <li key={fonte.url}>
                      <a href={fonte.url} className="inline-block py-2.5 underline underline-offset-4">
                        {fonte.nome}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-8 flex gap-4 rounded-3xl bg-amarelo p-6 text-amarelo-foreground">
        <Info aria-hidden="true" className="mt-0.5 size-7 shrink-0" />
        <p>
          <strong className="font-display">Importante:</strong> o Portal Para Todos é educativo.
          Para pedir um benefício ou um atendimento, use sempre os canais oficiais.
        </p>
      </div>
    </div>
  );
}
