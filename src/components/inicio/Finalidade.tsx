import { TituloSecao } from "@/components/comuns/TituloSecao";
import { finalidades } from "@/data/inicio";

const coresIcone = [
  "bg-lilas text-secondary-foreground",
  "bg-amarelo text-amarelo-foreground",
  "bg-azul text-azul-foreground",
];

/** Para que serve o portal. */
export function Finalidade() {
  return (
    <section id="secao-finalidade" aria-labelledby="titulo-finalidade" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <TituloSecao
        id="titulo-finalidade"
        ouvir="secao-finalidade"
        sobretitulo="Sobre o portal"
        titulo="Para que serve o Portal Para Todos?"
        descricao="Muitas informações importantes estão espalhadas e escritas de um jeito difícil. Aqui, elas ficam reunidas e fáceis de entender."
      />

      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {finalidades.map(({ id, titulo, texto, icone: Icone }, indice) => (
          <li key={id} className="rounded-3xl border border-border bg-card p-6 shadow-suave">
            <span
              aria-hidden="true"
              className={`flex size-14 items-center justify-center rounded-2xl ${coresIcone[indice % coresIcone.length] ?? ""}`}
            >
              <Icone className="size-7" />
            </span>
            <h3 className="mt-5 text-xl font-semibold">{titulo}</h3>
            <p className="mt-2 text-muted-foreground">{texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
