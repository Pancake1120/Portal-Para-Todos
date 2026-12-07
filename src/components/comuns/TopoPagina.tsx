import { BotaoOuvir } from "@/components/acessibilidade/BotaoOuvir";
import { MolduraPortal } from "@/components/comuns/MolduraPortal";

type Props = {
  titulo: string;
  resumo: string;
  imagem: string;
  alt: string;
  children?: React.ReactNode;
};

/** Abertura das páginas internas: título, resumo, botão Ouvir e ilustração. */
export function TopoPagina({ titulo, resumo, imagem, alt, children }: Props) {
  return (
    <section id="topo-pagina" aria-labelledby="titulo-pagina" className="overflow-hidden bg-lilas-suave">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-16">
        <div className="min-w-0">
          <h1 id="titulo-pagina" className="text-4xl font-bold sm:text-5xl">{titulo}</h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">{resumo}</p>
          <BotaoOuvir idAlvo="topo-pagina" titulo={titulo} className="mt-6" />
          {children}
        </div>
        <MolduraPortal src={imagem} alt={alt} largura={800} altura={1000} prioridade className="max-w-xs" />
      </div>
    </section>
  );
}
