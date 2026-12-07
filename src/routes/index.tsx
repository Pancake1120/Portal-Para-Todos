import { createFileRoute } from "@tanstack/react-router";

import { Abertura } from "@/components/inicio/Abertura";
import { Atalhos } from "@/components/inicio/Atalhos";
import { Destaques } from "@/components/inicio/Destaques";
import { Finalidade } from "@/components/inicio/Finalidade";
import { PorQueImporta } from "@/components/inicio/PorQueImporta";
import { RecursosAcessibilidade } from "@/components/inicio/RecursosAcessibilidade";
import { metaPagina } from "@/lib/seo";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: metaPagina(
      "Portal Para Todos — seus direitos explicados de um jeito simples",
      "Informações sobre saúde, previdência, assistência social, educação e serviços públicos em linguagem fácil. Gratuito e sem cadastro.",
    ),
  }),
  component: Inicio,
});

function Inicio() {
  return (
    <>
      <Abertura />
      <Finalidade />
      <Atalhos />
      <Destaques />
      <PorQueImporta />
      <RecursosAcessibilidade />
    </>
  );
}
