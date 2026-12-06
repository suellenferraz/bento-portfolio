# Página inicial

Página única (`app/routes/home.tsx`, rota `/`) com 6 seções empilhadas, cada uma num "cartão" arredondado sobre o fundo `page`. Todo o conteúdo vem de `app/data/` (ver [conteudo.md](conteudo.md)).

```
┌──────────────────── 1. Hero ─────────────────────┐
│ nav │ [Sobre mim: foto + nome] │ Portfólio + bento│
├──────────────── 2. Escolaridade ─────────────────┤
│ [Graduação] [Intercâmbio] [Certificações escuro] │
├──────────────── 3. Experiências ─────────────────┤
│ Experiências                      (baixar CV)    │
│ período │ cargo · empresa · descrição            │
├──────── 4. Projetos + Publicações (escura) ──────┤
│ [card] [card] [card] [   ]                       │
├──────────────── 5. Habilidades ──────────────────┤
│ Linguagens │ Frameworks │ IA e Agentes           │
├──────────────── 6. Contato + rodapé ─────────────┤
│ Vamos conversar…  [E-mail] [LinkedIn]  [ilustr.] │
│ © …                       LinkedIn / GitHub / Lattes│
└──────────────────────────────────────────────────┘
```

## 1. Hero (`#sobre`)

Fundo `surface`, sombra, raio 32. Grid de 2 colunas (`1fr` / `1.3fr`, gap 40).

**Coluna esquerda**
- **Navegação vertical** (`<nav aria-label="Seções">`): links com texto girado (lendo de baixo para cima) — de baixo para cima: Escolaridade, Experiências, Publicações, Contato. Âncoras para as seções. Fonte `nav`. Usar `writing-mode: vertical-rl` + `rotate(180deg)`, não posicionamento absoluto.
- **Cartão "pasta"**: aba no topo (`aba-pasta.svg` + ícone `code.svg` + rótulo "Sobre mim") e corpo com borda de 1.333px, cantos inferiores e superior direito com raio 26.
  - Foto no canto superior direito, recortada por `blob-mascara.svg`, com `blob-contorno.svg` atrás (decorativo, `alt=""`).
  - "Eu sou," (`intro`), nome em duas linhas (`name`, **h1**), tagline (`body-lg`, cor `text-3`, largura máx. ~420px).

**Coluna direita**
- "Portfólio" (`display`) com marcador de canto (borda superior + direita de 6px, 28×28) no topo direito.
- **Bento** — grid de 3 colunas (`1fr 1fr 1.2fr`) × 3 linhas de 170px, gaps ~24px (x) / ~20px (y):

| Linha | Col. 1 | Col. 2 | Col. 3 |
|---|---|---|---|
| 1 | Tile de tecnologias (ocupa 2 colunas, fundo `tile`, logos 50–65px com wrap) | (continuação) | Stat "anos de experiência" |
| 2 | LinkedIn (escuro) | E-mail (fundo `tile`) | Stat "projetos com IA" |
| 3 | Currículo Lattes (claro, borda) | GitHub (escuro) | Stat "publicações" |

- Tiles de link: ícone 40px + rótulo `tile-label`, centralizados, raio 20. Links externos abrem em nova aba.
- Tiles de stat: número `stat` + rótulo, seta no canto superior direito; levam à seção correspondente (`#experiencias`, `#projetos`, `#publicacoes`).
- Tile de tecnologias: não é link; `role="list"` com cada logo como item com `alt` do nome da tecnologia.

## 2. Escolaridade (`#escolaridade`)

Fundo `surface`, padding 72/80. Grid de 3 colunas, gap 14. Cards (`<article>`) com borda `ink`, raio 14, padding ~25px:
- Título `card-title` (h3), linha de destaque em negrito `body-sm` (período · instituição), descrição `body-sm` `text-3`.
- O **último card é invertido** (fundo `ink`, texto claro) — usado para Certificações (lista).

## 3. Experiências (`#experiencias`)

Fundo `surface`.
- Cabeçalho: "Experiências" (`section-title`, `text-5`) à esquerda; botão pill escuro "baixar CV" com ícone `download.svg` à direita (link para o PDF do currículo, atributo `download`).
- Lista com borda superior de 1.333px `ink`. Cada item (`<article>`) é um grid `170px | 1fr` com divisória inferior `line`, padding vertical 28px:
  - Período (`body`, peso 500)
  - Cargo (`job-title`, h3), "Empresa · Local" (`body`, `text-3`), descrição (`body`, `text-2`, máx. 640px).

## 4. Projetos e Publicações (`#projetos`, `#publicacoes`)

Seção escura (`night`), padding 72/80, gap 28.
- "Projetos" (`section-title`, `on-dark-4`) + grid de **4 colunas**, gap 14, com cards de projeto.
- "Publicações" com o mesmo grid.
- Card (link para o projeto/publicação): borda `line-dark`, raio 14, padding ~25px, título `card-title` claro em minúsculas, descrição `body-sm` `on-dark-3`, seta `seta-clara.svg` no canto.
- No Figma há só 3 cards por grid; a 4ª coluna fica vazia — o grid deve acomodar qualquer quantidade.

## 5. Habilidades (`#habilidades`)

Fundo `white`. 3 colunas iguais, gap 32. Cada grupo: ícone 26px, título `label` em negrito (h3), pills (`pill`, borda `line`, raio 999) com wrap.

## 6. Contato (`#contato`) + rodapé

Fundo `surface`.
- Chamada `cta` em duas linhas, com parte do texto em `accent-muted`.
- Botões: "Enviar e-mail" (pill escuro, ícone `envelope.svg`, `mailto:`) e "LinkedIn" (pill branco com borda `line`).
- Ilustração `ilustracao-contato.webp` (~400px) à direita, decorativa.
- Rodapé (`<footer>`, divisória `line-soft`): "© {ano} {nome}. Todos os direitos reservados. Design por [Bianca Medeiros](https://biancammedeiros.github.io/my-portfolio/)." à esquerda; links "LinkedIn / GitHub / Currículo Lattes" à direita. O crédito de design permanece.

## Componentes

| Componente | Usado em |
|---|---|
| `Section` (wrapper com fundo, raio, padding, `id`) | Todas as seções |
| `SectionTitle` (itálico light) | Experiências, Projetos, Publicações |
| `VerticalNav` | Hero |
| `AboutFolder` | Hero |
| `BentoTile` (variantes: `link-dark`, `link-light`, `link-gray`, `stat`, `tech`) | Hero |
| `InfoCard` (variantes: `light`, `dark`) | Escolaridade |
| `ExperienceItem` | Experiências |
| `ProjectCard` | Projetos, Publicações |
| `SkillGroup` + `Pill` | Habilidades |
| `PillButton` (variantes: `dark`, `light`) | Experiências, Contato |
| `Footer` | Contato |

## Responsividade

O desktop vale a partir de 1280px. Abaixo de 768px a página empilha. No meio, combina os dois, sem elementos novos.

| Faixa | Comportamento |
|---|---|
| ≥ 1280px (`xl`) | Layout desktop |
| 768–1279px (`md`) | Topo do Hero como no mobile ("Portfólio", navegação em pills); pasta "Sobre mim" e bento como no desktop, empilhados; Escolaridade e projetos em 2 colunas (Certificações na linha toda); Experiências e Habilidades como no desktop; Contato com a chamada em 60% da largura e ilustração à direita |
| < 768px | "Portfólio" no topo e navegação em pills com rolagem horizontal; foto centralizada na pasta; bento em 2 colunas (tecnologias na linha toda); Escolaridade em 1 coluna; experiências com período acima do cargo; Projetos e Publicações em carrossel horizontal (cards de 280px); grupos de Habilidades empilhados; botões do contato empilhados com a ilustração à direita, apoiada na linha do rodapé |

- Tipografia grande via `clamp()`: valor do Figma mobile em 402px de tela, crescendo até o valor do desktop em 1280px. Textos pequenos do mobile usam tokens próprios (`caption`, `caption-sm`, `micro`, `tiny`) abaixo de 768px.
- Sem rolagem horizontal na página a partir de 360px; só o carrossel e a navegação rolam na horizontal.
- A ordem do DOM segue a página; a navegação vertical do desktop é invertida só no visual.

## Acessibilidade

- Um único `h1` (o nome). "Portfólio" e títulos de seção são `h2`; títulos de cards e cargos, `h3`.
- Escolaridade e Habilidades não mostram título na tela. Cada uma tem um `h2` só para leitor de tela (classe `sr-only`). Na seção de contato, a própria chamada é o `h2`.
- Cada seção é um `<section>` com `aria-labelledby` apontando para o seu `h2`.
- Imagens decorativas (blobs, ilustração) com `alt=""`; logos com o nome da tecnologia.
- Links externos com `target="_blank" rel="noopener noreferrer"` e indicação acessível de "abre em nova aba".
- Foco visível em todos os links/tiles; rolagem suave para âncoras respeitando `prefers-reduced-motion`.
- `<html lang="pt-BR">`.

## SEO

- `title` e `description` vêm de `app/data/site.ts` (`seo`).
- Open Graph usa `public/og-image.jpg`. A URL absoluta depende de `seo.url`.
