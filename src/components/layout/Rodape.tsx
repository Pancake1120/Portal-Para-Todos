import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { fonteTelefonesEmergencia, telefonesEmergencia } from "@/data/emergencia";
import { itensNavegacao } from "@/data/navegacao";

import { Logo } from "./Logo";

const estiloLink =
  "inline-flex min-h-11 items-center gap-2 underline decoration-tinta-foreground/40 underline-offset-4 hover:decoration-destaque";

export function Rodape() {
  return (
    <footer className="foco-claro border-t border-border bg-tinta text-tinta-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr]">
        <div>
          <Logo tom="escuro" />
          <p className="mt-5 max-w-sm font-display text-lg font-medium">
            Informação acessível, cidadania e inclusão para todos.
          </p>
          <p className="mt-3 max-w-sm text-tinta-foreground/85">
            Todo o conteúdo é gratuito e pode ser lido sem cadastro.
          </p>
        </div>

        <nav aria-label="Páginas do portal">
          <h2 className="text-lg font-semibold text-destaque">Páginas</h2>
          <ul className="mt-3">
            {itensNavegacao.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={estiloLink}>
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-lg font-semibold text-destaque">Em caso de emergência</h2>
          <ul className="mt-3">
            {telefonesEmergencia.map((telefone) => (
              <li key={telefone.numero}>
                <a href={`tel:${telefone.numero}`} className={estiloLink}>
                  <Phone aria-hidden="true" className="size-5 shrink-0" />
                  <span>
                    <strong className="font-display">{telefone.numero}</strong> — {telefone.nome}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-tinta-foreground/85">
            Números conferidos em:{" "}
            <a href={fonteTelefonesEmergencia.url} className="underline underline-offset-4">
              {fonteTelefonesEmergencia.nome}
            </a>
            .
          </p>
        </div>
      </div>

      <div className="border-t border-tinta-foreground/20">
        <p className="mx-auto max-w-6xl px-4 py-6 text-tinta-foreground/85 sm:px-6">
          O Portal Para Todos é um projeto educacional e informativo. Ele não substitui o
          atendimento dos órgãos públicos: para pedir um benefício ou um serviço, use sempre os
          canais oficiais.
        </p>
      </div>
    </footer>
  );
}
