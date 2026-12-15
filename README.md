# 🍔 Intendencia's Club

> **Restaurante virtual e sistema web de pedidos** desenvolvido como projeto integrador acadêmico no **SENAI**.

---

## 📋 Sobre o Projeto

O **Intendencia's Club** é uma aplicação web responsiva de cardápio digital e pedidos online com identidade visual inspirada no clássico *"rancho de quartel"* (paleta verde-oliva, cáqui e mostarda). O projeto consolida os conceitos de desenvolvimento front-end, interatividade com JavaScript, animações e versionamento metódico vistos em aula.

* **Instituição:** SENAI
* **Data de Entrega:** 17 de dezembro de 2026
* **Autores:** Léo & G. Santos

---

## ✨ Funcionalidades

* **Cardápio Interativo com Filtros:** Navegação dinâmica entre categorias (*Todos*, *Hambúrgueres*, *Prensados* e *Bebidas*).
* **Destaque e Ingredientes Completos:** Ao selecionar um item, a imagem recebe destaque com zoom suave, os demais cards são ofuscados e uma gaveta exibe a lista completa de ingredientes.
* **Monte seu Rancho:** Antes de ir para o carrinho, cada lanche abre uma janela para escolher o ponto da carne, adicionais pagos e uma observação para a cozinha. O preço é atualizado na hora. Bebidas entram direto.
* **Fechamento pelo WhatsApp:** O pedido é enviado com nome, forma de recebimento e pagamento. No pagamento em dinheiro, o cliente informa o valor do troco.
* **Carrinho de Compras Persistente:** Painel lateral (*Offcanvas*) com adição/remoção de itens, controle de quantidades, cálculo automático do valor total e salvamento no navegador via `localStorage`.
* **Animações e Acessibilidade:** Efeitos de entrada e rolagem implementados com **GSAP**, respeitando automaticamente a configuração de movimento reduzido do sistema operacional (`prefers-reduced-motion`), além de suporte completo à navegação por teclado (`focus-visible`).
* **Design Responsivo:** Interface adaptada para dispositivos móveis, tablets e desktops.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5** (Estrutura semântica e atributos ARIA de acessibilidade)
* **CSS3** (Custom Properties / Variáveis CSS, Flexbox, Grid e Media Queries)
* **JavaScript (ES6+)** (Manipulação do DOM, eventos e `localStorage`)
* **Bootstrap 5.3 & Bootstrap Icons** (Grid responsivo, Navbar e Offcanvas)
* **GSAP (GreenSock Animation Platform)** (Animações e efeitos de rolagem)
* **Google Fonts** (*Saira Stencil One*, *Barlow Condensed* e *Barlow*)
* **Firebase / Cloud Firestore** (SDK web 11 pelo CDN, conexão com o banco de dados)

---

## 📁 Estrutura do Projeto

```text
intendenciasclub/
├── index.html          # Estrutura principal da página, cardápio e painel do carrinho
├── README.md           # Documentação do projeto
├── LICENSE             # Licença do repositório
├── css/
│   └── style.css       # Identidade visual, variáveis de tema e responsividade
└── js/
    ├── script.js          # Lógica do cardápio, personalização, carrinho e localStorage
    ├── firebase-config.js # Configuração do Firebase e conexão com o Firestore
    └── animacoes.js       # Animações e efeitos de rolagem com GSAP