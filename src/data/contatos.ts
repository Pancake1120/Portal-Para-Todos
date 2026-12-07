import { fontes, type Fonte } from "./fontes";

export type GrupoContato = "emergencia" | "protecao" | "servicos";

export type Contato = {
  id: string;
  numero: string;
  nome: string;
  quandoUsar: string;
  horario: string;
  observacao?: string;
  grupo: GrupoContato;
  fonte: Fonte;
};

/** Telefones úteis, cada um conferido na fonte oficial indicada. */
export const contatos = [
  {
    id: "190",
    numero: "190",
    nome: "Polícia Militar",
    quandoUsar: "Crimes, violência acontecendo agora e situações de risco.",
    horario: "24 horas, todos os dias",
    grupo: "emergencia",
    fonte: fontes.numerosEmergencia,
  },
  {
    id: "192",
    numero: "192",
    nome: "SAMU",
    quandoUsar: "Urgências e emergências de saúde, como desmaio, falta de ar ou acidente com ferido.",
    horario: "24 horas, todos os dias. Ligação gratuita.",
    grupo: "emergencia",
    fonte: fontes.samu,
  },
  {
    id: "193",
    numero: "193",
    nome: "Corpo de Bombeiros",
    quandoUsar: "Incêndios, acidentes e resgates.",
    horario: "24 horas, todos os dias",
    grupo: "emergencia",
    fonte: fontes.numerosEmergencia,
  },
  {
    id: "100",
    numero: "100",
    nome: "Disque Direitos Humanos",
    quandoUsar:
      "Denunciar violência ou maus-tratos contra pessoa idosa, criança, adolescente, pessoa com deficiência e outros grupos. Pode ser anônimo.",
    horario: "24 horas, todos os dias. Ligação gratuita, de fixo ou celular.",
    grupo: "protecao",
    fonte: fontes.disque100,
  },
  {
    id: "180",
    numero: "180",
    nome: "Central de Atendimento à Mulher",
    quandoUsar: "Orientação e denúncia de violência contra a mulher.",
    horario: "24 horas, todos os dias. Ligação gratuita.",
    observacao: "Se a violência estiver acontecendo agora, ligue 190.",
    grupo: "protecao",
    fonte: fontes.ligue180,
  },
  {
    id: "135",
    numero: "135",
    nome: "INSS",
    quandoUsar: "Pedir benefícios, agendar atendimento e tirar dúvidas sobre aposentadoria e outros benefícios.",
    horario: "Segunda a sábado, das 7h às 22h (horário de Brasília). De telefone fixo, a ligação é gratuita.",
    grupo: "servicos",
    fonte: fontes.inss135,
  },
  {
    id: "136",
    numero: "136",
    nome: "Disque Saúde (SUS)",
    quandoUsar: "Informações sobre o SUS, reclamações, sugestões e elogios sobre o atendimento de saúde.",
    horario: "Segunda a sexta, das 8h às 20h. Sábado, das 8h às 18h.",
    grupo: "servicos",
    fonte: fontes.disqueSaude136,
  },
  {
    id: "121",
    numero: "121",
    nome: "Disque Social",
    quandoUsar: "Dúvidas sobre Bolsa Família, Cadastro Único e outros programas sociais.",
    horario: "Atendimento por pessoas de segunda a sexta, das 7h às 19h. Ligação gratuita.",
    grupo: "servicos",
    fonte: fontes.disqueSocial121,
  },
] as const satisfies readonly Contato[];

export type IdContato = (typeof contatos)[number]["id"];

export const gruposContato: { id: GrupoContato; titulo: string; descricao: string }[] = [
  {
    id: "emergencia",
    titulo: "Emergência",
    descricao: "Para quando há risco à vida ou à segurança. Ligue na hora.",
  },
  {
    id: "protecao",
    titulo: "Proteção e denúncia",
    descricao: "Para denunciar violência ou violação de direitos, mesmo sem dizer seu nome.",
  },
  {
    id: "servicos",
    titulo: "Serviços públicos",
    descricao: "Para tirar dúvidas e pedir atendimento de saúde, INSS e programas sociais.",
  },
];

export function buscarContato(id: IdContato): Contato {
  const contato = contatos.find((item) => item.id === id);
  if (!contato) throw new Error(`Contato ${id} não existe`);
  return contato;
}
