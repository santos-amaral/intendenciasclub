const produtos = [
  {
    id: 1,
    nome: "X-Intendência Clássico",
    categoria: "hamburguer",
    preco: 24.90,
    descricao: "Pão brioche, hambúrguer artesanal 160g, queijo prato, alface, tomate e maionese da casa.",
    ingredientes: ["Pão brioche selado na manteiga", "Hambúrguer bovino artesanal 160g", "2 fatias de queijo prato", "Alface americana crocante", "Tomate italiano fatiado", "Maionese temperada da casa"],
    imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    nome: "Duplo Rancho Bacon",
    categoria: "hamburguer",
    preco: 32.50,
    descricao: "Dois burgers 140g, cheddar cremoso, tiras de bacon crocante e cebola caramelizada.",
    ingredientes: ["Pão australiano escuro", "2 hambúrgueres bovinos 140g", "Creme de queijo cheddar", "Tiras de bacon defumado crocante", "Cebola caramelizada no shoyu", "Molho barbecue rústico"],
    imagem: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    nome: "Prensado Completo da Guarda",
    categoria: "prensado",
    preco: 22.00,
    descricao: "Pão cervejinha prensado, bife acebolado, queijo mussarela, presunto, ovo, milho e batata palha.",
    ingredientes: ["Pão cervejinha prensado na chapa", "Bife de alcatra acebolado", "Queijo mussarela derretido", "Presunto cozido", "Ovo frito na chapa", "Milho verde, ervilha e batata palha"],
    imagem: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    nome: "Prensado Frango Catupiry",
    categoria: "prensado",
    preco: 20.50,
    descricao: "Frango desfiado temperado, requeijão cremoso, queijo mussarela, tomate e orégano no pão prensado.",
    ingredientes: ["Pão cervejinha prensado", "Peito de frango desfiado e temperado", "Requeijão cremoso tipo Catupiry", "Queijo mussarela", "Tomate picado com orégano", "Batata palha extra fina"],
    imagem: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    nome: "Refrigerante Lata 350ml",
    categoria: "bebida",
    preco: 6.00,
    descricao: "Coca-Cola, Guaraná Antarctica ou Sprite bem gelados.",
    ingredientes: ["Lata 350ml servida entre 2°C e 4°C", "Opções: Coca-Cola, Guaraná ou Sprite", "Acompanha copo com gelo e limão (opcional)"],
    imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    nome: "Suco Natural de Laranja 500ml",
    categoria: "bebida",
    preco: 9.50,
    descricao: "Suco natural espremido na hora, servido com gelo.",
    ingredientes: ["100% suco de laranja pera natural", "Espremido na hora sem conservantes", "Sem adição de açúcar (açúcar ou adoçante à parte)", "Servido com cubos de gelo"],
    imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80"
  }
];

const listaProdutosEl = document.getElementById("lista-produtos");
const botoesFiltro = document.querySelectorAll("#filtros-categoria button");
const contadorCarrinhoEl = document.getElementById("contador-carrinho");
const botaoCarrinhoEl = document.getElementById("btn-carrinho");
const carrinhoItensEl = document.getElementById("carrinho-itens");
const carrinhoVazioEl = document.getElementById("carrinho-vazio");
const carrinhoTotalEl = document.getElementById("carrinho-total");
const carrinhoConfirmadoEl = document.getElementById("carrinho-confirmado");
const formCheckoutEl = document.getElementById("form-checkout");
const clienteNomeEl = document.getElementById("cliente-nome");
const clienteEntregaEl = document.getElementById("cliente-entrega");
const clientePagamentoEl = document.getElementById("cliente-pagamento");
const grupoEnderecoEl = document.getElementById("grupo-endereco");
const clienteEnderecoEl = document.getElementById("cliente-endereco");
const grupoTrocoEl = document.getElementById("grupo-troco");
const clienteTrocoEl = document.getElementById("cliente-troco");
const trocoErroEl = document.getElementById("troco-erro");

const WHATSAPP_LOJA = "5551999999999"; // DDI + DDD + número da lanchonete
const CHAVE_CARRINHO = "intendencia-carrinho";

// Carrinho: lista de { id, quantidade }. Fica salvo no navegador (localStorage).
let carrinho = carregarCarrinho();

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarCardapio(categoriaSelecionada = "todos") {
  listaProdutosEl.innerHTML = "";
  listaProdutosEl.classList.remove("tem-foco");

  const filtrados = categoriaSelecionada === "todos"
    ? produtos
    : produtos.filter(item => item.categoria === categoriaSelecionada);

  filtrados.forEach(produto => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    const listaIngredientesHTML = produto.ingredientes
      .map(ingrediente => `<li>${ingrediente}</li>`)
      .join("");

    col.innerHTML = `
      <div class="card h-100 card-produto" tabindex="0" aria-expanded="false">
        <div class="card-img-wrapper">
          <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}" loading="lazy" decoding="async">
        </div>
        <div class="ingredientes-box">
          <div class="ingredientes-conteudo">
            <p class="ingredientes-titulo"><i class="bi bi-list-check me-1" aria-hidden="true"></i>Ingredientes completos</p>
            <ul class="ingredientes-lista">
              ${listaIngredientesHTML}
            </ul>
          </div>
        </div>
        <div class="card-body d-flex flex-column p-4">
          <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
            <h3 class="card-title mb-0">${produto.nome}</h3>
            <span class="preco">${formatarMoeda(produto.preco)}</span>
          </div>
          <p class="card-text flex-grow-1">${produto.descricao}</p>
          <button type="button" class="btn btn-rancho w-100 mt-2" onclick="adicionarAoPedido(${produto.id}, this)">
            <i class="bi bi-plus-lg me-1" aria-hidden="true"></i> Adicionar ao pedido
          </button>
        </div>
      </div>
    `;

    listaProdutosEl.appendChild(col);
  });
}

// ===== Carrinho =====

function carregarCarrinho() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
    // Descarta itens de produtos que não existem mais no cardápio
    return salvo.filter(item =>
      produtos.some(p => p.id === item.id) && Number.isInteger(item.quantidade) && item.quantidade > 0
    );
  } catch {
    return [];
  }
}

function salvarCarrinho() {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function buscarProduto(id) {
  return produtos.find(p => p.id === id);
}

function adicionarAoPedido(idProduto, botao) {
  const item = carrinho.find(i => i.id === idProduto);
  if (item) {
    item.quantidade++;
  } else {
    carrinho.push({ id: idProduto, quantidade: 1 });
  }

  carrinhoConfirmadoEl.classList.add("d-none");
  salvarCarrinho();
  renderizarCarrinho();

  // Mostra no próprio botão que o item entrou no pedido
  if (botao) {
    botao.innerHTML = '<i class="bi bi-check-lg me-1" aria-hidden="true"></i> Adicionado';
    clearTimeout(botao.timer);
    botao.timer = setTimeout(() => {
      botao.innerHTML = '<i class="bi bi-plus-lg me-1" aria-hidden="true"></i> Adicionar ao pedido';
    }, 1200);
  }
}

function alterarQuantidade(idProduto, variacao) {
  const item = carrinho.find(i => i.id === idProduto);
  if (!item) return;

  item.quantidade += variacao;
  if (item.quantidade <= 0) {
    carrinho = carrinho.filter(i => i.id !== idProduto);
  }

  salvarCarrinho();
  renderizarCarrinho();
}

function removerDoPedido(idProduto) {
  carrinho = carrinho.filter(i => i.id !== idProduto);
  salvarCarrinho();
  renderizarCarrinho();
}

function renderizarCarrinho() {
  const totalItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  const totalValor = carrinho.reduce((soma, item) => soma + buscarProduto(item.id).preco * item.quantidade, 0);

  contadorCarrinhoEl.textContent = totalItens;
  botaoCarrinhoEl.setAttribute("aria-label", `Abrir carrinho, ${totalItens} ${totalItens === 1 ? "item" : "itens"}`);

  carrinhoVazioEl.classList.toggle("d-none", carrinho.length > 0);
  formCheckoutEl.classList.toggle("d-none", carrinho.length === 0);
  carrinhoTotalEl.textContent = formatarMoeda(totalValor);

  carrinhoItensEl.innerHTML = carrinho.map(item => {
    const produto = buscarProduto(item.id);
    return `
      <li class="item-carrinho">
        <img src="${produto.imagem}" alt="" class="item-carrinho-foto">
        <div class="flex-grow-1">
          <div class="d-flex justify-content-between gap-2">
            <h3 class="item-carrinho-nome">${produto.nome}</h3>
            <button type="button" class="btn btn-link item-carrinho-remover" data-acao="remover" data-id="${produto.id}" aria-label="Remover ${produto.nome}">
              <i class="bi bi-trash3" aria-hidden="true"></i>
            </button>
          </div>
          <div class="d-flex justify-content-between align-items-center mt-2">
            <div class="quantidade" role="group" aria-label="Quantidade de ${produto.nome}">
              <button type="button" data-acao="diminuir" data-id="${produto.id}" aria-label="Diminuir quantidade">
                <i class="bi bi-dash" aria-hidden="true"></i>
              </button>
              <span>${item.quantidade}</span>
              <button type="button" data-acao="aumentar" data-id="${produto.id}" aria-label="Aumentar quantidade">
                <i class="bi bi-plus" aria-hidden="true"></i>
              </button>
            </div>
            <strong>${formatarMoeda(produto.preco * item.quantidade)}</strong>
          </div>
        </div>
      </li>
    `;
  }).join("");
}

// Botões de dentro do carrinho (+, - e remover)
carrinhoItensEl.addEventListener("click", evento => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;

  const id = Number(botao.dataset.id);
  const acao = botao.dataset.acao;

  if (acao === "aumentar") alterarQuantidade(id, 1);
  if (acao === "diminuir") alterarQuantidade(id, -1);
  if (acao === "remover") removerDoPedido(id);
});

// Mostra ou esconde o campo de endereço conforme o tipo de recebimento
clienteEntregaEl.addEventListener("change", () => {
  const precisaEndereco = clienteEntregaEl.value === "Entrega";
  grupoEnderecoEl.classList.toggle("d-none", !precisaEndereco);
  clienteEnderecoEl.required = precisaEndereco;
  if (!precisaEndereco) clienteEnderecoEl.classList.remove("is-invalid");
});

// ===== Troco (só para pagamento em Dinheiro) =====

// Deixa só números e uma vírgula, com até 2 casas decimais (ex.: "50" ou "50,00")
function limparValorTroco(texto) {
  const [inteiro, ...decimais] = texto.replace(/[^\d,]/g, "").split(",");
  return decimais.length ? `${inteiro},${decimais.join("").slice(0, 2)}` : inteiro;
}

// "50,5" → 5050 centavos. Em centavos para não errar contas como 24,90 + 32,50.
function emCentavos(valor) {
  return Math.round(valor * 100);
}

clienteTrocoEl.addEventListener("input", () => {
  const limpo = limparValorTroco(clienteTrocoEl.value);
  if (limpo !== clienteTrocoEl.value) clienteTrocoEl.value = limpo;
  clienteTrocoEl.classList.remove("is-invalid");
});

// Mostra o campo de troco só quando o pagamento é em Dinheiro
clientePagamentoEl.addEventListener("change", () => {
  const pagaEmDinheiro = clientePagamentoEl.value === "Dinheiro";
  grupoTrocoEl.classList.toggle("d-none", !pagaEmDinheiro);
  if (!pagaEmDinheiro) {
    clienteTrocoEl.value = "";
    clienteTrocoEl.classList.remove("is-invalid");
  }
});

// Valida os dados, monta o resumo e abre o WhatsApp
formCheckoutEl.addEventListener("submit", evento => {
  evento.preventDefault();
  if (carrinho.length === 0) return;

  const nome = clienteNomeEl.value.trim();
  const entrega = clienteEntregaEl.value;
  const pagamento = clientePagamentoEl.value;
  const endereco = clienteEnderecoEl.value.trim();
  const totalValor = carrinho.reduce((soma, item) => soma + buscarProduto(item.id).preco * item.quantidade, 0);

  const pagaEmDinheiro = pagamento === "Dinheiro";
  // Campo vazio ou só "," vira 0 e cai no aviso de valor obrigatório
  const trocoCentavos = emCentavos(Number(clienteTrocoEl.value.replace(",", ".")) || 0);
  let erroTroco = "";
  if (pagaEmDinheiro && trocoCentavos <= 0) {
    erroTroco = "Informe quanto você vai entregar ao entregador.";
  } else if (pagaEmDinheiro && trocoCentavos < emCentavos(totalValor)) {
    erroTroco = `O valor precisa cobrir o total do pedido (${formatarMoeda(totalValor)}).`;
  }

  clienteNomeEl.classList.toggle("is-invalid", !nome);
  clienteEnderecoEl.classList.toggle("is-invalid", entrega === "Entrega" && !endereco);
  clienteTrocoEl.classList.toggle("is-invalid", Boolean(erroTroco));
  trocoErroEl.textContent = erroTroco;

  if (!nome || (entrega === "Entrega" && !endereco) || erroTroco) return;

  const linhasItens = carrinho.map(item => {
    const p = buscarProduto(item.id);
    return `• ${item.quantidade}x ${p.nome} (${formatarMoeda(p.preco * item.quantidade)})`;
  }).join("\n");

  const trocoALevar = trocoCentavos - emCentavos(totalValor);
  const linhaTroco = pagaEmDinheiro
    ? [`*Troco para:* ${formatarMoeda(trocoCentavos / 100)} (${trocoALevar ? `levar ${formatarMoeda(trocoALevar / 100)} de troco` : "sem troco"})`]
    : [];

  const mensagem = [
    `*Novo Pedido - Intendencia's Club*`,
    `*Cliente:* ${nome}`,
    `*Recebimento:* ${entrega}${entrega === "Entrega" ? ` (${endereco})` : ""}`,
    `*Pagamento:* ${pagamento}`,
    ...linhaTroco,
    ``,
    `*Itens:*`,
    linhasItens,
    ``,
    `*Total:* ${formatarMoeda(totalValor)}`
  ].join("\n");

  const urlWhatsApp = `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`;
  window.open(urlWhatsApp, "_blank", "noopener");

  carrinho = [];
  salvarCarrinho();
  formCheckoutEl.reset();
  grupoEnderecoEl.classList.add("d-none");
  grupoTrocoEl.classList.add("d-none");
  renderizarCarrinho();
  carrinhoVazioEl.classList.add("d-none");
  carrinhoConfirmadoEl.classList.remove("d-none");
});

// Fecha o menu do celular depois de tocar num link
const menuEl = document.getElementById("navbarNav");
document.querySelectorAll("#navbarNav .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    if (menuEl.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menuEl).hide();
    }
  });
});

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

// ===== Foco e expansão de ingredientes ao clicar no card =====
function limparFocoCards() {
  listaProdutosEl.classList.remove("tem-foco");
  document.querySelectorAll(".card-produto.ativo").forEach(card => {
    card.classList.remove("ativo");
    card.setAttribute("aria-expanded", "false");
  });
}

function alternarFocoCard(cardSelecionado) {
  const jaEstavaAtivo = cardSelecionado.classList.contains("ativo");
  limparFocoCards();

  if (!jaEstavaAtivo) {
    cardSelecionado.classList.add("ativo");
    cardSelecionado.setAttribute("aria-expanded", "true");
    listaProdutosEl.classList.add("tem-foco");
  }
}

listaProdutosEl.addEventListener("click", evento => {
  // Evita abrir/fechar os ingredientes quando o usuário clicar no botão "Adicionar ao pedido"
  if (evento.target.closest("button")) return;

  const card = evento.target.closest(".card-produto");
  if (card) alternarFocoCard(card);
});

// Suporte para abrir via teclado (Enter ou Espaço) e fechar com Escape
listaProdutosEl.addEventListener("keydown", evento => {
  if (evento.target.closest("button")) return;
  if (evento.key === "Enter" || evento.key === " ") {
    const card = evento.target.closest(".card-produto");
    if (card) {
      evento.preventDefault();
      alternarFocoCard(card);
    }
  }
});

document.addEventListener("click", evento => {
  if (!evento.target.closest(".card-produto")) {
    limparFocoCards();
  }
});

document.addEventListener("keydown", evento => {
  if (evento.key === "Escape") limparFocoCards();
});

// ===== Aberto ou fechado agora (terça a domingo, 18h às 23h30) =====
const HORARIO = { abre: 18 * 60, fecha: 23 * 60 + 30, diaFechado: 1 }; // 1 = segunda-feira

function statusDaLoja(agora = new Date()) {
  const dia = agora.getDay();
  const minutos = agora.getHours() * 60 + agora.getMinutes();
  const abreHoje = dia !== HORARIO.diaFechado;

  if (abreHoje && minutos >= HORARIO.abre && minutos < HORARIO.fecha) {
    return { aberto: true, texto: "Aberto agora, até 23h30" };
  }
  if (abreHoje && minutos < HORARIO.abre) {
    return { aberto: false, texto: "Fechado agora. Abrimos hoje às 18h" };
  }

  const amanha = (dia + 1) % 7;
  const quando = amanha === HORARIO.diaFechado ? "terça" : "amanhã";
  return { aberto: false, texto: `Fechado agora. Abrimos ${quando} às 18h` };
}

function atualizarStatusLoja() {
  const statusEl = document.getElementById("status-loja");
  const { aberto, texto } = statusDaLoja();
  statusEl.textContent = texto;
  statusEl.classList.toggle("fechado", !aberto);
}

// Inicializa o cardápio e o carrinho ao carregar a página
renderizarCardapio();
renderizarCarrinho();
atualizarStatusLoja();
setInterval(atualizarStatusLoja, 60 * 1000);