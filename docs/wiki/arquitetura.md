# Arquitetura

![Arquitetura: do conteúdo em app/data até o navegador](arquitetura.png)

## Tasks

Troca de texto não precisa de task: chame `/bento` e edite `app/data/`. Task é para mudança que fica registrada.

![Da cópia do modelo até a Vercel publicar o site](tasks-fluxo.png)

O arquivo da task guarda o status: `rascunho` → `pronta` → `no GitHub (#N)` → `feita`. A branch tem o mesmo nome do arquivo, sem `.md`. O pull request para a `develop` cita a issue com `Refs #N`. A `main` só recebe pull request vindo da `develop`.

Como criar o arquivo e publicar a issue está em [Tasks](tasks.md).

## O que acontece em cada push

![Commit na main ou na develop: o GitHub Actions verifica e a Vercel publica](push.png)

O passo a passo da conta e do domínio está em [Vercel](vercel.md).

## Siglas

| Sigla | Significa | Neste projeto |
|---|---|---|
| HTML | Linguagem de marcação da página | O arquivo que o navegador lê primeiro |
| CSS | Folha de estilo | Cores, tamanhos e posição |
| JS | JavaScript | O código que o navegador executa depois de carregar a página |
| SSR | Renderização no servidor | Montar a página no servidor a cada visita. Aqui está desligado (`ssr: false`) |
| API | Interface para outro sistema | Um serviço de onde a página buscaria dados. Não existe neste template |
| CI | Integração contínua | O GitHub Actions verifica o código a cada envio |
| CD | Entrega contínua | A Vercel publica o site sozinha depois do build |
| SDD | Desenvolvimento guiado pela spec | A mudança registrada começa em `docs/specs/` e numa task, antes do código |
| URL | Endereço da página | O link do site, como `https://seudominio.com/` |
| DNS | Sistema que aponta o domínio | Liga o seu domínio à Vercel |
