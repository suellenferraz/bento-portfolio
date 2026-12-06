---
name: adicionar-projeto
description: Adiciona, atualiza ou remove um projeto ou publicação do portfólio Bento. Use quando a pessoa quiser cadastrar um projeto, uma publicação ou trocar o texto de um card.
---

# Adicionar projeto ou publicação

Projetos e publicações aparecem como cards na seção escura (`#projetos` e `#publicacoes`). Só o conteúdo muda. O card permanece o mesmo.

- Projetos: `app/data/projects.ts`
- Publicações: `app/data/publications.ts`

## 1. Colete as informações

Pergunte só o que faltar. Texto em português.

**Projeto:** `title` (2 ou 3 palavras), `summary` (até cerca de 120 caracteres), `href` (repositório ou demo). Opcionais: `stack` e `year`. Gere o `slug` a partir do título (kebab-case, sem acentos, único).

**Publicação:** `title`, `summary`, `venue` (congresso ou periódico), `year`, `href` (DOI ou página).

Se a pessoa passar um link de repositório, leia o README para sugerir título e resumo, e confirme antes de salvar.

## 2. Salve

- Adicione o item no array do arquivo, do mais recente para o mais antigo.
- Não invente link, métrica nem resultado. Se não foi informado, pergunte.

## 3. Mantenha os números do hero

O hero mostra três números. Se a quantidade de projetos ou publicações mudar, pergunte se o número em `app/data/profile.ts` deve acompanhar.

## 4. Valide

- `npm run typecheck`
- Se o site estiver rodando, abra `/` e confira se o título do card não passa de duas linhas.
