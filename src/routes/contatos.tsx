import { createFileRoute } from "@tanstack/react-router";

import telefones from "@/assets/ilustracoes/telefones.webp";
import { TopoPagina } from "@/components/comuns/TopoPagina";
import { ListaContatos } from "@/components/contatos/ListaContatos";
import { metaPagina } from "@/lib/seo";

const resumo =
  "Telefones de emergência e de serviços públicos, com a indicação de quando usar cada um.";

export const Route = createFileRoute("/contatos")({
  head: () => ({ meta: metaPagina("Contatos — Portal Para Todos", resumo) }),
  component: PaginaContatos,
});

function PaginaContatos() {
  return (
    <>
      <TopoPagina
        titulo="Contatos"
        resumo={`${resumo} Toque no botão para ligar direto do celular.`}
        imagem={telefones}
        alt="Ilustração de uma mulher falando ao celular, cercada por desenhos de ambulância, caminhão de bombeiros, escudo de proteção e hospital."
      />
      <ListaContatos />
    </>
  );
}
