<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (Portal Para Todos)

- **Static only.** The site is published on GitHub Pages: no server functions, API routes, database or sign-in. Why: the host serves files only.
- **Every page is prerendered.** Add each new page route to `pages` in `vite.config.ts`. Why: a page missing there has no HTML file on static hosting.
- **Addresses end with a slash.** The router uses `trailingSlash: "always"`, so `Link` targets are written `/pagina/`. Why: pages are emitted as `<page>/index.html` and the prerender refuses redirects.
- **Sub-folder safe URLs.** `GITHUB_PAGES=true bun run build` builds for the repository sub-folder set as `base` in `vite.config.ts`; output is `dist/client`. Import images from `src/assets` and prefix `public/` files with `import.meta.env.BASE_URL`; never hard-code root-absolute asset URLs. Why: the site does not live at the domain root there.
- **Structure.** Pages in `src/routes`; shared frame in `src/components/layout`; reusable pieces in `src/components/comuns`; one folder per page in `src/components/<pagina>`; all copy and facts in `src/data`; accessibility logic in `src/lib/acessibilidade`; illustrations in `src/assets/ilustracoes`. Why: content can grow without touching layout code.
- **Official facts live in `src/data` with a source.** Laws, phone numbers and opening hours carry a `fonte` from `src/data/fontes.ts`, checked on the official page before being added; components never hard-code them. Why: the portal must not present unverified information as official.
- **Sizes in rem, colors from tokens.** `--escala-texto` in `src/styles.css` scales the root font size, and components use only the semantic tokens defined there. Why: text resizing and high contrast must reach every element.
- **Accessibility baseline.** One `<main>` (in `__root.tsx`), visible `:focus-visible` outline (`foco-claro` on dark areas), touch targets of at least 44px, icons paired with text, meaning never carried by color alone, alt text on every illustration. Why: WCAG 2.2 AA is a project requirement.
- **Language.** Interface copy is Brazilian Portuguese in plain words; component, data and variable names are Portuguese. Why: consistency with the existing code and audience.
