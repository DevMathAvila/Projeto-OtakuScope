# Estruturacao do Projeto Otaku Scope

Este documento explica a arquitetura do projeto, o motivo de cada camada, como os arquivos se conectam e por que as escolhas foram feitas desse jeito.

## 1. Visao geral

O projeto foi montado com a seguinte ideia central:

- a camada de conteudo fica separada da camada visual
- a UI nunca decide dados sozinha
- a logica de leitura, busca e spoiler mora fora dos componentes
- a adicao de novos animes deve acontecer quase toda dentro de `content/`

Em outras palavras, o projeto foi desenhado para ser escalavel sem virar um emaranhado de componentes com texto hardcoded.

## 2. Stack utilizada

Arquivos principais:

- [package.json](/home/fstation/Documentos/otaku-scope/package.json)
- [tsconfig.json](/home/fstation/Documentos/otaku-scope/tsconfig.json)
- [next.config.ts](/home/fstation/Documentos/otaku-scope/next.config.ts)
- [tailwind.config.ts](/home/fstation/Documentos/otaku-scope/tailwind.config.ts)
- [postcss.config.js](/home/fstation/Documentos/otaku-scope/postcss.config.js)
- [eslint.config.mjs](/home/fstation/Documentos/otaku-scope/eslint.config.mjs)

Tecnologias usadas:

- `Next.js 16`
  Porque o projeto precisa de App Router, SSG, boas rotas e base forte para SEO.
- `React 19`
  Porque o Next moderno depende disso e porque a interface usa componentes interativos.
- `TypeScript`
  Porque o projeto gira em torno de dados estruturados por anime, personagem, relacao, poder e episodio.
- `Tailwind CSS`
  Porque a composicao visual fica rapida, consistente e reutilizavel.
- `react-force-graph-2d`
  Porque o projeto precisava de uma visualizacao de relacoes em formato de grafo.
- `clsx`
  Porque simplifica composicao de classes condicionais.

## 3. Esqueleto de pastas

### `content/`

Arquivos:

- [content/tipos.ts](/home/fstation/Documentos/otaku-scope/content/tipos.ts)
- [content/animes/index.ts](/home/fstation/Documentos/otaku-scope/content/animes/index.ts)
- [content/animes/jujutsu-kaisen/index.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/index.ts)
- [content/animes/jujutsu-kaisen/arcos.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/arcos.ts)
- [content/animes/jujutsu-kaisen/episodios.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/episodios.ts)
- [content/animes/jujutsu-kaisen/personagens.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/personagens.ts)
- [content/animes/jujutsu-kaisen/relacoes.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/relacoes.ts)
- [content/animes/jujutsu-kaisen/poderes.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/poderes.ts)
- [content/animes/jujutsu-kaisen/timeline.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/timeline.ts)
- [content/animes/jujutsu-kaisen/easter-eggs.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/easter-eggs.ts)
- [content/animes/jujutsu-kaisen/all.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/all.ts)

Funcao:

- armazenar dados estaticos
- separar conteudo por responsabilidade
- permitir adicionar anime novo sem alterar a UI

Por que essa camada existe:

- evita texto preso dentro de componente
- permite reuso dos mesmos componentes para varios animes
- facilita manutencao editorial
- deixa o projeto pronto para migrar no futuro para CMS, banco ou pipeline de conteudo

### `src/lib/`

Arquivos:

- [src/lib/getAnime.ts](/home/fstation/Documentos/otaku-scope/src/lib/getAnime.ts)
- [src/lib/busca.ts](/home/fstation/Documentos/otaku-scope/src/lib/busca.ts)
- [src/lib/spoiler.ts](/home/fstation/Documentos/otaku-scope/src/lib/spoiler.ts)
- [src/lib/utils.ts](/home/fstation/Documentos/otaku-scope/src/lib/utils.ts)

Funcao:

- concentrar funcoes puras
- fazer leitura dos dados
- aplicar filtro de spoiler
- gerar resultados de busca
- oferecer utilitarios reaproveitaveis

Por que essa camada existe:

- a UI nao deve filtrar dado manualmente em todo componente
- a regra de negocio fica isolada
- testes futuros ficam mais simples

### `hooks/`

Arquivos:

- [hooks/useSpoilerLevel.tsx](/home/fstation/Documentos/otaku-scope/hooks/useSpoilerLevel.tsx)
- [hooks/usePersonagem.ts](/home/fstation/Documentos/otaku-scope/hooks/usePersonagem.ts)

Funcao:

- encapsular estado do lado cliente
- persistir preferencia de spoiler
- controlar personagem ativo no painel de personagens

Por que isso foi separado:

- evita espalhar `useState` e `localStorage` em varios componentes
- transforma comportamento repetido em API limpa

### `components/`

Subpastas:

- `components/ui/`
- `components/layout/`
- `components/anime/`
- `components/personagem/`
- `components/episodio/`

Funcao:

- `ui`: pecas pequenas e reutilizaveis
- `layout`: estrutura global do app
- `anime`: blocos mais amplos ligados a paginas de anime
- `personagem`: ficha, grid e grafo
- `episodio`: cards de episodio

Por que isso foi organizado assim:

- separa componentes genericos dos componentes de dominio
- reduz acoplamento
- facilita extensao futura

### `src/app/`

Arquivos e rotas:

- [src/app/layout.tsx](/home/fstation/Documentos/otaku-scope/src/app/layout.tsx)
- [src/app/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/page.tsx)
- [src/app/animes/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/page.tsx)
- [src/app/animes/[slug]/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/[slug]/page.tsx)
- [src/app/animes/[slug]/episodios/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/[slug]/episodios/page.tsx)
- [src/app/animes/[slug]/personagens/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/[slug]/personagens/page.tsx)
- [src/app/busca/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/busca/page.tsx)
- [src/app/not-found.tsx](/home/fstation/Documentos/otaku-scope/src/app/not-found.tsx)

Funcao:

- definir rotas
- servir paginas estaticas e paginas SSG
- fazer o encaixe entre dados e componentes

Por que App Router:

- layout persistente
- suporte nativo a rotas aninhadas
- boa separacao entre server e client components

## 4. Fluxo da arquitetura

O fluxo real funciona assim:

1. O conteudo nasce em `content/`.
2. A camada `lib/` le esse conteudo.
3. Os hooks cuidam de estado do navegador.
4. Os componentes renderizam blocos visuais.
5. As paginas em `src/app/` montam a experiencia final.

Exemplo pratico:

1. `content/animes/jujutsu-kaisen/personagens.ts` define os personagens.
2. `src/lib/spoiler.ts` decide quais personagens podem aparecer conforme o nivel.
3. `components/personagem/personagem-grid.tsx` mostra o grid e o painel lateral.
4. `src/app/animes/[slug]/page.tsx` injeta isso na rota do anime.

## 5. Tipagem do dominio

Arquivo central:

- [content/tipos.ts](/home/fstation/Documentos/otaku-scope/content/tipos.ts)

Tipos importantes:

- `SpoilerLevel`
- `SpoilerText`
- `AnimeMeta`
- `Arc`
- `Episode`
- `Character`
- `Relation`
- `Power`
- `TimelineEvent`
- `EasterEgg`
- `AnimeContent`

Por que isso importa:

- garante consistencia entre conteudo e UI
- impede esquecer campos obrigatorios
- ajuda autocomplete e manutencao
- deixa claro o contrato da plataforma

## 6. Agregacao do anime

Arquivo:

- [content/animes/jujutsu-kaisen/all.ts](/home/fstation/Documentos/otaku-scope/content/animes/jujutsu-kaisen/all.ts)

Papel dele:

- juntar todos os arquivos daquele anime num objeto `AnimeContent`

Por que isso foi feito:

- a UI precisa consumir um unico objeto coerente
- a adicao de novo anime fica padronizada

Depois disso:

- [content/animes/index.ts](/home/fstation/Documentos/otaku-scope/content/animes/index.ts) registra os animes disponiveis

Esse arquivo funciona como catalogo global.

## 7. Camada de leitura de anime

Arquivo:

- [src/lib/getAnime.ts](/home/fstation/Documentos/otaku-scope/src/lib/getAnime.ts)

Responsabilidades:

- `getAnimeSlugs()`
- `getAnimeList()`
- `getAnimeBySlug()`
- `getAnimeWithSpoilers()`

Por que isso existe:

- centraliza o acesso ao catalogo
- evita buscar direto em `content/` a partir de toda parte do app

## 8. Sistema de spoiler

Arquivos:

- [hooks/useSpoilerLevel.tsx](/home/fstation/Documentos/otaku-scope/hooks/useSpoilerLevel.tsx)
- [src/lib/spoiler.ts](/home/fstation/Documentos/otaku-scope/src/lib/spoiler.ts)
- [components/layout/spoiler-provider.tsx](/home/fstation/Documentos/otaku-scope/components/layout/spoiler-provider.tsx)
- [components/layout/spoiler-level-switch.tsx](/home/fstation/Documentos/otaku-scope/components/layout/spoiler-level-switch.tsx)

Fluxo:

1. O provider sobe no layout global.
2. O switch no header muda o nivel.
3. O valor e salvo em `localStorage`.
4. Os client components leem esse valor.
5. `filterSpoilers()` filtra arcos, episodios, personagens, relacoes, poderes, timeline e easter eggs.

Por que foi usado `useSyncExternalStore`:

- e um jeito mais correto de sincronizar estado com `localStorage`
- evita o padrao de `setState` dentro de `useEffect`
- combina melhor com as regras atuais do React e ESLint

Constantes importantes no hook:

- `STORAGE_KEY = "otaku-scope:spoiler-level"`
- `EVENT_NAME = "otaku-scope:spoiler-change"`

O que cada uma faz:

- `STORAGE_KEY`: nome da chave persistida no navegador
- `EVENT_NAME`: evento customizado disparado para atualizar a interface na mesma aba

## 9. Busca global

Arquivo:

- [src/lib/busca.ts](/home/fstation/Documentos/otaku-scope/src/lib/busca.ts)

O que foi implementado:

- busca simples por texto
- procura em anime, personagem e evento
- respeita o nivel de spoiler

Por que desse jeito:

- entrega um MVP rapido
- permite futura troca por fuzzy search sem reescrever a pagina inteira

## 10. Componentes e responsabilidade

### `components/ui/`

Arquivos:

- [components/ui/badge.tsx](/home/fstation/Documentos/otaku-scope/components/ui/badge.tsx)
- [components/ui/button.tsx](/home/fstation/Documentos/otaku-scope/components/ui/button.tsx)
- [components/ui/section-title.tsx](/home/fstation/Documentos/otaku-scope/components/ui/section-title.tsx)
- [components/ui/empty-state.tsx](/home/fstation/Documentos/otaku-scope/components/ui/empty-state.tsx)

Esses componentes existem para:

- padronizar visual
- evitar repeticao de classes
- deixar o layout mais facil de manter

### `components/layout/`

Arquivos:

- [components/layout/header.tsx](/home/fstation/Documentos/otaku-scope/components/layout/header.tsx)
- [components/layout/footer.tsx](/home/fstation/Documentos/otaku-scope/components/layout/footer.tsx)
- [components/layout/spoiler-provider.tsx](/home/fstation/Documentos/otaku-scope/components/layout/spoiler-provider.tsx)
- [components/layout/spoiler-level-switch.tsx](/home/fstation/Documentos/otaku-scope/components/layout/spoiler-level-switch.tsx)

Esses componentes montam o shell persistente do site.

### `components/anime/`

Arquivos:

- [components/anime/anime-hero.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-hero.tsx)
- [components/anime/anime-card.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-card.tsx)
- [components/anime/anime-section-nav.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-section-nav.tsx)
- [components/anime/anime-detail-view.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-detail-view.tsx)
- [components/anime/anime-episodes-view.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-episodes-view.tsx)
- [components/anime/anime-characters-view.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-characters-view.tsx)
- [components/anime/search-view.tsx](/home/fstation/Documentos/otaku-scope/components/anime/search-view.tsx)

Esses componentes existem para:

- encapsular blocos grandes de tela
- separar a view interativa da pagina server

### `components/personagem/`

Arquivos:

- [components/personagem/personagem-card.tsx](/home/fstation/Documentos/otaku-scope/components/personagem/personagem-card.tsx)
- [components/personagem/personagem-grid.tsx](/home/fstation/Documentos/otaku-scope/components/personagem/personagem-grid.tsx)
- [components/personagem/personagem-modal.tsx](/home/fstation/Documentos/otaku-scope/components/personagem/personagem-modal.tsx)
- [components/personagem/personagem-grafo.tsx](/home/fstation/Documentos/otaku-scope/components/personagem/personagem-grafo.tsx)

Por que ficaram separados:

- personagem e uma subarea forte do produto
- tende a crescer bastante
- merecia isolamento proprio

### `components/episodio/`

Arquivo:

- [components/episodio/episode-card.tsx](/home/fstation/Documentos/otaku-scope/components/episodio/episode-card.tsx)

Motivo:

- o card de episodio pode reaparecer em home, pagina de anime e pagina de episodios

## 11. Server components e client components

Exemplo:

- [src/app/animes/[slug]/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/[slug]/page.tsx) e server component
- [components/anime/anime-detail-view.tsx](/home/fstation/Documentos/otaku-scope/components/anime/anime-detail-view.tsx) e client component

Por que essa divisao foi usada:

- a pagina server resolve a rota e o dado base
- a view client usa hooks como `useSpoilerLevel`
- isso evita misturar `notFound()` e `useState` no mesmo arquivo

Essa divisao tambem aparece em:

- pagina de episodios
- pagina de personagens
- pagina de busca

## 12. Alias de import

Configurados em:

- [tsconfig.json](/home/fstation/Documentos/otaku-scope/tsconfig.json)

Exemplos:

- `@/components/*`
- `@/content/*`
- `@/hooks/*`
- `@/lib/*`

Por que isso foi adicionado:

- evita imports relativos gigantes
- deixa a leitura do codigo mais clara

## 13. Estilo global e infraestrutura visual

Arquivos:

- [src/app/globals.css](/home/fstation/Documentos/otaku-scope/src/app/globals.css)
- [tailwind.config.ts](/home/fstation/Documentos/otaku-scope/tailwind.config.ts)

O que foi centralizado:

- cores principais
- fontes
- classe utilitaria `.panel`
- fundo customizado em grade
- `color-scheme: dark`

Por que isso ajuda:

- consistencia visual
- menos repeticao
- manutencao mais facil

## 14. SSG e revalidate

Rotas com revalidacao:

- [src/app/animes/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/page.tsx)
- [src/app/animes/[slug]/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/[slug]/page.tsx)
- [src/app/animes/[slug]/episodios/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/[slug]/episodios/page.tsx)
- [src/app/animes/[slug]/personagens/page.tsx](/home/fstation/Documentos/otaku-scope/src/app/animes/[slug]/personagens/page.tsx)

Foi definido:

- `export const revalidate = 3600`

O que significa:

- a pagina pode ser regenerada a cada 1 hora

Por que isso combina com o produto:

- o site tem dados estaticos
- mas tambem quer suportar atualizacoes frequentes

## 15. Por que o projeto esta pronto para escalar

Hoje, para adicionar um novo anime, a ideia e:

1. criar `content/animes/novo-anime/`
2. repetir os arquivos de dominio
3. exportar em `all.ts`
4. registrar em `content/animes/index.ts`

Sem precisar:

- alterar a home
- reescrever card
- criar uma nova pagina inteira do zero
- mudar logica de spoiler

Esse e o grande objetivo arquitetural desse esqueleto.

## 16. O que ainda nao existe

Para a documentacao ficar honesta, vale registrar:

- ainda nao existe integracao com banco
- ainda nao existe CMS
- ainda nao existe painel admin
- ainda nao existe autenticacao
- ainda nao existe feature de chat
- ainda nao existe pagina especifica de teorias
- ainda nao existe pasta `public/` com imagens reais

Ou seja: a fundacao esta pronta, mas ainda e a fase de base do produto.

## 17. Resumo final

O projeto foi estruturado para ser:

- tipado
- modular
- editorialmente escalavel
- visualmente consistente
- preparado para SSG e ISR
- seguro contra acoplamento entre conteudo e UI

Se voce olhar o esqueleto inteiro, a decisao principal foi sempre a mesma:

separar dado, logica, estado e interface para que o crescimento do Otaku Scope nao dependa de retrabalho estrutural.
