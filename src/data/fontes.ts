/**
 * Fontes oficiais usadas no portal. Toda informação oficial (lei, telefone, horário)
 * precisa apontar para uma destas fontes; o que não foi conferido não entra no site.
 */
export type Fonte = { nome: string; url: string };

export const fontes = {
  samu: {
    nome: "Ministério da Saúde",
    url: "https://www.gov.br/saude/pt-br/composicao/saes/samu-192",
  },
  constituicao: {
    nome: "Constituição Federal (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
  },
  inss135: {
    nome: "INSS",
    url: "https://www.gov.br/inss/pt-br/canais_atendimento/central-135",
  },
  estatutoPessoaIdosa: {
    nome: "Lei nº 10.741/2003 (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741compilado.htm",
  },
  numerosEmergencia: {
    nome: "Ministério das Comunicações",
    url: "https://www.gov.br/mcom/pt-br/noticias/2026/setembro/emergencia-voce-sabe-para-quem-ligar-quando-precisa-de-ajuda",
  },
  disque100: {
    nome: "Ministério dos Direitos Humanos e da Cidadania",
    url: "https://www.gov.br/mdh/pt-br/assuntos/noticias/2026/defeso-eleitoral/julho/saiba-quando-e-como-acionar-o-disque-100",
  },
  ligue180: {
    nome: "Ministério das Mulheres",
    url: "https://www.gov.br/mulheres/pt-br/ligue180",
  },
  disqueSaude136: {
    nome: "Ministério da Saúde: Disque Saúde 136",
    url: "https://www.gov.br/saude/pt-br/canais-de-atendimento",
  },
  disqueSocial121: {
    nome: "Ministério do Desenvolvimento e Assistência Social (MDS)",
    url: "https://www.gov.br/mds/pt-br/canais_atendimento/disque-social-121",
  },
  disqueSocial121Idoso: {
    nome: "MDS: Carteira da Pessoa Idosa pelo 121",
    url: "https://www.gov.br/mds/pt-br/noticias-e-conteudos/Noticias/2025/fala-mds-disque-social-garante-contato-direto-entre-cidadaos-e-o-mds",
  },
} as const satisfies Record<string, Fonte>;
