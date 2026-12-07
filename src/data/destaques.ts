import { fontes, type Fonte } from "./fontes";

export type TipoDestaque = "emergencia" | "direito" | "atendimento";

export type Destaque = {
  id: string;
  tipo: TipoDestaque;
  titulo: string;
  texto: string;
  fonte: Fonte;
  telefone?: { numero: string; rotulo: string };
};

/** Informações importantes mostradas na página inicial. Todas conferidas na fonte indicada. */
export const destaques: Destaque[] = [
  {
    id: "samu",
    tipo: "emergencia",
    titulo: "Emergência de saúde? Ligue 192",
    texto:
      "O SAMU atende urgências e emergências de saúde. A ligação é gratuita e o serviço funciona 24 horas por dia, todos os dias da semana.",
    fonte: fontes.samu,
    telefone: { numero: "192", rotulo: "Ligar para o SAMU: 192" },
  },
  {
    id: "saude-direito",
    tipo: "direito",
    titulo: "A saúde é um direito de todos",
    texto:
      "A Constituição Federal diz, no artigo 196, que a saúde é direito de todos e dever do Estado. É por isso que existe o SUS, o Sistema Único de Saúde.",
    fonte: fontes.constituicao,
  },
  {
    id: "inss-135",
    tipo: "atendimento",
    titulo: "INSS pelo telefone 135",
    texto:
      "A Central 135 atende de segunda a sábado, das 7h às 22h (horário de Brasília). Por ela é possível pedir benefícios, agendar atendimento e tirar dúvidas. De telefone fixo, a ligação é gratuita.",
    fonte: fontes.inss135,
    telefone: { numero: "135", rotulo: "Ligar para o INSS: 135" },
  },
  {
    id: "pessoa-idosa",
    tipo: "direito",
    titulo: "Pessoa idosa: 60 anos ou mais",
    texto:
      "O Estatuto da Pessoa Idosa (Lei nº 10.741, de 2003) protege os direitos de quem tem 60 anos ou mais, como o atendimento preferencial em órgãos públicos e privados.",
    fonte: fontes.estatutoPessoaIdosa,
  },
];
