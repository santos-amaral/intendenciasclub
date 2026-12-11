const produtos = [
  {
    id: 1,
    nome: "X-Intendência Clássico",
    categoria: "hamburguer",
    preco: 24.90,
    descricao: "Pão brioche, hambúrguer artesanal 160g, queijo prato, alface, tomate e maionese da casa.",
    imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    nome: "Duplo Rancho Bacon",
    categoria: "hamburguer",
    preco: 32.50,
    descricao: "Dois burgers 140g, cheddar cremoso, tiras de bacon crocante e cebola caramelizada.",
    imagem: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    nome: "Prensado Completo da Guarda",
    categoria: "prensado",
    preco: 22.00,
    descricao: "Pão cervejinha prensado, bife acebolado, queijo mussarela, presunto, ovo, milho e batata palha.",
    imagem: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    nome: "Prensado Frango Catupiry",
    categoria: "prensado",
    preco: 20.50,
    descricao: "Frango desfiado temperado, requeijão cremoso, queijo mussarela, tomate e orégano no pão prensado.",
    imagem: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    nome: "Refrigerante Lata 350ml",
    categoria: "bebida",
    preco: 6.00,
    descricao: "Coca-Cola, Guaraná Antarctica ou Sprite bem gelados.",
    imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    nome: "Suco Natural de Laranja 500ml",
    categoria: "bebida",
    preco: 9.50,
    descricao: "Suco natural espremido na hora, servido com gelo.",
    imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80"
  }
];

const listaProdutosEl = document.getElementById("lista-produtos");
const botoesFiltro = document.querySelectorAll("#filtros-categoria button");
const contadorCarrinhoEl = document.getElementById("contador-carrinho");
let totalItensTeste = 0;

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarCardapio(categoriaSelecionada = "todos") {
  listaProdutosEl.innerHTML = "";

  const filtrados = categoriaSelecionada === "todos"
    ? produtos
    : produtos.filter(item => item.categoria === categoriaSelecionada);

  filtrados.forEach(produto => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    col.innerHTML = `
      <div class="card h-100 card-produto">
        <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}" loading="lazy">
        <div class="card-body d-flex flex-column p-4">
          <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
            <h3 class="card-title mb-0">${produto.nome}</h3>
            <span class="preco">${formatarMoeda(produto.preco)}</span>
          </div>
          <p class="card-text flex-grow-1">${produto.descricao}</p>
          <button class="btn btn-rancho w-100 mt-2" onclick="adicionarAoPedido(${produto.id})">
            <i class="bi bi-plus-lg me-1" aria-hidden="true"></i> Adicionar ao pedido
          </button>
        </div>
      </div>
    `;

    listaProdutosEl.appendChild(col);
  });
}

// Função provisória (será substituída pela lógica completa na branch feat/carrinho-compras)
function adicionarAoPedido(idProduto) {
  totalItensTeste++;
  contadorCarrinhoEl.textContent = totalItensTeste;
}

// Eventos dos botões de filtro
botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach(btn => {
      btn.classList.remove("btn-warning", "fw-semibold", "active");
      btn.classList.add("btn-outline-dark");
      btn.setAttribute("aria-pressed", "false");
    });

    botao.classList.remove("btn-outline-dark");
    botao.classList.add("btn-warning", "fw-semibold", "active");
    botao.setAttribute("aria-pressed", "true");

    const categoria = botao.getAttribute("data-categoria");
    renderizarCardapio(categoria);
  });
});

// Inicializa o cardápio ao carregar a página
renderizarCardapio();