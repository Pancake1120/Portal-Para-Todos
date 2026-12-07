import { Clock, Phone } from "lucide-react";

import { BotaoOuvir } from "@/components/acessibilidade/BotaoOuvir";
import { buttonVariants } from "@/components/ui/button";
import type { Contato } from "@/data/contatos";
import { cn } from "@/lib/utils";

type Props = { contato: Contato; idPrefixo: string; className?: string };

/** Um telefone útil: número grande, quando usar, horário, botão de ligar e fonte. */
export function CartaoTelefone({ contato, idPrefixo, className }: Props) {
  const id = `${idPrefixo}-${contato.id}`;
  return (
    <li id={id} className={cn("flex flex-col items-start rounded-3xl border-2 border-tinta bg-card p-6", className)}>
      <p className="font-display text-5xl font-bold text-primary">{contato.numero}</p>
      <h3 className="mt-2 text-2xl font-semibold">{contato.nome}</h3>
      <p className="mt-3"><strong>Quando ligar:</strong> {contato.quandoUsar}</p>
      <p className="mt-3 flex gap-2">
        <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
        <span><strong>Horário:</strong> {contato.horario}</span>
      </p>
      {contato.observacao ? (
        <p className="mt-3 rounded-2xl bg-amarelo px-4 py-3 font-semibold text-amarelo-foreground">
          {contato.observacao}
        </p>
      ) : null}
      <div className="mt-auto flex w-full flex-col gap-3 pt-5 sm:flex-row sm:flex-wrap">
        <a href={`tel:${contato.numero}`} className={cn(buttonVariants({ size: "grande" }), "w-full sm:w-auto")}>
          <Phone aria-hidden="true" />
          Ligar para {contato.numero}
        </a>
        <BotaoOuvir idAlvo={id} titulo={`${contato.nome}, ${contato.numero}`} />
      </div>
      <p className="mt-4">
        Fonte:{" "}
        <a href={contato.fonte.url} className="py-2.5 font-semibold underline underline-offset-4">
          {contato.fonte.nome}
        </a>
      </p>
    </li>
  );
}
