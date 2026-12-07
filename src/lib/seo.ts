/** Título, descrição e dados de compartilhamento de uma página. */
export function metaPagina(titulo: string, descricao: string) {
  return [
    { title: titulo },
    { name: "description", content: descricao },
    { property: "og:title", content: titulo },
    { property: "og:description", content: descricao },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ];
}
