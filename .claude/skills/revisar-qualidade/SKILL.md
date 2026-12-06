---
name: revisar-qualidade
description: Revisa o portfólio Bento antes de publicar. Build, tipos, acessibilidade, SEO, performance e responsividade. Use quando a pessoa pedir para revisar, auditar ou checar se o site está pronto para deploy.
---

# Revisão de qualidade do portfólio

Rode as verificações abaixo e entregue um relatório curto, agrupado por severidade (**bloqueante**, **importante**, **sugestão**), com `arquivo:linha` para cada item. Não corrija nada sem o usuário pedir — a menos que ele tenha pedido "revisar e corrigir".

## 1. Checagens do CI
As mesmas do `.github/workflows/ci.yml`, todas precisam passar:
- `npm run lint` (ESLint, inclui regras de acessibilidade do JSX)
- `npm run format:check` (Prettier; corrigir com `npm run format`)
- `npm run typecheck` — precisa passar sem erros.
- `npm test` (Vitest)
- `npm run build` — precisa passar; anote avisos relevantes (chunks muito grandes, etc.).
- Lint, se configurado (`npm run lint`).

## 2. Rotas (React Router)
- Toda rota em `app/routes.ts` aponta para um arquivo existente.
- Cada route module exporta `meta` com `title` e `description` únicos.
- Rotas dinâmicas tratam 404 e existe um `ErrorBoundary` no root/layout.
- Links internos usam `Link`/`NavLink`, não `<a href>`.
- Se houver `prerender`, todas as URLs públicas estão na lista.

## 3. SEO
- `<html lang="...">` definido em `app/root.tsx`.
- Open Graph (`og:title`, `og:description`, `og:image`) nas páginas principais.
- Favicon presente; `robots.txt` e `sitemap.xml` em `public/` (se o site for público).

## 4. Acessibilidade
- Um `h1` por página e hierarquia de headings sem saltos.
- Todas as imagens com `alt` adequado.
- Botões/links com nome acessível (ícones sozinhos precisam de `aria-label`).
- Contraste WCAG AA, foco visível, navegação por teclado no menu.
- Animações respeitam `prefers-reduced-motion`.

## 5. Performance
- Imagens otimizadas (`.webp`/`.avif`, dimensões declaradas, `loading="lazy"` abaixo da dobra).
- Sem dependências pesadas desnecessárias.
- Fontes com `font-display: swap`.

## 6. Conteúdo
- Links de projetos, publicações, LinkedIn, GitHub, Lattes, e-mail e CV funcionando.
- Sem texto de exemplo do template ainda no ar (nome, foto e links que a pessoa não confirmou).
- O layout das seções permanece o do template (`docs/specs/pagina-inicial.md`). Só textos, links e números mudam.
- Sem textos placeholder ("Lorem ipsum", "TODO", "Seu Nome").
- Sem dado que a pessoa não pediu para mostrar (ex. telefone).

## 7. Responsividade
- Se for possível rodar o app (`npm run dev`), verifique as páginas principais em ~360px, ~768px e ~1280px.
