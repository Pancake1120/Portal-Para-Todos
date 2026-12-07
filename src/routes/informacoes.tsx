import { createFileRoute } from "@tanstack/react-router";

import biblioteca from "@/assets/ilustracoes/biblioteca.webp";
import { TopoPagina } from "@/components/comuns/TopoPagina";
import { Biblioteca, IndiceAssuntos } from "@/components/informacoes/Biblioteca";
import { metaPagina } from "@/lib/seo";

const resumo =
  "A biblioteca do portal: explicações simples sobre saúde, previdência, assistência social, documentos e outros direitos.";

export const Route = createFileRoute("/informacoes")({
  head: () => ({ meta: metaPagina("Informações — Portal Para Todos", resumo) }),
  component: PaginaInformacoes,
});

function PaginaInformacoes() {
  return (
    <>
      <TopoPagina
        titulo="Informações"
        resumo="Explicações simples sobre seus direitos. Cada assunto mostra a fonte oficial de onde a informação foi tirada."
        imagem={biblioteca}
        alt="Ilustração de um senhor de bigode branco lendo um folheto com uma lupa, ao lado de uma pilha de documentos e de uma carteira de identidade."
      >
        <IndiceAssuntos />
      </TopoPagina>
      <Biblioteca />
    </>
  );
}
