import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { BarraAcessibilidade } from "@/components/acessibilidade/BarraAcessibilidade";
import { BarraLeitura } from "@/components/acessibilidade/BarraLeitura";
import { Cabecalho } from "@/components/layout/Cabecalho";
import { LinkPularConteudo } from "@/components/layout/LinkPularConteudo";
import { Rodape } from "@/components/layout/Rodape";
import { buttonVariants } from "@/components/ui/button";
import { ProvedorAcessibilidade } from "@/lib/acessibilidade/ProvedorAcessibilidade";
import { ProvedorLeitura } from "@/lib/acessibilidade/ProvedorLeitura";
import { scriptPreferencias } from "@/lib/acessibilidade/preferencias";
import { cn } from "@/lib/utils";

const NOME = "Portal Para Todos";
const DESCRICAO = "Informação acessível, cidadania e inclusão para todos.";

function NotFoundComponent() {
  return (
    <div className="flex items-center justify-center px-4 py-24">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl font-bold text-primary">404</p>
        <h1 className="mt-4 text-2xl font-semibold">Página não encontrada</h1>
        <p className="mt-2 text-muted-foreground">
          O endereço que você abriu não existe ou mudou de lugar.
        </p>
        <div className="mt-6">
          <Link to="/" className={cn(buttonVariants({ size: "grande" }))}>
            Voltar para o início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold">Esta página não abriu</h1>
        <p className="mt-2 text-muted-foreground">
          Algo deu errado. Você pode tentar de novo ou voltar para o início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className={cn(buttonVariants({ size: "grande" }))}
          >
            Tentar de novo
          </button>
          <a
            href={import.meta.env.BASE_URL}
            className={cn(buttonVariants({ variant: "contorno", size: "grande" }))}
          >
            Voltar para o início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: NOME },
      { name: "description", content: DESCRICAO },
      { name: "author", content: NOME },
      { property: "og:title", content: NOME },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Lexend:wght@400;500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      // BASE_URL keeps the icon working when the site is served from a sub-folder.
      { rel: "icon", type: "image/svg+xml", href: `${import.meta.env.BASE_URL}favicon.svg` },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    // The script below sets text size and colors on <html> before React starts.
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: scriptPreferencias }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ProvedorAcessibilidade>
        <ProvedorLeitura>
          <div className="flex min-h-screen flex-col">
            <LinkPularConteudo />
            <BarraAcessibilidade />
            <Cabecalho />
            {/* The only <main> of the site. Nested routes render here: removing <Outlet /> breaks them. */}
            <main id="conteudo" tabIndex={-1} className="flex-1 outline-hidden">
              <Outlet />
            </main>
            <Rodape />
            <BarraLeitura />
          </div>
        </ProvedorLeitura>
      </ProvedorAcessibilidade>
    </QueryClientProvider>
  );
}
