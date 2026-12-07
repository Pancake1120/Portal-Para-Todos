import { Square, Volume2 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { useLeitura } from "@/lib/acessibilidade/ProvedorLeitura";
import { cn } from "@/lib/utils";

type Props = {
  /** id da parte da página que este botão lê. */
  idAlvo: string;
  /** Nome da parte, falado para quem usa leitor de tela. */
  titulo: string;
  className?: string;
};

/** Botão do alto-falante: lê em voz alta somente a parte da página indicada. */
export function BotaoOuvir({ idAlvo, titulo, className }: Props) {
  const { estado, idAtual, ler, parar } = useLeitura();
  const ativo = idAtual === idAlvo && estado !== "parado";

  return (
    <button
      type="button"
      data-nao-ler
      onClick={() => (ativo ? parar() : ler(idAlvo, titulo))}
      aria-label={ativo ? `Parar leitura: ${titulo}` : `Ouvir: ${titulo}`}
      className={cn(buttonVariants({ variant: "destaque", size: "medio" }), className)}
    >
      {ativo ? <Square aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
      {ativo ? "Parar leitura" : "Ouvir"}
    </button>
  );
}
