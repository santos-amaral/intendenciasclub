# 🍔 Intendencia's Club

> **Restaurante virtual e sistema web de pedidos** desenvolvido como projeto integrador acadêmico no **SENAI**.

---

## 📋 Sobre o Projeto

O **Intendencia's Club** é uma aplicação web responsiva de cardápio digital e pedidos online com identidade visual inspirada no clássico *"rancho de quartel"* (paleta verde-oliva, cáqui e mostarda). O projeto consolida conceitos de desenvolvimento front-end, interatividade com JavaScript modular, animações, integração com banco de dados em nuvem e versionamento metódico vistos em aula.

- **Instituição:** SENAI
- **Data de Entrega:** 17 de dezembro de 2026
- **Autores:** Léo & G. Santos
- **Endereço:** Av. Sertório, 473 – Bairro Navegantes, Porto Alegre - RS, CEP 91020-001
- **Horário:** Terça a domingo, das 18h às 23h30

---

## ✨ Funcionalidades

- **Cardápio Interativo com Filtros:** Navegação dinâmica entre categorias (*Todos*, *Hambúrgueres*, *Prensados*, *Bebidas* e *Sobremesas*).
- **Disponibilidade de Produtos:** Produtos indisponíveis são exibidos com a compra bloqueada. A cachaça permanece fora do carrinho por motivos de segurança e responsabilidade.
- **Destaque e Ingredientes Completos:** Ao selecionar um item, a imagem recebe destaque com zoom suave, os demais cards são ofuscados e uma gaveta exibe a lista completa de ingredientes.
- **Personalização de Pedidos e Checkout Completo:** Modal para escolha do ponto da carne, adicionais pagos e observações, além de cálculo automático de troco para pagamentos em dinheiro.
- **Carrinho de Compras Persistente:** Painel lateral (*Offcanvas*) com adição/remoção de itens, controle de quantidades, cálculo automático do valor total e salvamento local via `localStorage`.
- **Registro de Pedidos na Nuvem (Cloud Firestore):** Ao finalizar o checkout, o pedido completo (itens personalizados, forma de recebimento, pagamento, troco e carimbo de data/hora) é gravado em tempo real na coleção `pedidos` do **Firebase Cloud Firestore**, gerando um código único de identificação antes de encaminhar o resumo para o WhatsApp.
- **Localização e Contato:** Informações de endereço, horário e pedidos organizadas em uma coluna lateral, acompanhadas de um mapa incorporado do Google Maps.
- **Animações e Acessibilidade:** Efeitos de entrada e rolagem implementados com **GSAP**, respeitando automaticamente a configuração de movimento reduzido do sistema operacional (`prefers-reduced-motion`), além de suporte completo à navegação por teclado (`focus-visible`).
- **Design Responsivo:** Interface adaptada para dispositivos móveis, tablets e desktops.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** (Estrutura semântica e atributos ARIA de acessibilidade)
- **CSS3** (Custom Properties / Variáveis CSS, Flexbox, Grid e Media Queries)
- **JavaScript (ES6+ / Módulos ES)** (Manipulação do DOM, eventos, `localStorage` e integração assíncrona)
- **Firebase (Cloud Firestore)** (SDK Modular v11 via CDN para persistência de pedidos na nuvem)
- **Bootstrap 5.3 & Bootstrap Icons** (Grid responsivo, Navbar, Modal e Offcanvas)
- **GSAP (GreenSock Animation Platform)** (Animações e efeitos de rolagem)
- **Google Fonts** (*Saira Stencil One*, *Barlow Condensed* e *Barlow*)

---

## 📁 Estrutura do Projeto

```text
intendenciasclub/
├── index.html              # Estrutura principal da página, cardápio, modal e painel do carrinho
├── README.md               # Documentação do projeto
├── LICENSE                 # Licença do repositório
├── assets/
│   └── cardapio/           # Fotos locais dos produtos em formato JPEG (.jpg)
├── css/
│   └── style.css           # Identidade visual, variáveis de tema e responsividade
└── js/
    ├── firebase-config.js  # Inicialização do app Firebase e conexão com o Cloud Firestore
    ├── script.js           # Lógica do cardápio, personalização, carrinho e gravação de pedidos
    └── animacoes.js        # Animações e efeitos de rolagem com GSAP
```

---

## 🧪 Testes E2E com Cypress

Os testes automatizados verificam os filtros do cardápio, o destaque dos cards e a inclusão de um lanche personalizado no carrinho. Eles não finalizam o checkout nem gravam pedidos no Firestore.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Execute os testes no terminal:

   ```bash
   npm run test:e2e
   ```

3. Para abrir a interface interativa do Cypress:

   ```bash
   npm run start:test
   ```

   Em outro terminal, execute `npm run cypress:open` e selecione o teste em `cypress/e2e`.

O site carrega algumas bibliotecas por CDN, então é necessária conexão com a internet durante os testes.
