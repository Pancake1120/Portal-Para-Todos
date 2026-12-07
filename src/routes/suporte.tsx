import { createFileRoute } from "@tanstack/react-router";

import suporte from "@/assets/ilustracoes/suporte.webp";
import { TopoPagina } from "@/components/comuns/TopoPagina";
import { ConteudoSuporte } from "@/components/suporte/ConteudoSuporte";
import { metaPagina } from "@/lib/seo";

const resumo =
  "Ajuda para usar o portal: letras maiores, cores da página, leitura em voz alta e contato pelo WhatsApp.";

export const Route = createFileRoute("/suporte")({
  head: () => ({ meta: metaPagina("Suporte — Portal Para Todos", resumo) }),
  component: PaginaSuporte,
});

function PaginaSuporte() {
  return (
    <>
      <TopoPagina
        titulo="Suporte"
        resumo={resumo}
        imagem={suporte}
        alt="Ilustração de um jovem sentado no sofá ao lado de um senhor sorridente, ajudando-o a usar o celular."
      />
      <ConteudoSuporte />
    </>
  );
}
