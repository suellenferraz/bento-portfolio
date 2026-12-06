# Tasks (SDD)

SDD quer dizer desenvolvimento guiado pela spec: a mudança registrada começa numa task, antes do código.

Use uma task quando a mudança precisa ficar registrada. Troca simples de texto não precisa de task: chame `/bento` e edite `app/data/`.

![Do arquivo da task até a Vercel publicar](tasks.png)

O desenho completo, junto com o CI (a checagem automática) e o deploy, está em [Arquitetura](arquitetura.md).

## Criar

1. Veja o próximo número em `docs/tasks/`. Se a pasta estiver vazia, comece em `001`.
2. Copie `docs/templates/task.md` para `docs/tasks/PORT-{nnn}-{tipo}-{slug}.md`.
3. O tipo é um destes: `setup`, `ui`, `conteudo`, `deploy`.
4. Preencha contexto e critérios. O status começa em `rascunho`.
5. A spec que a task precisa respeitar fica em `docs/specs/`.

Status: `rascunho` → `pronta` → `no GitHub (#N)` → `feita`.

## Publicar a issue

Com a task em `pronta`, peça ao assistente para publicar no GitHub. Ele usa o repositório do `origin` desta cópia, não um repositório fixo.

Confirme antes. O número da issue volta para o arquivo da task.

## Branch

A branch sai da `develop`, com o mesmo nome do arquivo, sem o `.md`. O pull request volta para a `develop`, com `Refs #N` na descrição.

`main` só recebe pull request vindo da `develop`. Não commite direto nessas duas branches.
