import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { itensNavegacao } from "@/data/navegacao";

import { Logo } from "./Logo";

const estiloLink =
  "inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-display font-medium underline-offset-4 transition-colors hover:bg-secondary data-[status=active]:bg-secondary data-[status=active]:font-bold data-[status=active]:text-primary data-[status=active]:underline";

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const idMenu = useId();
  const botaoMenu = useRef<HTMLButtonElement>(null);

  // Esc fecha o menu do celular e devolve o foco ao botão que o abriu.
  useEffect(() => {
    if (!aberto) return undefined;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setAberto(false);
        botaoMenu.current?.focus();
      }
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          aria-label="Portal Para Todos, página inicial"
          className="rounded-xl"
          onClick={() => setAberto(false)}
        >
          <Logo />
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {itensNavegacao.map((item) => (
              <li key={item.to}>
                <Link to={item.to} activeOptions={{ exact: true }} className={estiloLink}>
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={botaoMenu}
          type="button"
          aria-expanded={aberto}
          aria-controls={idMenu}
          onClick={() => setAberto((valor) => !valor)}
          className="inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 border-primary bg-card px-4 font-display font-semibold text-primary transition-colors hover:bg-secondary lg:hidden"
        >
          {aberto ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
          {aberto ? "Fechar" : "Menu"}
        </button>
      </div>

      <nav
        id={idMenu}
        aria-label="Navegação principal"
        hidden={!aberto}
        className="border-t border-border bg-card lg:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
          {itensNavegacao.map((item) => {
            const Icone = item.icone;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setAberto(false)}
                  className={`${estiloLink} w-full text-lg`}
                >
                  <Icone aria-hidden="true" className="size-5 shrink-0" />
                  {item.rotulo}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
