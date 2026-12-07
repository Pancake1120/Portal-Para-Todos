import { Contrast, Keyboard, Type, Volume2, type LucideIcon } from "lucide-react";

export type RecursoAcessibilidade = { id: string; titulo: string; texto: string; icone: LucideIcon };

/** Recursos de acessibilidade apresentados ao visitante. */
export const recursosAcessibilidade: RecursoAcessibilidade[] = [
  {
    id: "tamanho-texto",
    titulo: "Letras maiores ou menores",
    texto: "Aumente ou diminua o tamanho do texto para ler com conforto.",
    icone: Type,
  },
  {
    id: "alto-contraste",
    titulo: "Cores da página",
    texto: "Escolha alto contraste ou um fundo creme, com menos brilho.",
    icone: Contrast,
  },
  {
    id: "leitura-voz",
    titulo: "Leitura em voz alta",
    texto: "Toque em Ouvir e escute cada parte, sem precisar ler.",
    icone: Volume2,
  },
  {
    id: "teclado",
    titulo: "Uso pelo teclado",
    texto: "Navegue por todo o portal sem precisar do mouse.",
    icone: Keyboard,
  },
];
