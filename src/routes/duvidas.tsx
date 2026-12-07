import { createFileRoute } from "@tanstack/react-router";

import duvidas from "@/assets/ilustracoes/duvidas.webp";
import { TopoPagina } from "@/components/comuns/TopoPagina";
import { ListaDuvidas } from "@/components/duvidas/ListaDuvidas";
import { metaPagina } from "@/lib/seo";

const resumo = "Respostas simples para as perguntas mais comuns sobre direitos e serviços públicos.";

export const Route = createFileRoute("/duvidas")({
  head: () => ({ meta: metaPagina("Dúvidas — Portal Para Todos", resumo) }),
  component: PaginaDuvidas,
});

function PaginaDuvidas() {
  return (
    <>
      <TopoPagina
        titulo="Dúvidas"
        resumo={`${resumo} Toque em Ouvir para escutar cada resposta.`}
        imagem={duvidas}
        alt="Ilustração de uma senhora de cabelos grisalhos tirando uma dúvida com uma atendente que usa cadeira de rodas, em uma mesa de atendimento."
      />
      <ListaDuvidas />
    </>
  );
}
