import { Info } from "lucide-react";

import { CartaoTelefone } from "@/components/comuns/CartaoTelefone";
import { TituloSecao } from "@/components/comuns/TituloSecao";
import { contatos, gruposContato } from "@/data/contatos";

/** Telefones agrupados por situação. */
export function ListaContatos() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      {gruposContato.map((grupo) => (
        <section
          key={grupo.id}
          id={`grupo-${grupo.id}`}
          aria-labelledby={`titulo-grupo-${grupo.id}`}
          className="mb-16 last:mb-0"
        >
          <TituloSecao
            id={`titulo-grupo-${grupo.id}`}
            titulo={grupo.titulo}
            descricao={grupo.descricao}
            ouvir={`grupo-${grupo.id}`}
          />
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {contatos
              .filter((contato) => contato.grupo === grupo.id)
              .map((contato) => (
                <CartaoTelefone key={contato.id} contato={contato} idPrefixo="contato" />
              ))}
          </ul>
        </section>
      ))}

      <div className="flex gap-4 rounded-3xl bg-amarelo p-6 text-amarelo-foreground">
        <Info aria-hidden="true" className="mt-0.5 size-7 shrink-0" />
        <p>
          <strong className="font-display">Dica:</strong> anote os números de emergência em um
          papel perto do telefone. Em uma emergência, mantenha a calma, diga o endereço com um ponto
          de referência e explique o que está acontecendo.
        </p>
      </div>
    </div>
  );
}
