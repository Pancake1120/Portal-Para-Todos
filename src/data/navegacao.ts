import { BookOpen, CircleHelp, Home, LifeBuoy, Phone, type LucideIcon } from "lucide-react";

/** Páginas do portal, na ordem em que aparecem nos menus. */
export const itensNavegacao = [
  { to: "/", rotulo: "Início", icone: Home },
  { to: "/informacoes/", rotulo: "Informações", icone: BookOpen },
  { to: "/contatos/", rotulo: "Contatos", icone: Phone },
  { to: "/duvidas/", rotulo: "Dúvidas", icone: CircleHelp },
  { to: "/suporte/", rotulo: "Suporte", icone: LifeBuoy },
] as const satisfies ReadonlyArray<{ to: string; rotulo: string; icone: LucideIcon }>;
