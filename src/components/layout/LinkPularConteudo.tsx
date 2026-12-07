/** Primeiro item da página para quem navega pelo teclado: leva direto ao conteúdo. */
export function LinkPularConteudo() {
  return (
    <a
      href="#conteudo"
      className="sr-only rounded-full border-2 border-tinta bg-destaque px-5 py-3 font-display font-semibold text-destaque-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
    >
      Pular para o conteúdo principal
    </a>
  );
}
