# Como adicionar fotos

Coloque o arquivo na pasta do serviço: `gestante`, `newborn`, `infantil` ou `parto`. A página se atualiza sozinha.

| Nome do arquivo | Onde aparece |
|---|---|
| `capa-descricao.webp` | Topo da página e fundo do convite final. Horizontal, 1920 px de largura |
| `historia-descricao.webp` | Ao lado do texto de abertura. Vertical, 1000 px de largura |
| `01-descricao.webp`, `02-descricao.webp` | Galeria, na ordem dos números. 1000 px de largura |

Para a galeria da página inicial, coloque os arquivos `01-descricao.webp`, `02-descricao.webp` em `home`. A seção aparece quando houver a primeira foto.

- A descrição do nome vira o texto alternativo da foto. Exemplo: `03-newborn-vaqueiro-sanfona.webp`.
- Aceita webp, jpg, png e avif. Webp com menos de 300 KB deixa o site mais rápido.
- Evite nome de cliente no arquivo.
- No `npm run dev`, os lugares vazios aparecem com o nome sugerido. No site publicado, eles somem.
