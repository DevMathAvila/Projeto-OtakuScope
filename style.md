# Style Guide do Otaku Scope

Este documento detalha absolutamente tudo sobre a estilizacao atual do projeto: cores, fontes, fundo, classes utilitarias, padroes de espaco, tons, opacidade, bordas, sombras, comportamento visual e ligacao com Tailwind.

## 1. Onde a estilizacao mora

Arquivos principais:

- [tailwind.config.ts](/home/fstation/Documentos/otaku-scope/tailwind.config.ts)
- [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css)
- [src/app/layout.tsx](/home/fstation/Documentos/otaku-scope/src/app/layout.tsx)

Arquivos onde a estilizacao ganha forma concreta:

- [components/layout/header.tsx](/home/fstation/Documentos/otaku-scope/components/layout/header.tsx)
- [components/anime/anime-hero.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-hero.tsx)
- [components/anime/anime-card.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-card.tsx)
- [components/anime/anime-detail-view.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-detail-view.tsx)
- [components/personagem/personagem-card.tsx](/home/fstation/Documentos/otaku-scope/components/personagem/personagem-card.tsx)
- [components/episodio/episode-card.tsx](/home/fstation/Documentos/otaku-scope/components/episodio/episode-card.tsx)
- [components/ui/badge.tsx](/home/fstation/Documentos/otaku-scope/components/ui/badge.tsx)
- [components/ui/button.tsx](/home/fstation/Documentos/otaku-scope/components/ui/button.tsx)

## 2. Direcao visual geral

O site foi estilizado com esta proposta:

- dark mode como base
- atmosfera cinematografica
- superficies translúcidas
- gradientes quentes e frios convivendo juntos
- tipografia com contraste entre corpo legivel e titulos com personalidade
- hover sutil, nunca agressivo

Em termos de sensacao, o objetivo foi:

- parecer um painel vivo de universo anime
- nao cair em visual generico de dashboard SaaS
- manter legibilidade mesmo com muita informacao

## 3. Paleta principal

As cores customizadas estao em:

- [tailwind.config.ts](/home/fstation/Documentos/otaku-scope/tailwind.config.ts)

### `ink`

Valor:

```ts
ink: "#0a0b12"
```

Uso:

- fundo base do `body`
- base do tema escuro

Funcao visual:

- quase preto com leve nuance azulada
- evita o preto absoluto duro demais

### `mist`

Valor:

```ts
mist: "#f4f2ec"
```

Uso:

- cor base de texto global

Funcao visual:

- um off-white levemente quente
- fica mais sofisticado e menos estourado que `#ffffff`

### `ember`

Valor:

```ts
ember: "#ff7a59"
```

Uso:

- gradientes de destaque
- pontos de calor visual

Leitura:

- laranja coral intenso
- traz energia e sensacao de impacto

### `cyan`

Valor:

```ts
cyan: "#82d2ff"
```

Uso:

- textos de destaque
- contraste frio em cima do fundo escuro

Leitura:

- azul claro luminoso
- traz sensacao de tecnica, energia e leitura limpa

### `gold`

Valor:

```ts
gold: "#f6c453"
```

Uso:

- pontos de destaque
- badge emocional
- brilho no topo do site

Leitura:

- amarelo dourado quente
- ajuda a acender a interface sem virar neon

### `panel`

Valor:

```ts
panel: "#111420"
```

Uso atual:

- a cor foi registrada para o tema, mas a maior parte dos paineis usa composicao com `bg-white/5`

Por que ainda faz sentido:

- deixa a paleta preparada para evolucao
- pode ser usada em componentes futuros com fundo mais opaco

## 4. Fundos usados no site

### 4.1 Fundo base do body

Em [src/app/layout.tsx](/home/fstation/Documentos/otaku-scope/src/app/layout.tsx):

```tsx
bg-ink
```

Em [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css):

```css
body {
  background: #0a0b12;
}
```

Essa redundancia e intencionalmente aceitavel:

- o Tailwind cobre o layout React
- o CSS global garante fallback visual base

### 4.2 Fundo principal da aplicacao

Ainda em [src/app/layout.tsx](/home/fstation/Documentos/otaku-scope/src/app/layout.tsx):

```tsx
bg-[radial-gradient(circle_at_top,_rgba(246,196,83,0.08),_transparent_28%),linear-gradient(180deg,_#0a0b12_0%,_#090c15_100%)]
```

Isso cria duas camadas:

1. `radial-gradient(circle_at_top, rgba(246,196,83,0.08), transparent 28%)`
2. `linear-gradient(180deg, #0a0b12 0%, #090c15 100%)`

Explicacao:

- a primeira camada adiciona um brilho dourado muito leve no topo
- a segunda camada cria uma progressao vertical do fundo

Resultado:

- o site fica profundo sem precisar de imagem
- a parte superior parece mais viva

### 4.3 Fundo em grade sutil

Configurado em [tailwind.config.ts](/home/fstation/Documentos/otaku-scope/tailwind.config.ts):

```ts
"grid-fade":
  "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)"
```

Complementado em [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css):

```css
.grid-fade {
  background-size: 28px 28px;
}
```

Uso:

- hero principal

Motivo:

- inserir textura quase invisivel
- quebrar a monotonia do gradiente

## 5. Sistema de paineis

Classe central:

- `.panel`

Definida em [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css):

```css
.panel {
  @apply rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md;
}
```

Essa e a classe mais importante do sistema visual.

Ela cria:

- borda arredondada grande
- borda clara sutil
- fundo branco muito transparente sobre dark mode
- desfoque de fundo

Interpretacao visual:

- look de glassmorphism moderado
- sem exagero
- com boa legibilidade

Por que essa classe foi criada:

- muitos blocos do site repetem exatamente esse padrao
- centralizar isso evita repeticao

Onde ela aparece:

- hero
- cards
- navegações internas
- busca
- empty state
- cards de episodio
- painel de personagem
- grafo

## 6. Tipografia

### Fontes

Definidas em [src/app/layout.tsx](/home/fstation/Documentos/otaku-scope/src/app/layout.tsx):

- `Sora`
- `Space Grotesk`

### Distribuicao

Em [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css):

```css
body {
  font-family: var(--font-body), sans-serif;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: var(--font-display), sans-serif;
}
```

O que isso significa:

- textos corridos usam `Sora`
- titulos usam `Space Grotesk`

### Por que essa dupla

`Sora`:

- mais limpa para leitura media e longa
- funciona bem em dark mode

`Space Grotesk`:

- mais expressiva
- combina com tema de tecnologia, mapa e universo anime

## 7. Hierarquia tipografica

Exemplos atuais:

- hero: `text-4xl sm:text-5xl lg:text-6xl`
- titulos de secao: `text-3xl sm:text-4xl`
- titulos de card: `text-2xl`
- subtitulos pequenos: `text-xs uppercase tracking-[0.24em]`
- corpo normal: `text-sm leading-6` ou `text-base leading-7`
- textos mais respirados: `text-lg leading-8`

Padrao observado:

- titulos grandes usam pesos fortes e pouco tracking
- labels pequenas usam uppercase com tracking alto
- textos explicativos usam opacidade reduzida para nao competir com titulos

## 8. Uso de opacidade

O projeto usa muito `text-white/*`, `bg-white/*` e `border-white/*`.

Exemplos:

- `text-white/70`
- `text-white/65`
- `text-white/55`
- `text-white/45`
- `bg-white/10`
- `bg-white/5`
- `border-white/10`
- `border-white/20`

Por que isso foi importante:

- em dark mode, opacidade bem calibrada cria hierarquia sem precisar inventar mil cores
- o mesmo branco pode ter varias funcoes narrativas

Leitura pratica:

- `text-white`: ponto maximo de foco
- `text-white/70`: texto principal secundario
- `text-white/65`: texto de apoio
- `text-white/55` e `text-white/45`: meta-info, labels, datas, apoio visual

## 9. Gradientes

### 9.1 Gradiente da marca

No header:

```tsx
bg-gradient-to-br from-gold via-ember to-cyan
```

Leitura:

- comeca quente
- passa pelo coral
- termina no azul

Motivo:

- sintetiza a identidade visual do produto em um unico bloco

### 9.2 Gradientes por anime

Exemplo em [content/animes/jujutsu-kaisen/index.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/index.ts):

```ts
coverGradient: "from-[#1d243d] via-[#45163e] to-[#d9603b]"
```

Esse gradiente e usado em:

- hero principal
- card do anime
- banner da pagina do anime

Por que armazenar isso no conteudo:

- faz parte da identidade daquele anime
- evita hardcode visual dentro do componente
- cada anime novo pode ganhar sua propria assinatura

### 9.3 Gradientes dos personagens

Exemplo em [content/animes/jujutsu-kaisen/personagens.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/personagens.ts):

- `from-[#ff9259] to-[#f44336]`
- `from-[#1d4ed8] to-[#111827]`
- `from-[#87e3ff] to-[#3b82f6]`

Uso:

- topo dos cards de personagem
- painel de detalhe

Motivo:

- cada personagem ganha bloco cromatico proprio
- a interface fica mais memoravel mesmo sem retrato

## 10. Bordas e raio

Padroes usados:

- `rounded-full`
- `rounded-2xl`
- `rounded-3xl`

Significado:

- `rounded-full`: chips, botoes pill, nav secundaria
- `rounded-2xl`: blocos menores como input e logo
- `rounded-3xl`: paineis principais

Decisao visual:

- bordas bem arredondadas reforcam o look moderno e amigavel
- combinam com superfícies translúcidas

## 11. Espacamento

Padroes muito usados:

- `gap-2`, `gap-3`, `gap-4`, `gap-6`, `gap-8`
- `p-5`, `p-6`, `p-8`, `p-10`, `p-12`
- `space-y-3`, `space-y-4`, `space-y-6`, `space-y-8`, `space-y-10`, `space-y-16`

Logica geral:

- blocos pequenos: `p-5` ou `p-6`
- blocos premium como hero: `p-8` a `p-12`
- secoes inteiras: `space-y-8` ou mais

Motivo:

- o site tem conteudo textual
- sem espaco, o dark mode ficaria pesado

## 12. Hover e movimento

O projeto usa movimento sutil.

Exemplos:

- `hover:-translate-y-1`
- `group-hover:scale-[1.03]`
- `transition`
- `duration-300`
- `duration-500`

Interpretacao:

- os cards sobem um pouco
- banners ampliam levemente
- o movimento e curto e discreto

Por que assim:

- transmite vida
- sem distrair
- sem parecer interface genérica cheia de efeito gratuito

## 13. Sombra

Configurada em [tailwind.config.ts](/home/fstation/Documentos/otaku-scope/tailwind.config.ts):

```ts
boxShadow: {
  glow: "0 20px 60px rgba(130, 210, 255, 0.16)"
}
```

Observacao honesta:

- a sombra `glow` foi preparada no tema
- mas ainda nao esta amplamente aplicada nos componentes atuais

Por que manter isso mesmo assim:

- prepara o sistema visual para proximas evolucoes
- evita refazer o tema depois

## 14. Botoes

Arquivo:

- [components/ui/button.tsx](/home/fstation/Documentos/otaku-scope/components/ui/button.tsx)

Classe base:

```tsx
inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/15
```

Leitura:

- pill button
- semi-translucido
- hover com leve subida

Variante clara usada no hero:

```tsx
bg-white text-ink hover:bg-white/90
```

Papel:

- criar CTA principal com mais contraste

## 15. Badges

Arquivo:

- [components/ui/badge.tsx](/home/fstation/Documentos/otaku-scope/components/ui/badge.tsx)

Visual:

```tsx
inline-flex items-center rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white/70
```

Leitura visual:

- pequeno
- discreto
- editorial

Uso:

- status
- eyebrow
- contexto rapido

## 16. Input de busca

Arquivo:

- [components/anime/search-view.tsx](/home/fstation/Documentos/otaku-scope/components/anime/search-view.tsx)

Classe:

```tsx
w-full rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-base text-white outline-none placeholder:text-white/35
```

Decisoes:

- `bg-black/20`: fundo mais denso que um panel comum
- `rounded-2xl`: mantem o sistema arredondado
- `placeholder:text-white/35`: placeholder sutil
- `outline-none`: remove contorno padrao do browser

Observacao:

- ainda nao existe estado de foco customizado mais sofisticado
- isso pode ser refinado depois

## 17. Cor do texto por papel

Mapa pratico:

- `text-mist`: cor base herdada no app inteiro
- `text-white`: titulos e destaques maximos
- `text-white/80`: tags importantes
- `text-white/75`: subtitulo de marca
- `text-white/70`: corpo principal
- `text-white/65`: corpo secundario
- `text-white/55`: labels discretas
- `text-white/45`: dados auxiliares
- `text-cyan`: informacao importante ou detalhe tecnico
- `text-gold`: detalhe escondido ou destaque emocional
- `text-ink`: texto sobre fundo claro

## 18. Cor da selecao de texto

Em [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css):

```css
::selection {
  background: rgba(246, 196, 83, 0.3);
  color: #fff7e1;
}
```

O que isso faz:

- fundo dourado translúcido ao selecionar texto
- texto quase creme

Motivo:

- reforcar identidade mesmo em pequenos detalhes

## 19. Scroll e box sizing

Tambem em [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css):

```css
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}
```

Impacto:

- `border-box` deixa layout mais previsivel
- `smooth` suaviza navegacao interna

## 20. Responsividade visual

Breakpoints usados com frequencia:

- `sm:`
- `md:`
- `lg:`
- `xl:`

Exemplos reais:

- `sm:text-5xl`
- `md:grid-cols-2`
- `lg:flex-row`
- `xl:grid-cols-3`

Motivo:

- o site precisa funcionar tanto em mobile quanto desktop
- a maioria das secoes foi desenhada para empilhar em telas pequenas e abrir grade em telas maiores

## 21. Cor e estilo por tipo de bloco

### Blocos de destaque

Exemplos:

- hero
- topo do anime

Caracteristicas:

- gradiente forte
- texto branco
- padding alto
- fundo enriquecido

### Blocos informativos

Exemplos:

- cards de episodio
- cards de arco
- powers
- timeline

Caracteristicas:

- `.panel`
- foco em legibilidade
- contraste por opacidade de texto

### Blocos de navegacao

Exemplos:

- header
- anime section nav
- spoiler switch

Caracteristicas:

- pill shapes
- estado ativo claro
- hover discreto

## 22. O que foi estilizado via conteudo

Nem toda estilizacao esta hardcoded no componente.

Parte da identidade visual vem do proprio conteudo:

- `coverGradient` no anime
- `accentColor` no anime
- `avatarGradient` no personagem

Por que isso foi inteligente:

- a camada de dados tambem passa a carregar identidade visual
- o componente continua generico

## 23. O que ainda nao esta totalmente explorado

Mesmo com a base pronta, ainda ha espaco para evolucao:

- sombra `glow` ainda pouco usada
- sem animacoes de entrada mais autorais
- sem imagens reais de capa
- sem tokens CSS mais extensos em `:root`
- sem estados de foco mais detalhados
- sem esquema completo de semantica cromatica para erro, sucesso e aviso

Ou seja:

- o sistema visual esta funcional e consistente
- mas ainda pode amadurecer bastante

## 24. Resumo final da identidade

Hoje a estilizacao do Otaku Scope se apoia em:

- fundo escuro profundo
- texto claro com opacidades bem dosadas
- gradientes com calor e energia
- paineis translúcidos
- titulos expressivos
- bordas arredondadas
- hover leve
- identidade visual parametrizavel por anime e personagem

Se eu tivesse que resumir em uma frase:

o estilo do site foi construído para parecer um mapa premium de universos anime, com cara moderna, legivel e cinematografica, sem escorregar para um visual frio demais ou para um exagero caotico.
