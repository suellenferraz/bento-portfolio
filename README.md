# Bento

O Bento é um template de portfólio para você contar a sua trajetória numa página só. Formação, experiências, projetos e publicações ficam em blocos, cada um no seu lugar.

[React](https://react.dev) · [TypeScript](https://www.typescriptlang.org) · [React Router](https://reactrouter.com) · [Tailwind CSS](https://tailwindcss.com) · [Vite](https://vite.dev) · [Vitest](https://vitest.dev) · [Vercel](https://vercel.com)

O layout fica fixo. O que muda é o conteúdo em `app/data/`: textos, links, números e imagens.

## Começar

Requer Node.js 22 ou superior.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

Abra o assistente neste repositório e chame `/bento`. Ele lista o que dá para pedir. Se você já souber a seção, peça direto, por exemplo "troca as experiências".

## Estrutura

```
app/
  data/            textos, links e números
  components/
    sections/      seções da página
    ui/            peças do layout
  routes/          página única, em /
public/            foto, ícones, CV e imagem de compartilhamento
docs/
  specs/           especificação do layout e do conteúdo
  wiki/            como usar, arquitetura, tasks e Vercel
  tasks/           tasks PORT-nnn
  templates/       modelo de task
.github/workflows/ checagem automática em push e PR para main e develop
```

## Wiki

| Guia | Para quê |
|---|---|
| [Como usar](https://github.com/suellenferraz/bento-portfolio/wiki/Guia-de-utilização) | Rodar no computador, chamar `/bento` e trocar o conteúdo |
| [Arquitetura](https://github.com/suellenferraz/bento-portfolio/wiki/Arquitetura) | Como a página é montada, o que a checagem automática verifica e quem publica |
| [Tasks](https://github.com/suellenferraz/bento-portfolio/wiki/Tasks-(SDD)) | Criar uma task pelo desenvolvimento guiado pela spec (SDD) e abrir a issue |
| [Vercel](https://github.com/suellenferraz/bento-portfolio/wiki/Vercel-(Deploy)) | Publicar o site e configurar o domínio |

Troca de texto não precisa de task. Task é para mudança que fica registrada: a branch sai da `develop` e a `main` só recebe pull request vindo da `develop`.

## Licença

MIT. Copyright (c) 2026 Suellen Ferraz e Bianca Medeiros.
