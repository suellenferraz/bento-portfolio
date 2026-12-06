---
name: github
description: Publica tasks do Bento (docs/tasks/PORT-*.md) como issues no GitHub do repositório atual e consulta o status delas. Só publica task com status pronta. Use para "publica a task no GitHub" ou "como está a issue?".
---

# GitHub — issues

O repositório é o da pessoa que clonou o template. Leia o `origin` com `git remote get-url origin`. Não use um repositório fixo.

Use o `gh`, já autenticado na conta dessa pessoa. Se o `gh` não estiver disponível ou não estiver logado, diga isso e pare. Nunca peça token no chat.

## Publicar uma task

1. Leia `docs/tasks/PORT-{nnn}-*.md`.
2. Só publique se `Status` for `pronta`. Se for `rascunho`, avise e pare.
3. Não duplique. Se o campo `Issue` já tem `#N`, atualize essa issue (`gh issue edit`).
4. Monte a issue:
   - título = linha `**Título:**`;
   - corpo = o bloco entre "Texto para o GitHub" e "Notas internas";
   - label = o `Tipo` da task (`Setup`, `UI`, `Conteúdo` ou `Deploy`).
5. Mostre título, label e se vai criar ou atualizar. Peça confirmação antes de chamar o `gh`.
6. Grave na task: `Issue` com o link e `Status` = `no GitHub (#N)`.
7. Responda com o link da issue.

## Consultar

Leia o `#N` do campo `Issue` e rode `gh issue view N`. Resuma título, estado e link.

O arquivo da task é a fonte da verdade. Status `feita` só com confirmação da pessoa.

## Não fazer

- Publicar task que não esteja `pronta`.
- Criar uma segunda issue para a mesma task.
- Publicar as "Notas internas".
- Marcar `feita` sem confirmação.
