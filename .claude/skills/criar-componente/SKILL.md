---
name: criar-componente
description: Altera ou cria um componente visual do Bento. Use só quando a pessoa pedir explicitamente para mudar o layout, um card, um botão ou uma seção. Troca de texto não usa esta skill.
---

# Criar componente

Troca de texto, link ou número fica em `app/data/`. Não crie componente para isso.

Só siga adiante se a pessoa pediu uma mudança visual.

## Antes de escrever

1. Leia `docs/specs/design-system.md` e `docs/specs/pagina-inicial.md`.
2. Veja `app/components/ui/` e `app/components/sections/`. Se já existir algo parecido, estenda por props.
3. Peça confirmação antes de alterar o grid ou a ordem das seções.

## Convenções

- Peça de layout: `app/components/ui/`. Seção da página: `app/components/sections/`.
- Function component, props tipadas, export nomeado.
- Tailwind CSS v4. Cores e fontes vêm do `@theme` em `app/app.css`. Sem cor solta (`text-[#123456]`).
- O texto continua vindo de `app/data/`, por props. Não escreva conteúdo dentro do componente.

## Acessibilidade

- HTML semântico.
- Um `h1` na página.
- `img` com `alt` (vazio se for decorativa).
- Foco visível e contraste AA.
- Animação respeita `prefers-reduced-motion`.

## Valide

- `npm run typecheck`
- Confira no `npm run dev` em cerca de 360px, 768px e 1280px.
