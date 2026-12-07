import {
  Compass,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

import biblioteca from "@/assets/ilustracoes/biblioteca.webp";
import duvidas from "@/assets/ilustracoes/duvidas.webp";
import suporte from "@/assets/ilustracoes/suporte.webp";
import telefones from "@/assets/ilustracoes/telefones.webp";

import { fontes } from "./fontes";

type Topico = { id: string; titulo: string; texto: string; icone: LucideIcon };

/** Para que serve o portal. */
export const finalidades: Topico[] = [
  {
    id: "explicar",
    titulo: "Explicar",
    texto:
      "Mostramos, com palavras simples, o que são os seus direitos e como eles funcionam no dia a dia.",
    icone: Lightbulb,
  },
  {
    id: "orientar",
    titulo: "Orientar",
    texto:
      "Indicamos onde procurar atendimento e quais telefones e serviços públicos usar em cada situação.",
    icone: Compass,
  },
  {
    id: "incluir",
    titulo: "Incluir",
    texto:
      "O portal foi pensado também para quem tem pouca prática com celular ou computador.",
    icone: HeartHandshake,
  },
];

/** Atalhos ilustrados para as outras páginas. */
export const atalhos = [
  {
    to: "/informacoes/",
    titulo: "Informações",
    texto: "Entenda seus direitos: saúde, INSS, benefícios sociais, documentos e muito mais.",
    acao: "Abrir Informações",
    imagem: biblioteca,
    alt: "Ilustração de um senhor de bigode branco lendo um folheto com uma lupa, ao lado de uma pilha de documentos e de uma carteira de identidade.",
  },
  {
    to: "/contatos/",
    titulo: "Contatos",
    texto: "Telefones de emergência e de serviços públicos reunidos em um só lugar.",
    acao: "Abrir Contatos",
    imagem: telefones,
    alt: "Ilustração de uma mulher falando ao celular, cercada por desenhos de ambulância, caminhão de bombeiros, escudo de proteção e hospital.",
  },
  {
    to: "/duvidas/",
    titulo: "Dúvidas",
    texto: "Respostas simples para as perguntas mais comuns.",
    acao: "Abrir Dúvidas",
    imagem: duvidas,
    alt: "Ilustração de uma senhora de cabelos grisalhos tirando uma dúvida com uma atendente que usa cadeira de rodas, em uma mesa de atendimento.",
  },
  {
    to: "/suporte/",
    titulo: "Suporte",
    texto: "Ajuda para usar o portal: letras maiores, leitura em voz alta e contraste.",
    acao: "Abrir Suporte",
    imagem: suporte,
    alt: "Ilustração de um jovem sentado no sofá ao lado de um senhor sorridente, ajudando-o a usar o celular.",
  },
] as const;

/** Por que o acesso à informação é importante. */
export const motivos: Topico[] = [
  {
    id: "autonomia",
    titulo: "Autonomia",
    texto: "Com informação clara, você resolve suas questões com mais independência.",
    icone: UserCheck,
  },
  {
    id: "protecao",
    titulo: "Proteção",
    texto: "Informação confiável ajuda a reconhecer golpes e notícias falsas.",
    icone: ShieldCheck,
  },
  {
    id: "cidadania",
    titulo: "Cidadania",
    texto: "Conhecer os direitos é o primeiro passo para poder exercê-los.",
    icone: Sparkles,
  },
];

/** Trecho literal da Constituição Federal, artigo 5º, inciso XIV. */
export const citacaoConstituicao = {
  texto: "É assegurado a todos o acesso à informação.",
  referencia: "Constituição Federal, artigo 5º, inciso XIV (trecho)",
  fonte: fontes.constituicao,
};
