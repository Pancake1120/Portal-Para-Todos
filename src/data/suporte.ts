import { Contrast, Keyboard, Type, Volume2, type LucideIcon } from "lucide-react";

/** Canal de ajuda do próprio portal (não é serviço público). */
export const whatsappSuporte = {
  rotulo: "(98) 98540-8844",
  link: "https://wa.me/5598985408844",
};

export type Passo = { id: string; titulo: string; icone: LucideIcon; passos: string[] };

/** Como usar os recursos de acessibilidade, passo a passo. */
export const guiasUso: Passo[] = [
  {
    id: "letras",
    titulo: "Deixar as letras maiores",
    icone: Type,
    passos: [
      "Toque no botão verde Acessibilidade, no alto da página.",
      "Em Tamanho das letras, toque em Aumentar letras ou em Diminuir letras. Tamanho original volta ao normal.",
      "O tamanho escolhido fica valendo em todas as páginas.",
    ],
  },
  {
    id: "cores",
    titulo: "Mudar as cores da página",
    icone: Contrast,
    passos: [
      "Toque no botão Acessibilidade.",
      "Em Cores da página, escolha Alto contraste para cores mais fortes, ou Fundo creme para menos brilho.",
      "Para voltar ao normal, escolha Cores originais.",
    ],
  },
  {
    id: "ouvir",
    titulo: "Ouvir o conteúdo em voz alta",
    icone: Volume2,
    passos: [
      "Procure o botão verde Ouvir, que aparece em cada parte da página.",
      "Toque nele e o celular ou computador lê aquela parte em voz alta.",
      "Para parar, toque de novo no mesmo botão. Verifique se o volume do aparelho está ligado.",
    ],
  },
  {
    id: "teclado",
    titulo: "Usar só o teclado",
    icone: Keyboard,
    passos: [
      "Aperte a tecla Tab para ir de um botão ou link para o próximo.",
      "Aperte Enter para abrir o que estiver marcado.",
      "Na primeira vez que apertar Tab, aparece o atalho Pular para o conteúdo principal.",
    ],
  },
];
