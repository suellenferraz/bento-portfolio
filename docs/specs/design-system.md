# Design system

Tokens do template, já aplicados no bloco `@theme` de `app/app.css`. Use só esses tokens nos componentes (nada de `text-[#123456]` solto).

## Cores

| Token | Valor | Uso |
|---|---|---|
| `--color-page` | `#e9e9e7` | Fundo da página (atrás das seções) |
| `--color-surface` | `#fafafa` | Fundo das seções claras |
| `--color-white` | `#ffffff` | Seção de habilidades, pills, botão secundário |
| `--color-tile` | `#e2e2e0` | Tiles cinza do bento (tecnologias, e-mail) |
| `--color-ink` | `#111111` | Texto principal, bordas, botões e tiles escuros |
| `--color-night` | `#141414` | Fundo da seção escura (Projetos/Publicações) |
| `--color-text-2` | `#333333` | Texto de descrição (experiências) |
| `--color-text-3` | `#444444` | Texto secundário |
| `--color-text-4` | `#555555` | Rodapé |
| `--color-text-5` | `#666666` | Títulos de seção (itálico) em fundo claro |
| `--color-accent-muted` | `#6e6e6c` | Trecho destacado do CTA |
| `--color-on-dark-1` | `#fafafa` | Títulos em fundo escuro |
| `--color-on-dark-2` | `#d6d6d6` | Texto em card escuro (certificações) |
| `--color-on-dark-3` | `#bdbdbd` | Descrição em card escuro |
| `--color-on-dark-4` | `#a8a8a8` | Títulos de seção em fundo escuro |
| `--color-line` | `#cfcfcd` | Bordas de pills e divisórias da lista de experiências |
| `--color-line-soft` | `#dcdcda` | Divisória do rodapé |
| `--color-line-dark` | `#5a5a5a` | Borda dos cards na seção escura |

**Só tema claro.** O template não tem modo escuro.

Paleta monocromática: o contraste vem de preto/branco/cinzas, não de cor. **Verificar contraste AA** de `#a8a8a8` e `#bdbdbd` sobre `#141414` e de `#666` sobre `#fafafa` (texto grande passa; texto pequeno precisa checar).

## Tipografia

Fonte única: **Montserrat** — pesos 300, 300 itálico, 400, 500 e 700 (`display=swap`).

| Estilo | Tamanho / altura de linha | Peso | Tracking | Onde |
|---|---|---|---|---|
| `display` | 138 / 118.68 | 700 | -0.05em | "Portfólio" |
| `name` | 76 / 69.92 | 700 | -0.045em | Nome no hero (h1) |
| `intro` | 56 / 56 | 300 | -0.03em | "Eu sou," |
| `cta` | 52 / 56.16 | 700 | -0.04em | Chamada de contato |
| `stat` | 48 / 48 | 700 | -0.04em | Números do bento (5+, 30+) |
| `card-title` | 44 / 40.48 | 700 | -0.055em | Títulos de cards (formação, projetos) |
| `section-title` | 36 / normal | 300 itálico | -0.04em | "Experiências", "Projetos"… |
| `job-title` | 32 / 33.6 | 700 | -0.04em | Cargo na lista de experiências |
| `tile-label` | 22 / normal | 400 | -0.02em | Rótulos dos tiles do bento |
| `label` | 18 / normal | 500–700 | 0 | "Sobre mim", títulos de grupos de skills |
| `nav` | 17 / normal | 500 | 0 | Navegação vertical |
| `body-lg` | 16 / 22.4 | 400 | 0 | Tagline do hero |
| `body` | 15 / 22.5 | 400–500 | 0 | Experiências, botões |
| `body-sm` | 14 / 18.9–19.6 | 400–700 | 0 | Cards, rodapé |
| `pill` | 13 / normal | 400 | 0 | Pills de habilidades |

Os tamanhos grandes (≥ 44px) devem usar `clamp()` para escalar no mobile.

## Raios

| Token | Valor | Uso |
|---|---|---|
| `--radius-section` | 32px | Seções |
| `--radius-tab` | 26px | Cantos da "pasta" do Sobre mim |
| `--radius-tile` | 20px | Tiles do bento |
| `--radius-tile-gray` | 22px | Tiles cinza do bento (tecnologias, e-mail) |
| `--radius-card` | 14px | Cards de formação/projetos |
| `--radius-pill` | 999px | Pills e botões |

## Bordas e sombras

- Bordas: 1px sólido (`ink` em fundo claro, `line-dark` em fundo escuro). A "pasta" usa 1.333px.
- Sombra da seção hero: `0 30px 60px -30px rgb(0 0 0 / 0.18)`.

## Espaçamento e grid

- Página: `padding-top 48px`, `padding-bottom 64px`, `padding-x 20px`; **32px** entre seções.
- Seção: `max-width 1320px`, centralizada; padding padrão `72px 80px` (hero: `44px 48px 48px`).
- Grid de cards: gap **14px**.
- Hero: 2 colunas `1fr / 1.3fr`, gap 40px.

## Ícones e assets

Favicon em `public/`: `favicon.ico` (16, 32 e 48px), `icon-192.png` e `apple-touch-icon.png` (180px, fundo `surface`, porque o iOS pinta o transparente de preto). Dá para substituir os arquivos.

Assets em `public/images/`:

| Arquivo | Uso |
|---|---|
| `foto-suellen.webp` (628px) | Foto de exemplo do hero. Troque o arquivo e o caminho em `app/data/profile.ts` |
| `blob-contorno.svg` | Contorno decorativo atrás da foto |
| `blob-mascara.svg` | Máscara (mask-image) da foto |
| `ilustracao-contato.webp` (802px) | Ilustração da seção de contato |
| `icons/aba-pasta.svg` | Aba da "pasta" do Sobre mim (196×56) |
| `icons/code.svg` | Ícone ao lado de "Sobre mim" |
| `icons/linkedin.png`, `icons/github.png`, `icons/mail.svg`, `icons/menu-book.svg` | Ícones dos tiles de links (Lattes = `menu-book`) |
| `icons/seta.svg` / `icons/seta-clara.svg` | Seta dos tiles/cards (fundo claro / escuro) |
| `icons/download.svg` | Botão "baixar CV" |
| `icons/envelope.svg` | Botão "Enviar e-mail" |
| `icons/linguagens.svg`, `icons/frameworks.svg`, `icons/ia.svg` | Grupos de habilidades |
| `tech/*` | Logos do tile de tecnologias: python, typescript, javascript, fastapi, nextjs, expo, react, mediapipe, pandas, gemma, gemini |

Foto e ilustração já estão em `.webp` (até 2x o tamanho exibido) e os logos PNG em 128px. Nos componentes, declarar `width`/`height`.
