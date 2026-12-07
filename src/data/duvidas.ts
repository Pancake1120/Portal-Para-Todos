import { fontes, type Fonte } from "./fontes";

export type Duvida = { id: string; pergunta: string; resposta: string; fonte?: Fonte };

/** Perguntas comuns com respostas curtas. Respostas com fato oficial trazem a fonte. */
export const duvidas: Duvida[] = [
  {
    id: "portal-pago",
    pergunta: "Preciso pagar ou fazer cadastro para usar o portal?",
    resposta: "Não. O Portal Para Todos é gratuito e não pede cadastro, senha nem dados pessoais.",
  },
  {
    id: "portal-pede-beneficio",
    pergunta: "Consigo pedir um benefício por aqui?",
    resposta:
      "Não. O portal é educativo: ele explica seus direitos e mostra os canais oficiais. Para pedir um benefício, use o canal oficial do órgão, como o 135 do INSS.",
  },
  {
    id: "emergencia-saude",
    pergunta: "Para qual número ligo em uma emergência de saúde?",
    resposta: "Ligue 192, o SAMU. A ligação é gratuita e o serviço funciona 24 horas por dia, todos os dias.",
    fonte: fontes.samu,
  },
  {
    id: "inss-telefone",
    pergunta: "Como falo com o INSS sem sair de casa?",
    resposta:
      "Ligue 135. A central atende de segunda a sábado, das 7h às 22h (horário de Brasília). De telefone fixo, a ligação é gratuita.",
    fonte: fontes.inss135,
  },
  {
    id: "bolsa-familia",
    pergunta: "Onde tiro dúvidas sobre o Bolsa Família e o Cadastro Único?",
    resposta:
      "No Disque Social 121. O atendimento por pessoas é de segunda a sexta, das 7h às 19h, e a ligação é gratuita.",
    fonte: fontes.disqueSocial121,
  },
  {
    id: "idade-pessoa-idosa",
    pergunta: "A partir de que idade a lei considera a pessoa idosa?",
    resposta:
      "A partir de 60 anos. O Estatuto da Pessoa Idosa (Lei nº 10.741, de 2003) garante, por exemplo, atendimento preferencial em órgãos públicos e privados.",
    fonte: fontes.estatutoPessoaIdosa,
  },
  {
    id: "denuncia-anonima",
    pergunta: "Posso denunciar maus-tratos sem dizer meu nome?",
    resposta:
      "Sim. O Disque 100 recebe denúncias de violação de direitos humanos e aceita denúncia anônima. É gratuito e funciona 24 horas.",
    fonte: fontes.disque100,
  },
  {
    id: "golpe",
    pergunta: "Recebi uma mensagem pedindo meus dados para liberar um benefício. O que faço?",
    resposta:
      "Não responda e não clique em links. Desconfie de quem pede senha, código ou pagamento. Confirme sempre pelo telefone ou site oficial do órgão, que você encontra na página Contatos.",
  },
];
