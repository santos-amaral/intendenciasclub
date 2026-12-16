import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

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
  },
  {
    id: 7,
    nome: "PDA Burguer",
    categoria: "hamburguer",
    preco: 32.50,
    descricao: "Aquele burguer após 30 horas de PDA ininterruptas.",
    ingredientes: ["Pão brioche", "2 hambúrgueres bovinos de 140g", "Maionese caseira", "Molho barbecue"],
    imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    nome: "Suco de Gandola",
    categoria: "bebida",
    preco: 7.00,
    descricao: "Ideal para reposição de eletrólitos após marcha de 16km.",
    ingredientes: ["Bebida rica em sódio, cloreto, potássio, cálcio, magnésio, fósforo e bicarbonato"],
    imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    nome: "XIS SALADA",
    categoria: "prensado",
    preco: 26.90,
    descricao: "Ideal para pedir no serviço do Soutil.",
    ingredientes: ["Pão de xis", "Carne", "Alface", "Tomate", "Ovo frito", "Maionese"],
    imagem: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    nome: "Diabo Verde",
    categoria: "bebida",
    preco: 12.50,
    descricao: "Ideal para guarda-sem-tora e para pré TAF.",
    ingredientes: ["Bebida rica em cafeína"],
    imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    nome: "Chocolate meio amargo",
    categoria: "sobremesa",
    preco: 4.50,
    disponivel: true,
    descricao: "A salvação do segundo horário.",
    ingredientes: ["60% cacau", "Alto teor de açúcar"],
    imagem: "https://images.unsplash.com/photo-1548907040-4d42eba2bb59?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    nome: "Cachaça",
    categoria: "sobremesa",
    preco: null,
    disponivel: false,
    descricao: "A salvação do CAMPO BÁSICO.",
    ingredientes: ["INDISPONÍVEL POR TEMPO INDETERMINADO"],
    imagem: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=600&q=80"
  }
];

const imagensCardapio = {
  1: "./assets/cardapio/x-intendencia-classico.jpg",
  2: "./assets/cardapio/duplo-rancho-bacon.jpg",
  3: "./assets/cardapio/prensado-completo-da-guarda.jpg",
  4: "./assets/cardapio/prensado-frango-catupiry.jpg",
  5: "./assets/cardapio/refrigerante-lata-350ml.jpg",
  6: "./assets/cardapio/suco-natural-de-laranja-500ml.jpg",
  7: "./assets/cardapio/pda-burguer.jpg",
  8: "./assets/cardapio/suco-de-gandola.jpg",
  9: "./assets/cardapio/xis-salada.jpg",
  10: "./assets/cardapio/diabo-verde.jpg",
  11: "./assets/cardapio/chocolate-meio-amargo.jpg",
  12: "./assets/cardapio/cachaca.jpg"
};

function obterImagemProduto(produto) {
  return imagensCardapio[produto.id] || produto.imagem;
}

document.addEventListener("error", (event) => {
  const imagem = event.target;
  if (!(imagem instanceof HTMLImageElement) || !imagem.dataset.fallback) return;

  const imagemFallback = imagem.dataset.fallback;
  delete imagem.dataset.fallback;
  imagem.src = imagemFallback;
}, true);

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
    const precoHTML = produto.preco !== null
      ? `<span class="preco">${formatarMoeda(produto.preco)}</span>`
      : "";
    const botaoHTML = produto.disponivel === false
      ? `<button type="button" class="btn btn-secondary w-100 mt-2" disabled>
            <i class="bi bi-x-circle me-1" aria-hidden="true"></i> Indisponível
          </button>`
      : `<button type="button" class="btn btn-rancho w-100 mt-2" onclick="abrirPersonalizacao(${produto.id}, this)">
            <i class="bi bi-plus-lg me-1" aria-hidden="true"></i> Adicionar ao pedido
          </button>`;

    col.innerHTML = `
      <div class="card h-100 card-produto" tabindex="0" aria-expanded="false">
        <div class="card-img-wrapper">
          <img src="${obterImagemProduto(produto)}" data-fallback="${produto.imagem}" class="card-img-top" alt="${produto.nome}" loading="lazy" decoding="async">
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
            ${precoHTML}
          </div>
          <p class="card-text flex-grow-1">${produto.descricao}</p>
          ${botaoHTML}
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
    return salvo.filter(item =>
      produtos.some(p => p.id === item.id) &&
      produtos.find(p => p.id === item.id)?.disponivel !== false &&
      typeof item.chave === "string" &&
      typeof item.precoUnitario === "number" &&
      Number.isInteger(item.quantidade) &&
      item.quantidade > 0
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

function alterarQuantidade(chave, variacao) {
  const item = carrinho.find(i => i.chave === chave);
  if (!item) return;

  item.quantidade += variacao;
  if (item.quantidade <= 0) {
    carrinho = carrinho.filter(i => i.chave !== chave);
  }

  salvarCarrinho();
  renderizarCarrinho();
}

function removerDoPedido(chave) {
  carrinho = carrinho.filter(i => i.chave !== chave);
  salvarCarrinho();
  renderizarCarrinho();
}

function formatarResumoPersonalizacao(item) {
  const partes = [];
  if (item.ponto) partes.push(item.ponto);
  if (item.adicionais?.length) partes.push("+ " + item.adicionais.map(a => a.nome).join(", "));
  if (item.observacao) partes.push(`Obs: "${item.observacao}"`);
  return partes.join(" • ");
}

function renderizarCarrinho() {
  const totalItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  const totalValor = carrinho.reduce((soma, item) => soma + item.precoUnitario * item.quantidade, 0);

  contadorCarrinhoEl.textContent = totalItens;
  botaoCarrinhoEl.setAttribute("aria-label", `Abrir carrinho, ${totalItens} ${totalItens === 1 ? "item" : "itens"}`);

  carrinhoVazioEl.classList.toggle("d-none", carrinho.length > 0);
  formCheckoutEl.classList.toggle("d-none", carrinho.length === 0);
  carrinhoTotalEl.textContent = formatarMoeda(totalValor);

  carrinhoItensEl.innerHTML = carrinho.map(item => {
    const produto = buscarProduto(item.id);
    const resumo = formatarResumoPersonalizacao(item);
    const chaveCodificada = encodeURIComponent(item.chave);

    return `
      <li class="item-carrinho">
        <img src="${obterImagemProduto(produto)}" data-fallback="${produto.imagem}" alt="" class="item-carrinho-foto">
        <div class="flex-grow-1">
          <div class="d-flex justify-content-between gap-2">
            <div>
              <h3 class="item-carrinho-nome">${produto.nome}</h3>
              ${resumo ? `<p class="item-carrinho-detalhes">${resumo}</p>` : ""}
            </div>
            <button type="button" class="btn btn-link item-carrinho-remover" data-acao="remover" data-chave="${chaveCodificada}" aria-label="Remover ${produto.nome}">
              <i class="bi bi-trash3" aria-hidden="true"></i>
            </button>
          </div>
          <div class="d-flex justify-content-between align-items-center mt-2">
            <div class="quantidade" role="group" aria-label="Quantidade de ${produto.nome}">
              <button type="button" data-acao="diminuir" data-chave="${chaveCodificada}" aria-label="Diminuir quantidade">
                <i class="bi bi-dash" aria-hidden="true"></i>
              </button>
              <span>${item.quantidade}</span>
              <button type="button" data-acao="aumentar" data-chave="${chaveCodificada}" aria-label="Aumentar quantidade">
                <i class="bi bi-plus" aria-hidden="true"></i>
              </button>
            </div>
            <strong>${formatarMoeda(item.precoUnitario * item.quantidade)}</strong>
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

  const chave = decodeURIComponent(botao.dataset.chave);
  const acao = botao.dataset.acao;

  if (acao === "aumentar") alterarQuantidade(chave, 1);
  if (acao === "diminuir") alterarQuantidade(chave, -1);
  if (acao === "remover") removerDoPedido(chave);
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

// Valida os dados, salva no Firestore, monta o resumo e abre o WhatsApp
formCheckoutEl.addEventListener("submit", async evento => {
  evento.preventDefault();
  if (carrinho.length === 0) return;

  const nome = clienteNomeEl.value.trim();
  const entrega = clienteEntregaEl.value;
  const pagamento = clientePagamentoEl.value;
  const endereco = clienteEnderecoEl.value.trim();
  const totalValor = carrinho.reduce((soma, item) => soma + item.precoUnitario * item.quantidade, 0);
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

  const botaoSubmit = formCheckoutEl.querySelector('button[type="submit"]');
  const htmlOriginalBotao = botaoSubmit ? botaoSubmit.innerHTML : "";
  if (botaoSubmit) {
    botaoSubmit.disabled = true;
    botaoSubmit.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Registrando pedido...';
  }

  const itensEstruturados = carrinho.map(item => {
    const p = buscarProduto(item.id);
    return {
      produtoId: p.id,
      nome: p.nome,
      quantidade: item.quantidade,
      precoUnitario: item.precoUnitario,
      subtotal: Number((item.precoUnitario * item.quantidade).toFixed(2)),
      ponto: item.ponto || null,
      adicionais: item.adicionais ? item.adicionais.map(a => a.nome) : [],
      observacao: item.observacao || ""
    };
  });

  const trocoALevar = trocoCentavos - emCentavos(totalValor);

  const dadosPedido = {
    cliente: nome,
    recebimento: entrega,
    endereco: entrega === "Entrega" ? endereco : null,
    pagamento,
    trocoPara: pagaEmDinheiro ? Number((trocoCentavos / 100).toFixed(2)) : null,
    trocoALevar: pagaEmDinheiro ? Number((trocoALevar / 100).toFixed(2)) : null,
    itens: itensEstruturados,
    total: Number(totalValor.toFixed(2)),
    status: "recebido",
    criadoEm: serverTimestamp()
  };

  try {
    const docRef = await addDoc(collection(db, "pedidos"), dadosPedido);
    const codigoPedido = docRef.id.slice(0, 6).toUpperCase();

    const linhasItens = carrinho.map(item => {
      const p = buscarProduto(item.id);
      const resumo = formatarResumoPersonalizacao(item);
      const detalhes = resumo ? ` [${resumo}]` : "";
      return `• ${item.quantidade}x ${p.nome}${detalhes} (${formatarMoeda(item.precoUnitario * item.quantidade)})`;
    }).join("\n");

    const linhaTroco = pagaEmDinheiro
      ? [`*Troco para:* ${formatarMoeda(trocoCentavos / 100)} (${trocoALevar ? `levar ${formatarMoeda(trocoALevar / 100)} de troco` : "sem troco"})`]
      : [];

    const mensagem = [
      `*Novo Pedido #${codigoPedido} - Intendencia's Club*`,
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

    const textoConfirmacaoEl = carrinhoConfirmadoEl.querySelector("p");
    if (textoConfirmacaoEl) {
      textoConfirmacaoEl.textContent = `Pedido #${codigoPedido} registrado na nuvem e enviado!`;
    }
    carrinhoConfirmadoEl.classList.remove("d-none");
  } catch (erro) {
    console.error("Erro ao salvar pedido no Firestore:", erro);
    alert("Não foi possível registrar o pedido na nuvem. Verifique sua conexão e tente novamente.");
  } finally {
    if (botaoSubmit) {
      botaoSubmit.disabled = false;
      botaoSubmit.innerHTML = htmlOriginalBotao;
    }
  }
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

const modalPersonalizarEl = document.getElementById("modalPersonalizar");
const modalPersonalizar = new bootstrap.Modal(modalPersonalizarEl);
const formPersonalizarEl = document.getElementById("form-personalizar");
const modalTituloEl = document.getElementById("modalPersonalizarTitulo");
const modalDescEl = document.getElementById("modal-lanche-desc");
const grupoPontoCarneEl = document.getElementById("grupo-ponto-carne");
const observacaoLancheEl = document.getElementById("observacao-lanche");
const modalPrecoTotalEl = document.getElementById("modal-preco-total");
const checkboxesAdicionais = document.querySelectorAll(".check-adicional");

let produtoEmPersonalizacao = null;
let botaoOrigemPersonalizacao = null;

function calcularPrecoPersonalizado() {
  if (!produtoEmPersonalizacao) return 0;
  let total = produtoEmPersonalizacao.preco;
  checkboxesAdicionais.forEach(chk => {
    if (chk.checked) total += Number(chk.dataset.preco);
  });
  return total;
}

function atualizarPrecoModal() {
  modalPrecoTotalEl.textContent = formatarMoeda(calcularPrecoPersonalizado());
}

checkboxesAdicionais.forEach(chk => {
  chk.addEventListener("change", atualizarPrecoModal);
});

function abrirPersonalizacao(idProduto, botao) {
  const produto = buscarProduto(idProduto);
  if (!produto || produto.disponivel === false) return;

  // Bebidas e sobremesas disponíveis entram direto sem modal
  if (produto.categoria === "bebida" || produto.categoria === "sobremesa") {
    adicionarItemPersonalizado({
      id: produto.id,
      ponto: null,
      adicionais: [],
      observacao: "",
      precoUnitario: produto.preco
    }, botao);
    return;
  }

  produtoEmPersonalizacao = produto;
  botaoOrigemPersonalizacao = botao;

  formPersonalizarEl.reset();
  modalTituloEl.textContent = produto.nome;
  modalDescEl.textContent = produto.descricao;
  grupoPontoCarneEl.classList.toggle("d-none", produto.categoria !== "hamburguer");
  atualizarPrecoModal();

  modalPersonalizar.show();
}

window.abrirPersonalizacao = abrirPersonalizacao;

function gerarChaveItem({ id, ponto, adicionais, observacao }) {
  const nomesAdicionais = adicionais.map(a => a.nome).sort().join(",");
  return `${id}|${ponto || ""}|${nomesAdicionais}|${observacao.toLowerCase()}`;
}

function adicionarItemPersonalizado(dadosItem, botaoFeedback) {
  const produto = buscarProduto(dadosItem.id);
  if (!produto || produto.disponivel === false) return;

  const chave = gerarChaveItem(dadosItem);
  const existente = carrinho.find(i => i.chave === chave);

  if (existente) {
    existente.quantidade++;
  } else {
    carrinho.push({
      chave,
      ...dadosItem,
      quantidade: 1
    });
  }

  carrinhoConfirmadoEl.classList.add("d-none");
  salvarCarrinho();
  renderizarCarrinho();

  if (botaoFeedback) {
    const htmlOriginal = botaoFeedback.innerHTML;
    botaoFeedback.innerHTML = '<i class="bi bi-check-lg me-1" aria-hidden="true"></i> Adicionado';
    clearTimeout(botaoFeedback.timer);
    botaoFeedback.timer = setTimeout(() => {
      botaoFeedback.innerHTML = htmlOriginal;
    }, 1200);
  }
}

formPersonalizarEl.addEventListener("submit", evento => {
  evento.preventDefault();
  if (!produtoEmPersonalizacao) return;

  const pontoSelecionado = produtoEmPersonalizacao.categoria === "hamburguer"
    ? formPersonalizarEl.querySelector('input[name="pontoCarne"]:checked')?.value || "Ao ponto"
    : null;

  const adicionaisSelecionados = Array.from(checkboxesAdicionais)
    .filter(chk => chk.checked)
    .map(chk => ({ nome: chk.value, preco: Number(chk.dataset.preco) }));

  adicionarItemPersonalizado({
    id: produtoEmPersonalizacao.id,
    ponto: pontoSelecionado,
    adicionais: adicionaisSelecionados,
    observacao: observacaoLancheEl.value.trim(),
    precoUnitario: calcularPrecoPersonalizado()
  }, botaoOrigemPersonalizacao);

  modalPersonalizar.hide();
});


// Inicializa o cardápio e o carrinho ao carregar a página
renderizarCardapio();
renderizarCarrinho();
atualizarStatusLoja();
setInterval(atualizarStatusLoja, 60 * 1000);
