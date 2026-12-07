import { HeartPulse, Landmark, ShieldAlert, UserRound, Users, type LucideIcon } from "lucide-react";

import type { IdContato } from "./contatos";
import { fontes, type Fonte } from "./fontes";

export type Assunto = {
  id: string;
  titulo: string;
  icone: LucideIcon;
  resumo: string;
  pontos: string[];
  telefones: IdContato[];
  fontes: Fonte[];
};

/** Biblioteca do portal: cada assunto explicado em poucas frases, com as fontes oficiais. */
export const assuntos: Assunto[] = [
  {
    id: "saude",
    titulo: "Saúde e SUS",
    icone: HeartPulse,
    resumo:
      "A Constituição Federal diz, no artigo 196, que a saúde é direito de todos e dever do Estado. Por isso existe o SUS, o Sistema Único de Saúde.",
    pontos: [
      "Em uma urgência ou emergência de saúde, ligue 192 para o SAMU. A ligação é gratuita e funciona 24 horas.",
      "Para informações sobre o SUS, ou para reclamar, sugerir ou elogiar um atendimento, ligue 136, o Disque Saúde.",
    ],
    telefones: ["192", "136"],
    fontes: [fontes.constituicao, fontes.samu, fontes.disqueSaude136],
  },
  {
    id: "inss",
    titulo: "INSS e aposentadoria",
    icone: Landmark,
    resumo:
      "O INSS cuida da aposentadoria e de outros benefícios da Previdência. Muita coisa pode ser resolvida pelo telefone, sem sair de casa.",
    pontos: [
      "Pela Central 135 é possível pedir benefícios, agendar atendimento e tirar dúvidas.",
      "A Central 135 atende de segunda a sábado, das 7h às 22h (horário de Brasília).",
      "De telefone fixo, a ligação para o 135 é gratuita.",
    ],
    telefones: ["135"],
    fontes: [fontes.inss135],
  },
  {
    id: "assistencia-social",
    titulo: "Assistência social",
    icone: Users,
    resumo:
      "Programas como o Bolsa Família usam o Cadastro Único, que reúne as informações das famílias de baixa renda.",
    pontos: [
      "Pelo Disque Social 121 você pode consultar a situação do Bolsa Família e tirar dúvidas sobre o Cadastro Único.",
      "O atendimento por pessoas funciona de segunda a sexta, das 7h às 19h. A ligação é gratuita.",
    ],
    telefones: ["121"],
    fontes: [fontes.disqueSocial121],
  },
  {
    id: "pessoa-idosa",
    titulo: "Pessoa idosa",
    icone: UserRound,
    resumo:
      "O Estatuto da Pessoa Idosa (Lei nº 10.741, de 2003) protege os direitos de quem tem 60 anos ou mais.",
    pontos: [
      "A pessoa idosa tem direito a atendimento preferencial em órgãos públicos e privados.",
      "Quem está inscrito no Cadastro Único pode pedir a Carteira da Pessoa Idosa, que dá acesso a passagens de ônibus gratuitas ou com desconto. Informações pelo 121.",
      "Maus-tratos, abandono ou violência contra a pessoa idosa podem ser denunciados pelo Disque 100.",
    ],
    telefones: ["121", "100"],
    fontes: [fontes.estatutoPessoaIdosa, fontes.disqueSocial121Idoso, fontes.disque100],
  },
  {
    id: "protecao",
    titulo: "Proteção contra a violência",
    icone: ShieldAlert,
    resumo:
      "Ninguém precisa enfrentar a violência sozinho. Existem canais gratuitos, que funcionam 24 horas e aceitam denúncia sem dizer o nome.",
    pontos: [
      "Disque 100: denúncias de violação de direitos humanos, como contra crianças, pessoas idosas e pessoas com deficiência.",
      "Ligue 180: orientação e denúncia de violência contra a mulher.",
      "Se a violência estiver acontecendo agora, ligue 190, a Polícia Militar.",
    ],
    telefones: ["100", "180", "190"],
    fontes: [fontes.disque100, fontes.ligue180, fontes.numerosEmergencia],
  },
];
