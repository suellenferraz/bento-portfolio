---
name: nova-rota
description: Cria uma página nova no Bento com React Router (framework mode). Use só quando a pessoa pedir explicitamente uma nova página, uma URL própria ou uma rota dinâmica.
---

# Nova rota

O site é uma página única, pré-renderizada (`ssr: false`, `prerender: ["/"]` em `react-router.config.ts`). As rotas ficam em `app/routes.ts` e os módulos em `app/routes/`.

Para trocar texto, edite `app/data/`. Só crie rota se a pessoa pedir uma página nova, e registre a decisão em `docs/specs/README.md`.

Para a API (loader, `meta`, pré-render), siga a skill `react-router`.

## Passos

1. Leia `app/routes.ts` e `app/routes/`.
2. Registre a rota em `app/routes.ts`. Caminho em português, kebab-case (`/sobre`, `/projetos`).
3. Crie `app/routes/<nome>.tsx`:

   ```tsx
   import type { Route } from "./+types/<nome>";

   export function meta({ loaderData }: Route.MetaArgs) {
     return [
       { title: "Título da página | Portfólio" },
       { name: "description", content: "Descrição curta." },
     ];
   }

   export function loader({ params }: Route.LoaderArgs) {
     return {};
   }

   export default function Pagina({ loaderData }: Route.ComponentProps) {
     return <main>{/* conteúdo vindo de app/data/ */}</main>;
   }
   ```

   - Tipos sempre de `./+types/<nome>`, gerados pelo `react-router typegen`.
   - Link interno com `Link` ou `NavLink` de `react-router`.
   - Rota dinâmica trata 404 e tem `ErrorBoundary`.

4. Inclua a URL nova em `prerender` no `react-router.config.ts`.
5. Rode `npm run typecheck`.

## Checklist

- [ ] Rota registrada em `app/routes.ts`
- [ ] `meta` com `title` e `description`
- [ ] Tipos de `./+types/...`
- [ ] URL no `prerender`
- [ ] `typecheck` passando
