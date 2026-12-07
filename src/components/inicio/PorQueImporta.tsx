import { Quote } from "lucide-react";

import cidadania from "@/assets/ilustracoes/cidadania.webp";
import { MolduraPortal } from "@/components/comuns/MolduraPortal";
import { TituloSecao } from "@/components/comuns/TituloSecao";
import { citacaoConstituicao, motivos } from "@/data/inicio";

/** Por que o acesso à informação é importante. */
export function PorQueImporta() {
  return (
    <section id="secao-importancia" aria-labelledby="titulo-importancia" className="overflow-hidden bg-lilas-suave">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
        <MolduraPortal
          src={cidadania}
          alt="Ilustração de uma mulher com uma pasta de documentos, um homem em cadeira de rodas e uma senhora de bengala a caminho de um prédio de atendimento público com rampa de acesso."
          largura={800}
          altura={1000}
          className="order-last lg:order-first"
        />

        <div>
          <TituloSecao
            id="titulo-importancia"
            ouvir="secao-importancia"
            sobretitulo="Informação é um direito"
            titulo="Por que o acesso à informação é importante?"
            descricao="Quem conhece os próprios direitos sabe onde procurar atendimento, como pedir um benefício e como se proteger. Sem informação, fica mais difícil saber a quem pedir ajuda."
          />

          <ul className="mt-8 grid gap-4">
            {motivos.map(({ id, titulo, texto, icone: Icone }) => (
              <li key={id} className="flex gap-4 rounded-3xl bg-card p-5 shadow-suave">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-2xl border-2 border-tinta bg-destaque text-destaque-foreground"
                >
                  <Icone className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{titulo}</h3>
                  <p className="mt-1 text-muted-foreground">{texto}</p>
                </div>
              </li>
            ))}
          </ul>

          <figure className="mt-6 rounded-3xl bg-azul p-6 text-azul-foreground">
            <Quote aria-hidden="true" className="size-7" />
            <blockquote className="mt-2 font-display text-xl font-semibold">
              “{citacaoConstituicao.texto}”
            </blockquote>
            <figcaption className="mt-3">
              {citacaoConstituicao.referencia}. Fonte:{" "}
              <a
                href={citacaoConstituicao.fonte.url}
                className="py-2.5 font-semibold underline underline-offset-4"
              >
                {citacaoConstituicao.fonte.nome}
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
