import { fontes } from "./fontes";

/** Números nacionais de emergência, conferidos na fonte indicada. */
export const telefonesEmergencia = [
  { numero: "190", nome: "Polícia Militar", finalidade: "Crimes e situações de risco" },
  { numero: "192", nome: "SAMU", finalidade: "Urgências e emergências de saúde" },
  { numero: "193", nome: "Corpo de Bombeiros", finalidade: "Incêndios, acidentes e resgates" },
] as const;

export const fonteTelefonesEmergencia = fontes.numerosEmergencia;
