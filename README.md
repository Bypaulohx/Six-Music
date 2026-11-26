# SIX Music

Uma interface de biblioteca musical feita com HTML, CSS e JavaScript puro. O projeto nasceu como estudo de layout e acabou ganhando algumas interações: busca nos catálogos, criação de playlists, lista de podcasts e uma versão que funciona bem no celular.

Acesse a versão publicada: [bypaulohx.github.io/Six-Music](https://bypaulohx.github.io/Six-Music/)

## O que tem aqui

- Catálogo de artistas e álbuns renderizado a partir de um arquivo de dados.
- Busca que ignora acentos e maiúsculas, com estado vazio quando não há resultados.
- Criação e remoção de playlists, salvas no `localStorage` do navegador.
- Painel lateral que vira menu deslizante em telas pequenas.
- Aviso de Premium que pode ser fechado, e mensagens de retorno para as ações.
- Navegação por teclado e rótulos para leitores de tela.

## Rodando localmente

Abra o `index.html` no navegador. Se preferir servir os arquivos via HTTP:

```bash
npx serve .
```

Depois acesse `http://localhost:3000`.

## Estrutura

```
.
├── assets/images/          capas, fotos de artistas e favicon
├── css/
│   ├── base.css            reset, variáveis de cor e tipografia
│   ├── layout.css          estrutura da página e responsividade
│   └── components.css      cartões, botões, busca e mensagens
├── js/
│   ├── data.js             catálogo usado pela interface
│   ├── ui.js               criação dos elementos da interface
│   └── app.js              eventos e estado da aplicação
└── index.html
```

## Tecnologias

HTML semântico, CSS com variáveis e media queries, JavaScript com DOM API. Os ícones vêm do Bootstrap Icons e a fonte do Google Fonts.

Projeto feito apenas para estudo. As capas e fotos pertencem aos respectivos artistas e são usadas aqui como parte da demonstração da interface.

---

Paulo Henrique · [GitHub](https://github.com/Bypaulohx)
