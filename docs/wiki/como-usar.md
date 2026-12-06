# Como usar

Requer Node.js 22 ou superior. O CI (a checagem automática no GitHub) roda no Node 24.

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

Na primeira vez o TypeScript pode avisar que não acha `./+types/home`. Rode `npm run typecheck` ou deixe o `npm run dev` subir: os dois geram essa pasta.

## Trocar o conteúdo

Abra o assistente neste repositório e chame `/bento`. Ele lista o que dá para pedir. Se você já souber a seção, peça direto, por exemplo "troca as experiências".

Também dá para editar o arquivo à mão. Cada um começa com um comentário do que mudar.

| Pedido | Arquivo |
|---|---|
| Nome, foto, números, links, frase de contato | `app/data/profile.ts` |
| Escolaridade e certificações | `app/data/education.ts` |
| Experiências | `app/data/experiences.ts` |
| Projetos | `app/data/projects.ts` |
| Publicações | `app/data/publications.ts` |
| Habilidades | `app/data/skills.ts` |
| Título da página, menu, botões | `app/data/site.ts` |

Coloque a foto, o CV e a imagem de compartilhamento em `public/` e aponte o caminho no dado correspondente. A foto entra em `profile.photo.src`. O CV entra em `profile.links.cv`. A imagem de compartilhamento entra em `site.seo.image`.

Não edite `app/components/` para trocar texto. O card e o grid ficam como estão.

## O que conferir antes de publicar

- Nome, foto, e-mail e links são os seus.
- Os três números do hero batem com o que a página lista.
- O título de cada projeto tem 2 ou 3 palavras.
- `site.seo.url` é o endereço final do site, com `https://` e barra no fim.

A checagem completa está na skill `/bento`, na ação "Revisar o site antes de publicar".
