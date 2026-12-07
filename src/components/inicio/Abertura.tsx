import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, MessageCircle, Phone, Users } from "lucide-react";

import geracoes from "@/assets/ilustracoes/geracoes.webp";
import { BotaoOuvir } from "@/components/acessibilidade/BotaoOuvir";
import { MolduraPortal } from "@/components/comuns/MolduraPortal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const garantias = [
  { texto: "Não precisa de cadastro", icone: BadgeCheck },
  { texto: "Linguagem simples", icone: MessageCircle },
  { texto: "Para todas as idades", icone: Users },
];

/** Boas-vindas: o que é o portal e a chamada principal. */
export function Abertura() {
  return (
    <section id="secao-inicio" aria-labelledby="titulo-inicio" className="overflow-hidden bg-lilas-suave">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div className="animate-surgir">
          <p className="inline-flex items-center gap-2 rounded-full border-2 border-tinta bg-destaque px-4 py-1.5 font-display font-semibold text-destaque-foreground">
            <BadgeCheck aria-hidden="true" className="size-5" />
            Gratuito e sem cadastro
          </p>

          <h1 id="titulo-inicio" className="mt-5 text-4xl leading-[1.25] font-bold sm:text-5xl sm:leading-[1.25]">
            Seus direitos explicados de um <span className="marca-texto">jeito simples</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Seja bem-vinda, seja bem-vindo! O Portal Para Todos reúne informações sobre saúde,
            previdência, assistência social, educação e serviços públicos, em linguagem fácil,
            para pessoas de todas as idades.
          </p>

          <BotaoOuvir
            idAlvo="secao-inicio"
            titulo="Boas-vindas ao Portal Para Todos"
            className="mt-6"
          />

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link to="/informacoes/" className={cn(buttonVariants({ size: "grande" }))}>
              Conhecer meus direitos
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              to="/contatos/"
              className={cn(buttonVariants({ variant: "contorno", size: "grande" }))}
            >
              <Phone aria-hidden="true" />
              Ver telefones úteis
            </Link>
          </div>

          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {garantias.map(({ texto, icone: Icone }) => (
              <li key={texto} className="flex items-center gap-2 font-medium">
                <Icone aria-hidden="true" className="size-5 shrink-0 text-primary" />
                {texto}
              </li>
            ))}
          </ul>
        </div>

        <MolduraPortal
          src={geracoes}
          alt="Ilustração de uma família reunida: uma senhora de cabelos grisalhos segura um celular e sorri, enquanto a neta, um homem com documentos e uma criança acompanham a tela com ela."
          largura={800}
          altura={1000}
          prioridade
        />
      </div>
    </section>
  );
}
