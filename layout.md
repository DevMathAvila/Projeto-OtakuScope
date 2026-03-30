# Layout da Aplicacao

Este documento explica o layout visual do projeto, onde ele esta no codigo, como os blocos se conectam e como o Tailwind entra nessa estrutura.

## 1. Observacao importante sobre "layout do chat"

No estado atual do projeto, nao existe uma feature de chat implementada.

Entao este arquivo documenta:

- o layout global do aplicativo
- a estrutura visual das paginas
- os blocos interativos que existem hoje
- o encaixe entre layout, Tailwind e componentes

Se no futuro voce criar um chat real, o ideal e fazer um `layout-chat.md` separado.

## 2. Arquivo mestre do layout

Arquivo principal:

- [src/app/layout.tsx](/home/fstation/Documentos/otaku-scope/src/app/layout.tsx)

Esse arquivo e o shell global do app.

Ele faz quatro coisas centrais:

1. define `html` e `body`
2. injeta fontes globais
3. sobe o `SpoilerProvider`
4. encaixa `Header`, `main` e `Footer`

Estrutura simplificada:

```tsx
<html>
  <body>
    <SpoilerProvider>
      <div>
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
    </SpoilerProvider>
  </body>
</html>
```

Por que isso esta aqui:

- porque `layout.tsx` no App Router e o lugar certo para tudo que deve persistir entre rotas
- header e footer nao devem remontar a cada navegacao
- o provider do spoiler precisa envolver toda a aplicacao

## 3. Como o layout global foi montado

Trecho importante do `body`:

```tsx
<body className={`${sora.variable} ${spaceGrotesk.variable} bg-ink text-mist`}>
```

O que isso faz:

- injeta a variavel CSS da fonte de corpo
- injeta a variavel CSS da fonte de display
- define fundo base `bg-ink`
- define cor de texto base `text-mist`

Variaveis usadas:

- `--font-body`
- `--font-display`

Essas variaveis sao criadas pelo `next/font/google`.

## 4. Fontes aplicadas no layout

No mesmo arquivo:

```tsx
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-body"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});
```

Motivo da escolha:

- `Sora` ficou para corpo do texto porque segura melhor leitura continua
- `Space Grotesk` ficou para titulos porque tem mais personalidade visual

Conexao com CSS global:

- em [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css), `body` usa `var(--font-body)`
- em [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css), `h1` a `h6` usam `var(--font-display)`

## 5. Container principal da aplicacao

Trecho:

```tsx
<div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(246,196,83,0.08),_transparent_28%),linear-gradient(180deg,_#0a0b12_0%,_#090c15_100%)]">
```

Explicacao:

- `min-h-screen`: garante altura minima da tela
- `bg-[...]`: aplica um fundo composto por duas camadas

Camadas do fundo:

1. gradiente radial no topo
2. gradiente linear vertical no fundo todo

Por que isso foi usado:

- evita visual chapado
- da atmosfera sem depender de imagem
- cria identidade visual mais cinematografica

## 6. Main content area

Trecho:

```tsx
<main className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-16 pt-24 sm:px-6 lg:px-8">
```

O que cada classe faz:

- `mx-auto`: centraliza horizontalmente
- `flex flex-col`: organiza conteudo em coluna
- `w-full`: ocupa toda a largura disponivel
- `max-w-7xl`: limita largura maxima
- `px-4 sm:px-6 lg:px-8`: padding horizontal responsivo
- `pb-16`: espacamento inferior
- `pt-24`: espacamento superior para compensar o header fixo

Por que esta aqui:

- o header e `fixed`
- sem `pt-24`, o topo das paginas ficaria escondido atras dele

## 7. Header

Arquivo:

- [components/layout/header.tsx](/home/fstation/Documentos/otaku-scope/components/layout/header.tsx)

O header tem tres blocos:

1. marca
2. navegacao
3. seletor de spoiler

### 7.1 Casca do header

Classe do elemento:

```tsx
fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090b11]/80 backdrop-blur-xl
```

Significado:

- `fixed`: prende o header no topo
- `inset-x-0 top-0`: ocupa a largura horizontal e encosta no topo
- `z-50`: garante sobreposicao alta
- `border-b border-white/10`: linha inferior sutil
- `bg-[#090b11]/80`: fundo quase preto com transparencia
- `backdrop-blur-xl`: desfoca o conteudo que passa atras

Motivo:

- criar efeito de vidro escuro
- manter navegacao sempre acessivel

### 7.2 Container interno do header

Classe:

```tsx
mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8
```

Funcao:

- segue a mesma largura do `main`
- alinha horizontalmente
- distribui conteudo entre esquerda e direita

### 7.3 Marca

O bloco da marca tem:

- um selo `OS`
- nome `Otaku Scope`
- subtitulo `Mapa vivo de animes`

O quadrado do logo usa:

```tsx
bg-gradient-to-br from-gold via-ember to-cyan text-ink
```

Por que:

- resume a paleta principal em um unico ponto de impacto
- contrasta com o header escuro

### 7.4 Navegacao

Itens:

- `/`
- `/animes`
- `/busca`

Como o item ativo funciona:

- `usePathname()` pega a rota atual
- `cn()` monta a classe condicional

Arquivo do utilitario:

- [src/lib/utils.ts](/home/fstation/Documentos/otaku-scope/src/lib/utils.ts)

Se o caminho bate, entra:

```tsx
bg-white/10 text-white
```

Se nao bate, fica:

```tsx
text-white/70 hover:bg-white/10 hover:text-white
```

### 7.5 Responsividade do menu

Classe do nav:

```tsx
hidden items-center gap-2 md:flex
```

Isso quer dizer:

- em telas pequenas o menu central some
- em `md` para cima ele aparece

Observacao:

- hoje nao existe menu hamburguer mobile
- isso e um proximo passo possivel

## 8. Seletor de spoiler

Arquivos:

- [components/layout/spoiler-level-switch.tsx](/home/fstation/Documentos/otaku-scope/components/layout/spoiler-level-switch.tsx)
- [hooks/useSpoilerLevel.tsx](/home/fstation/Documentos/otaku-scope/hooks/useSpoilerLevel.tsx)

Esse bloco mora no header porque:

- e um controle global
- afeta praticamente toda a navegacao

### 8.1 Estrutura visual

Container:

```tsx
panel flex items-center gap-1 rounded-full p-1
```

Isso usa a classe utilitaria `.panel`, definida em:

- [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css)

`.panel` aplica:

- `rounded-3xl`
- `border border-white/10`
- `bg-white/5`
- `backdrop-blur-md`

Depois o proprio switch sobrescreve parte da geometria com:

- `rounded-full`
- `p-1`

Cada botao usa:

```tsx
rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/55 transition
```

Quando ativo:

```tsx
bg-white text-ink
```

O contraste do estado ativo foi pensado para:

- ficar obvio
- parecer um chip selecionado

## 9. Footer

Arquivo:

- [components/layout/footer.tsx](/home/fstation/Documentos/otaku-scope/components/layout/footer.tsx)

Classe:

```tsx
border-t border-white/10 px-4 py-8 text-center text-sm text-white/45 sm:px-6 lg:px-8
```

Papel:

- fechar visualmente a pagina
- manter alinhamento horizontal com o resto do shell
- reforcar o tom editorial do produto

## 10. Layout da Home

Arquivo:

- [src/app/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/page.tsx)

Estrutura:

1. hero principal
2. secao de cards de anime
3. secao de tres cards de valor

Wrapper geral:

```tsx
<div className="space-y-16">
```

Motivo:

- controlar respiro vertical entre grandes blocos

### 10.1 Hero principal

Arquivo:

- [components/anime/anime-hero.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-hero.tsx)

Camadas:

1. `section.panel`
2. overlay de grade
3. overlay de gradiente do anime
4. conteudo real em `relative`

Trechos importantes:

```tsx
<section className="panel relative overflow-hidden">
<div className="absolute inset-0 bg-grid-fade grid-fade opacity-20" />
<div className={`absolute inset-0 bg-gradient-to-br ${anime.coverGradient} opacity-30`} />
```

Por que isso existe:

- `relative` cria referencia para as camadas absolutas
- `overflow-hidden` impede vazamento visual
- a grade cria textura leve
- o gradiente do anime personaliza cada hero

Container interno:

```tsx
relative flex flex-col gap-8 p-8 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-12
```

O que significa:

- mobile: coluna
- desktop: linha
- mais espacamento em telas maiores

### 10.2 Cards de anime

Arquivo:

- [components/anime/anime-card.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-card.tsx)

Grid na home:

```tsx
grid gap-6 md:grid-cols-2 xl:grid-cols-3
```

Motivo:

- 1 coluna em telas menores
- 2 em medias
- 3 em largas

Card:

```tsx
group panel overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-white/20
```

O que cada parte faz:

- `group`: libera efeitos encadeados em filhos
- `panel`: borda e fundo base
- `overflow-hidden`: corta zoom do banner
- `hover:-translate-y-1`: sobe levemente
- `hover:border-white/20`: reforca destaque no hover

Banner do card:

```tsx
h-52 w-full bg-gradient-to-br ${anime.coverGradient} transition duration-500 group-hover:scale-[1.03]
```

Por que:

- cria bloco visual forte sem imagem real
- o `group-hover` faz um zoom sutil

## 11. Layout da pagina do anime

Arquivos:

- [src/app/animes/[slug]/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/[slug]/page.tsx)
- [components/anime/anime-detail-view.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-detail-view.tsx)

Importante:

- a pagina server resolve o anime pelo slug
- a view client aplica spoiler e renderiza a interface

Estrutura visual da tela:

1. banner/topo do anime
2. navegacao interna
3. arcos
4. personagens
5. grafo
6. episodios
7. poderes e timeline lado a lado
8. easter eggs

Wrapper geral:

```tsx
<div className="space-y-10">
```

### 11.1 Topo do anime

Estrutura:

- faixa com gradiente
- tags
- titulo
- sinopse
- navegacao secundaria

Faixa:

```tsx
<div className={`h-64 bg-gradient-to-br ${safeAnime.meta.coverGradient}`} />
```

Motivo:

- funciona como banner sem depender de assets reais
- cria assinatura visual por anime

### 11.2 Navegacao interna

Arquivo:

- [components/anime/anime-section-nav.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-section-nav.tsx)

Papel:

- agir como subnav contextual
- indicar em que secao do universo do anime o usuario esta

Visual:

```tsx
panel flex flex-wrap gap-2 p-2
```

Comportamento:

- se o item atual bate com `currentHref`, recebe `bg-white text-ink`
- os demais ficam com hover suave

## 12. Layout da area de personagens

Arquivos:

- [components/personagem/personagem-grid.tsx](/home/fstation/Documentos/otaku-scope/components/personagem/personagem-grid.tsx)
- [components/personagem/personagem-card.tsx](/home/fstation/Documentos/otaku-scope/components/personagem/personagem-card.tsx)
- [components/personagem/personagem-modal.tsx](/home/fstation/Documentos/otaku-scope/components/personagem/personagem-modal.tsx)

Grid principal:

```tsx
grid gap-6 lg:grid-cols-[1.2fr_0.8fr]
```

Leitura disso:

- em telas pequenas vira uma coluna
- em `lg` vira layout de duas colunas assimetricas
- esquerda maior para lista
- direita menor para painel de detalhe

Por que assim:

- o usuario precisa varrer varios personagens
- mas tambem precisa de um painel fixo de leitura

Grid interno dos cards:

```tsx
grid gap-4 sm:grid-cols-2
```

Isso cria:

- 1 coluna em telas pequenas
- 2 colunas em telas maiores

### 12.1 Card de personagem

Visual:

```tsx
panel group flex h-full flex-col gap-4 p-5 text-left transition hover:-translate-y-1 hover:border-white/20
```

Papel:

- parecer clicavel
- manter consistencia com anime card

### 12.2 Painel lateral do personagem

O `personagem-modal` hoje nao e um modal de overlay real.

Na pratica, ele funciona como:

- painel lateral fixo dentro do grid

Por que o nome ficou assim:

- semanticamente ele representa uma ficha expandida
- mas visualmente esta implementado como painel encaixado

Isso e importante para nao gerar confusao futuras.

## 13. Layout do grafo

Arquivo:

- [components/personagem/personagem-grafo.tsx](/home/fstation/Documentos/otaku-scope/components/personagem/personagem-grafo.tsx)

Wrapper:

```tsx
panel h-[420px] overflow-hidden p-3
```

Motivo:

- altura fixa controlada
- corte limpo do canvas
- area previsivel para o force graph

O grafo usa:

- import dinamico com `ssr: false`

Por que:

- essa biblioteca depende do browser
- nao faz sentido renderizar no servidor

## 14. Layout de episodios

Arquivo:

- [components/episodio/episode-card.tsx](/home/fstation/Documentos/otaku-scope/components/episodio/episode-card.tsx)

Card:

```tsx
panel flex h-full flex-col gap-4 p-6
```

Objetivo:

- manter equilibrio entre titulo, resumo, analise e impacto futuro
- deixar leitura vertical clara

Nas telas:

- a pagina detalhada usa dois cards por linha em `lg`
- a home usa so os ultimos quatro episodios

## 15. Layout da busca

Arquivos:

- [src/app/busca/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/busca/page.tsx)
- [components/anime/search-view.tsx](/home/fstation/Documentos/otaku-scope/components/anime/search-view.tsx)

Estrutura:

1. titulo da secao
2. input
3. resultados ou estado vazio

Input:

```tsx
w-full rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-base text-white outline-none placeholder:text-white/35
```

Motivos:

- largura total para facilitar busca
- fundo escuro translucidado
- placeholder discreto

Estado vazio:

- usa [components/ui/empty-state.tsx](/home/fstation/Documentos/otaku-scope/components/ui/empty-state.tsx)

Isso evita duplicar bloco de feedback visual.

## 16. Componente `SectionTitle`

Arquivo:

- [components/ui/section-title.tsx](/home/fstation/Documentos/otaku-scope/components/ui/section-title.tsx)

Esse componente foi criado para padronizar cabecalhos de secao.

Estrutura:

1. `Badge` pequeno no topo
2. titulo grande
3. descricao

Classes principais:

- `max-w-3xl`
- `gap-4`
- `text-3xl sm:text-4xl`
- `text-white/70`

Por que isso ajuda no layout:

- reduz ruido visual
- cria ritmo consistente entre secoes
- evita cada pagina inventar um cabecalho diferente

## 17. Componente `Badge`

Arquivo:

- [components/ui/badge.tsx](/home/fstation/Documentos/otaku-scope/components/ui/badge.tsx)

Ele aparece em:

- hero
- titulos de secao
- status de anime
- tags contextuais

Visual:

```tsx
inline-flex items-center rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white/70
```

Ele ajuda o layout a:

- marcar hierarquia
- separar contexto sem precisar de blocos grandes

## 18. Ligacao com Tailwind

O Tailwind entra em tres niveis:

### 18.1 Nivel de configuracao

Arquivo:

- [tailwind.config.ts](/home/fstation/Documentos/otaku-scope/tailwind.config.ts)

La ficam:

- caminhos de scan do Tailwind
- cores customizadas
- sombra customizada
- background customizado

### 18.2 Nivel global

Arquivo:

- [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css)

La ficam:

- reset leve
- fonte global
- `.panel`
- `.grid-fade`

### 18.3 Nivel de componente

Cada componente tem classes inline para:

- espacamento
- grid
- tipografia
- hover
- responsividade
- transicoes

Esse modelo foi escolhido porque:

- o Tailwind funciona melhor quando a decisao visual mora perto do markup
- mas algumas pecas recorrentes foram puxadas para utilitarios como `.panel`

## 19. Variaveis e nomes importantes

### Variaveis de fonte

- `--font-body`
- `--font-display`

### Constantes de spoiler

- `STORAGE_KEY`
- `EVENT_NAME`

### Nomes de cor Tailwind customizados

- `ink`
- `mist`
- `ember`
- `cyan`
- `gold`
- `panel`

### Classe utilitaria global

- `.panel`
- `.grid-fade`

## 20. Resumo final

O layout atual do projeto foi pensado como um shell de aplicacao editorial:

- header fixo no topo
- conteudo centralizado e responsivo
- secoes em blocos bem espaçados
- visual escuro com camadas translúcidas
- componentes reaproveitaveis para manter consistencia

E o ponto mais importante:

o projeto ainda nao tem um chat, entao o "layout do chat" que existe hoje na pratica e o layout do app que receberia futuras features, inclusive uma interface de conversa, sem precisar reescrever toda a casca visual.
