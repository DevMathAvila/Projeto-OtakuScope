# Covers dos cards

Coloque aqui as imagens pequenas usadas nos cards da seção "Mapa rapido".

Estrutura atual:

- `public/covers/jujutsu-kaisen/card.jpg`
- `public/covers/gachiakuta/card.jpg`
- `public/covers/hells-paradise/card.jpg`

Se quiser trocar por imagem real:

1. mantenha o arquivo dentro da pasta do anime
2. pode usar `.png`, `.jpg`, `.webp` ou `.svg`
3. ajuste apenas `coverImageSrc` no `index.ts` do anime se mudar a extensao

Exemplo:

- `/covers/jujutsu-kaisen/card.webp`

Importante:

- imagem vai em `public/covers/...`
- texto e metadados ficam em `content/animes/.../index.ts`
- nunca coloque imagem dentro de `index.ts`
