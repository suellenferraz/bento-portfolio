# Publicar na Vercel

O repositório já traz o `vercel.json`:

| Campo | Valor |
|---|---|
| Instalação | `npm ci` |
| Build | `npm run build` |
| Saída | `build/client` |

O site é estático. `react-router.config.ts` está com `ssr: false` e `prerender: ["/"]`. Não há servidor em produção.

## Ligar o projeto

1. Envie este repositório para o GitHub, se ainda não estiver lá.
2. Na Vercel, crie um projeto e importe esse repositório.
3. Deixe os comandos que o `vercel.json` já define. Não troque o framework para outro preset.
4. A branch de produção é a `main`.
5. Faça o deploy.

Cada merge na `main` publica de novo. Pull request para `main` ou `develop` ganha um preview, se a integração com o GitHub estiver ativa.

## Domínio

1. Em Project Settings, Domains, adicione o domínio.
2. Aponte o DNS (o registro que liga o domínio à Vercel) como a Vercel indicar.
3. Em `app/data/site.ts`, grave o endereço final em `seo.url`, com `https://` e barra no fim. Esse campo gera o link canônico e deixa a imagem de compartilhamento absoluta.

A imagem fica em `public/og-image.jpg`, no tamanho 1200×630. Troque o arquivo pelo seu antes de divulgar o link.

## Conferir

Abra o endereço publicado e teste um link externo, o botão de e-mail e o download do CV. Se o CV não baixar, confira se o arquivo está em `public/` e se `profile.links.cv` aponta para ele.
