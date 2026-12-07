import { Pause, Play, Square } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { useLeitura } from "@/lib/acessibilidade/ProvedorLeitura";
import { cn } from "@/lib/utils";

/** Pausar, continuar e parar a leitura em andamento. Some quando nada está sendo lido. */
export function ControlesLeitura({ className }: { className?: string }) {
  const { estado, pausar, retomar, parar } = useLeitura();
  if (estado === "parado") return null;
  const lendo = estado === "lendo";

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {/* Um único botão que muda de nome: o foco do teclado não se perde. */}
      <button
        type="button"
        onClick={lendo ? pausar : retomar}
        className={cn(buttonVariants({ size: "medio" }))}
      >
        {lendo ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        {lendo ? "Pausar" : "Continuar"}
      </button>
      <button
        type="button"
        onClick={parar}
        className={cn(buttonVariants({ variant: "contorno", size: "medio" }))}
      >
        <Square aria-hidden="true" />
        Parar
      </button>
    </div>
  );
}
