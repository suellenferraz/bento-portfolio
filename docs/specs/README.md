# Specs do Bento

Especificação do template. O layout e o estilo já estão no código. Quem usa o Bento troca textos, links, números e imagens. O guia de uso está na [wiki](../wiki/README.md).

| Spec | O que define |
|---|---|
| [design-system.md](design-system.md) | Cores, tipografia, raios, sombras, espaçamentos, ícones e assets |
| [pagina-inicial.md](pagina-inicial.md) | Estrutura da página, seções, componentes e comportamento responsivo |
| [conteudo.md](conteudo.md) | Onde fica cada texto e as regras para não quebrar o card |

## Stack

- React Router v8, framework mode, site pré-renderizado (`ssr: false`)
- Tailwind CSS v4 (tokens em `@theme` no `app/app.css`)
- TypeScript
- Fonte: Montserrat (Google Fonts)

## Princípios

1. **Conteúdo separado do layout.** Todo texto vem de `app/data/`, nunca escrito direto nos componentes.
2. **O layout do template fica fixo.** Telas menores só reorganizam o mesmo layout (ver [pagina-inicial.md](pagina-inicial.md)).
3. **Nada inventado.** Nome, experiências, números e links vêm de quem está usando o template.
4. **Acessível.** HTML semântico, contraste AA, navegação por teclado.

## Decisões

- [x] **Idioma:** português (PT-BR).
- [x] **Escopo:** mesma estrutura, seções, componentes e estilo. Só textos, links, números e imagens mudam.
- [x] **Página única** com âncoras. Sem páginas de detalhe.
- [x] **Hospedagem: Vercel**, site pré-renderizado (`ssr: false` + `prerender: ["/"]`). Config em `vercel.json` (saída `build/client`). Passo a passo na [wiki](../wiki/vercel.md).
- [x] **Favicon** em `public/`: `favicon.ico`, `icon-192.png` e `apple-touch-icon.png`. Quem usa o template pode substituir os arquivos.
- [x] **Imagem de compartilhamento** em `public/og-image.jpg` (1200×630). A URL final fica em `app/data/site.ts`, no campo `seo.url`.

## Fora do escopo

Modo escuro, inglês, blog, página de detalhe de projeto e formulário de contato. O contato é por `mailto:` e LinkedIn.
