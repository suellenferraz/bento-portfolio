# AGENTS — Bento

Instruções para agentes de IA neste repositório.

## Propósito

Template de portfólio pessoal: página única em português. Quem clona conta a própria trajetória. O layout fica fixo. Só textos, links, números e imagens mudam.

## Estrutura

```
.claude/skills/       skills do template
.github/workflows/    CI (typecheck, testes, build) em push e PR para main e develop
app/                  código (React Router v8, framework mode, Tailwind v4)
  data/               todo o conteúdo do site (textos, links, números)
  components/
    sections/         seções da página
    ui/               peças do layout
public/               foto, ícones, CV e imagem de compartilhamento
docs/
  specs/              especificação: design system, página, conteúdo
  wiki/               como usar, arquitetura, tasks e Vercel
  tasks/              PORT-{nnn}-{tipo}-{slug}.md
  templates/task.md   modelo de task
```

## Fluxo

```
/bento  →  app/data/  →  (se precisar) docs/tasks/PORT-nnn  →  issue  →  revisar-qualidade
```

Quem chama só `/bento` recebe a lista de ações e para. Se o pedido já veio junto, a troca acontece na hora.

## Branches

```
main  ←  develop  ←  PORT-{nnn}-{slug}
```

| Branch | Papel |
|--------|-------|
| `main` | Produção. Só recebe PR vindo da `develop` |
| `develop` | Integração. Sai da `main` |
| `PORT-{nnn}-{slug}` | Uma por task, criada a partir da `develop`, mesmo nome do arquivo da task. PR de volta para a `develop`, com `Refs #N` na descrição |

Nunca commitar direto na `main` ou na `develop`.

## Convenções

| Item | Padrão |
|------|--------|
| Task | `docs/tasks/PORT-{nnn}-{setup\|ui\|conteudo\|deploy}-{slug}.md`, numeração sequencial, copiada de `docs/templates/task.md` |
| Status da task | `rascunho` → `pronta` → `no GitHub (#N)` → `feita` |
| Conteúdo | Só em `app/data/`, nunca escrito direto em componente |
| Idioma | Documentos e site em português; código em inglês |
| Antes de abrir PR | `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build` (o mesmo que o CI roda) |
| Testes | Vitest + Testing Library, arquivos `app/**/*.test.ts(x)` ao lado do código |

## Regras

1. **Responda e escreva em português.** Markdown simples, sem emojis.
2. **O layout do template fica fixo.** Não mude seções, grid ou estilo para caber um texto. Só texto, links, números e imagens.
3. **Não invente conteúdo.** Nome, experiências, números, links e projetos vêm de quem está usando o template. Se faltar, pergunte.
4. **Evidência antes de afirmar.** Consulte `docs/specs/`, o código e a documentação instalada em `node_modules/react-router/docs/`.
5. **Seja direto.** Com `/bento` sozinho, mostre as ações e pare. Com um pedido claro, faça a troca.
6. **Sem commit, push ou publicação no GitHub sem pedido explícito.**
7. **Não marcar task como `pronta` ou `feita` sem confirmação.**
8. **Segredos** (tokens) nunca entram no repositório nem no chat.
9. **O crédito de design** de Bianca Medeiros permanece no rodapé.

## Skills

Ponto de entrada: **`/bento`**.

| Skill | Uso |
|-------|-----|
| `bento` | Lista do que a pessoa pode pedir. Se o pedido já veio, troca o conteúdo |
| `github` | Publicar task `pronta` como issue no repositório atual |
| `adicionar-projeto` | Projetos e publicações em `app/data/` |
| `criar-componente` | Só com pedido explícito de mudança visual |
| `nova-rota` | Só com pedido explícito (o site é página única) |
| `revisar-qualidade` | Checagem antes do deploy |
| `react-router` | Referência oficial da API do React Router |
