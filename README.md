# GameHardware

## Visão geral

GameHardware é uma aplicação React de e-commerce para produtos de hardware gaming e informática. O projeto mostra um catálogo de produtos, filtros por categoria e fabricante, carrinho de compras, checkout e uma área administrativa simples para criar e editar produtos.

## Funcionalidades principais

- Catálogo de produtos com pesquisa e filtros
- Barra de categorias com filtros: Todos, Computadores, Portáteis, Monitores, Periféricos, Componentes, Armazenamento
- Painel lateral de filtros avançados por fabricante e faixa de preço
- Página de detalhe do produto com descrição, stock e botão de adicionar ao carrinho
- Carrinho com total e navegação para checkout
- Checkout com seleção de método de pagamento: MBWay, Multibanco e Cartão
- Página de sucesso após a compra
- Área de encomendas para clientes autenticados
- Admin panel para criar, editar e eliminar produtos
- Autenticação simplificada com contas de cliente e de administrador

## Como usar

1. Instalação

```bash
npm install
```

2. Executar

```bash
npm start
```

3. Abrir no navegador

A aplicação abre em `http://localhost:3000`.

## Contas de acesso

- Cliente: `Manuel` / `senha123`
- Administrador: `Diogo` / `admin123`

## Estrutura de páginas

- `HomePage`: mostra a lista de produtos filtrados, a barra de categorias e o painel de filtros.
- `ProductDetailPage`: detalhe completo de um produto selecionado.
- `CartPage`: vista do carrinho com itens adicionados e total.
- `CheckoutPage`: formulário de envio, seleção de pagamento e simulação de confirmação.
- `SuccessPage`: confirma a encomenda concluída.
- `OrdersPage`: exibe encomendas do cliente autenticado.
- `AdminPage`: formulário de criação e edição de produtos, lista de produtos do catálogo e operações de eliminação.
- `LoginPage`: autenticação do utilizador.

## Fluxo de navegação

- A `Header` controla a navegação principal entre produtos, carrinho, encomendas e admin.
- `MainView` seleciona a página ativa com base no estado do `AppProvider`.
- O acesso a `checkout` e `admin` é protegido pelo papel do utilizador.

## Estrutura técnica

### Contexto e hooks

- `AppProvider`: contexto global que gere produtos, carrinho, utilizador, pedidos, mensagens e navegação.
- `useProducts`: hook que carrega o catálogo, aplica filtros e adiciona/atualiza produtos admin.
- `useCart`: hook que gere o carrinho de compras e persiste os itens.
- `usePersistedState`: hook para persistir estados em `localStorage`.

### Serviços e persistência

- `src/services/api.js`: faz fetch da API externa de produtos eletrónicos (`fakestoreapi.com`).
- `src/services/productService.js`: combina produtos da API, produtos locais e produtos criados em admin.
- `src/services/storage.js`: abstrai leitura/escrita de JSON em `localStorage`.
- `src/services/orderService.js`: gere a criação e armazenamento local de encomendas.

### Dados e normalização

- `src/data/localProducts.js`: produtos base carregados localmente.
- `src/utils/productTags.js`: adiciona campos inferidos como `type`, `manufacturer` e `attributes` aos produtos.
- `src/utils/categories.js`: lista canónica de categorias e normalização de valores.
- `src/utils/filters.js`: aplica filtros de categoria, pesquisa, preço, fabricante e atributos.
- O filtro de categorias agora usa primeiro `product.category` para produtos criados no admin, com fallback para heurísticas antigas em produtos legados.

## Como funcionam os filtros

- A `CategoryBar` mostra as categorias canónicas.
- `filterProducts` filtra o catálogo com base em `activeFilter`, `searchQuery` e filtros avançados.
- A barra lateral `Filters` permite refinar por fabricante e faixa de preço dentro da categoria selecionada.

## Admin e criação de produtos

- No `AdminPage`, o formulário de criação lê campos como título, fabricante, imagem, categoria, preço, stock e descrição.
- As categorias são normalizadas e guardadas de forma consistente.
- Os produtos admin são persistidos em `localStorage` e aparecem imediatamente no catálogo.

## Notas de implementação

- O catálogo principal é carregado de uma API externa + produtos locais + produtos admin.
- A navegação da aplicação é controlada internamente sem router, através do estado `page` em `AppProvider`.
- A autenticação é simples e baseada em credenciais fixas para demonstração.
- O checkout simula processos de pagamento; não há integração real com gateways.

## Ficheiros importantes

- `src/App.js`
- `src/contexts/AppProvider.jsx`
- `src/hooks/useProducts.js`
- `src/components/layout/Header.jsx`
- `src/components/layout/MainView.jsx`
- `src/components/products/CategoryBar.jsx`
- `src/components/products/Filters.jsx`
- `src/components/products/ProductGrid.jsx`
- `src/services/productService.js`
- `src/utils/filters.js`
- `src/utils/categories.js`
- `src/data/localProducts.js`

## Melhorias possíveis

- Adicionar rotas reais com React Router.
- Salvar carrinho e encomendas em backend em vez de `localStorage`.
- Expandir o modelo de produtos com stock real e variações.
- Melhorar o motor de categorias para suportar novas categorias e tradução.

## Contribuição

Este projeto é uma base funcional para um e-commerce pequeno. Se quiseres expandi-lo, o melhor lugar para começar é `src/services/productService.js` e `src/utils/filters.js` para gerir produtos e categorias.