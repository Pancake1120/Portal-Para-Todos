import { BotaoOuvir } from "@/components/acessibilidade/BotaoOuvir";
import { cn } from "@/lib/utils";

type Props = {
  /** id do título, usado pelo aria-labelledby da seção. */
  id: string;
  sobretitulo?: string;
  titulo: string;
  descricao?: string;
  /** id da parte da página que o botão Ouvir deve ler. */
  ouvir?: string;
  className?: string;
};

/** Cabeçalho padrão das seções: assunto, título e uma frase de apoio. */
export function TituloSecao({ id, sobretitulo, titulo, descricao, ouvir, className }: Props) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {sobretitulo ? (
        <p className="flex items-center gap-2.5 font-display font-semibold text-primary">
          <span aria-hidden="true" className="h-2 w-8 rounded-full border border-tinta bg-destaque" />
          {sobretitulo}
        </p>
      ) : null}
      <h2 id={id} className="mt-3 text-3xl font-bold sm:text-4xl">
        {titulo}
      </h2>
      {descricao ? <p className="mt-4 text-lg text-muted-foreground">{descricao}</p> : null}
      {ouvir ? <BotaoOuvir idAlvo={ouvir} titulo={titulo} className="mt-5" /> : null}
    </div>
  );
}
