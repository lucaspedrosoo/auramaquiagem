document.addEventListener("DOMContentLoaded", () => {
  // 1. CATÁLOGO DE PRODUTOS COM FOTOS REAIS
  const produtos = [
    {
      id: 1,
      nome: "Base Líquida Velvet Matte",
      categoria: "rosto",
      preco: 89.90,
      imagem: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=600&q=80",
      descricao: "Cobertura média a alta com acabamento aveludado e controle de oleosidade por até 12 horas. Enriquecida com ácido hialurônico."
    },
    {
      id: 2,
      nome: "Batom Líquido Ruby Kiss",
      categoria: "labios",
      preco: 45.00,
      imagem: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
      descricao: "Vermelho intenso com textura confortável que não craquela e não transfere. Alta pigmentação desde a primeira camada."
    },
    {
      id: 3,
      nome: "Paleta de Sombras Sunset Glow",
      categoria: "olhos",
      preco: 129.90,
      imagem: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
      descricao: "12 tons entre opacos aveludados e cintilantes ultrafinos para criar desde looks naturais até esfumados marcantes."
    },
    {
      id: 4,
      nome: "Kit 5 Pincéis Profissionais Rose",
      categoria: "acessorios",
      preco: 95.00,
      imagem: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
      descricao: "Cerdas sintéticas ultra macias de alta densidade para aplicação impecável de base, pó, blush e sombra."
    },
    {
      id: 5,
      nome: "Blush Compacto Peach Bloom",
      categoria: "rosto",
      preco: 54.90,
      imagem: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
      descricao: "Efeito saúde imediato com partículas iluminadoras sutis que se adaptam a diversos tons de pele."
    },
    {
      id: 6,
      nome: "Gloss Labial Crystal Shine",
      categoria: "labios",
      preco: 39.90,
      imagem: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=600&q=80",
      descricao: "Brilho espelhado sem sensação pegajosa, com óleo de jojoba e vitamina E para hidratação profunda."
    },
    {
      id: 7,
      nome: "Máscara de Cílios Volume Extremo",
      categoria: "olhos",
      preco: 62.00,
      imagem: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=600&q=80",
      descricao: "Aplicador anatômico que alcança até os menores fios, proporcionando alongamento e curvatura à prova d'água."
    },
    {
      id: 8,
      nome: "Esponja Blender Gota Soft",
      categoria: "acessorios",
      preco: 29.90,
      imagem: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=600&q=80",
      descricao: "Expande de tamanho quando umedecida, garantindo acabamento natural e sem marcas de produto na pele."
    }
  ];

  // 2. ESTADO DA LOJA
  let carrinho = JSON.parse(localStorage.getItem("aura_carrinho")) || [];
  let categoriaAtual = "todos";
  let descontoPercentual = 0;

  const formatarMoeda = (valor) => {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  };

  // 3. RENDERIZAR PRODUTOS E FILTROS
  function renderizarProdutos() {
    const grid = document.getElementById("grid-produtos");
    const termo = document.getElementById("input-busca").value.toLowerCase();
    const ordem = document.getElementById("filtro-preco").value;

    let filtrados = produtos.filter((p) => {
      const okCat = categoriaAtual === "todos" || p.categoria === categoriaAtual;
      const okBusca = p.nome.toLowerCase().includes(termo) || p.descricao.toLowerCase().includes(termo);
      return okCat && okBusca;
    });

    if (ordem === "menor") filtrados.sort((a, b) => a.preco - b.preco);
    if (ordem === "maior") filtrados.sort((a, b) => b.preco - a.preco);

    grid.innerHTML = "";

    if (filtrados.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px;">Nenhum produto encontrado.</p>`;
      return;
    }

    filtrados.forEach((produto) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-img-box" data-detalhe="${produto.id}">
          <span class="cat-tag">${produto.categoria}</span>
          <img src="${produto.imagem}" alt="${produto.nome}">
        </div>
        <div class="product-info">
          <h3 class="product-title" data-detalhe="${produto.id}">${produto.nome}</h3>
          <p class="product-desc">${produto.descricao.substring(0, 75)}...</p>
          <div class="product-price">
            ${formatarMoeda(produto.preco)}
            <span class="product-installment">ou 3x de ${formatarMoeda(produto.preco / 3)} sem juros</span>
          </div>
          <button class="btn-primary btn-block" data-add="${produto.id}">
            Adicionar à Sacola
          </button>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // 4. EVENTOS DE CLIQUE NOS PRODUTOS
  document.getElementById("grid-produtos").addEventListener("click", (e) => {
    const btnAdd = e.target.closest("[data-add]");
    const areaDetalhe = e.target.closest("[data-detalhe]");

    if (btnAdd) {
      adicionarAoCarrinho(Number(btnAdd.dataset.add));
    } else if (areaDetalhe) {
      abrirDetalhes(Number(areaDetalhe.dataset.detalhe));
    }
  });

  function abrirDetalhes(id) {
    const produto = produtos.find((p) => p.id === id);
    if (!produto) return;

    const container = document.getElementById("conteudo-detalhes");
    container.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">
      <div>
        <span class="badge">${produto.categoria}</span>
        <h2 style="margin: 12px 0;">${produto.nome}</h2>
        <p style="color: var(--text-muted); line-height: 1.6; margin-bottom: 20px;">${produto.descricao}</p>
        <div class="product-price" style="font-size: 1.7rem;">
          ${formatarMoeda(produto.preco)}
          <span class="product-installment">Em até 3x de ${formatarMoeda(produto.preco / 3)} sem juros</span>
        </div>
        <button id="btn-modal-add" class="btn-primary btn-block">Adicionar à Sacola</button>
      </div>
    `;

    document.getElementById("btn-modal-add").onclick = () => {
      adicionarAoCarrinho(produto.id);
      fecharModal("modal-detalhes");
    };

    abrirModal("modal-detalhes");
  }

  // 5. CARRINHO DE COMPRAS
  function salvarCarrinho() {
    localStorage.setItem("aura_carrinho", JSON.stringify(carrinho));
    atualizarCarrinho();
  }

  function adicionarAoCarrinho(id) {
    const existente = carrinho.find((item) => item.id === id);
    if (existente) {
      existente.quantidade++;
    } else {
      const prod = produtos.find((p) => p.id === id);
      carrinho.push({ ...prod, quantidade: 1 });
    }
    salvarCarrinho();
    mostrarToast("Produto adicionado à sacola!");
    abrirCarrinho();
  }

  function calcularTotais() {
    const subtotal = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
    const desconto = subtotal * descontoPercentual;
    const total = subtotal - desconto;
    return { subtotal, desconto, total };
  }

  function atualizarCarrinho() {
    const lista = document.getElementById("itens-carrinho");
    const contador = document.getElementById("contador-carrinho");

    const qtdTotal = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
    contador.innerText = qtdTotal;

    if (carrinho.length === 0) {
      lista.innerHTML = `<p style="text-align:center; color: var(--text-muted); margin-top: 40px;">Sua sacola está vazia.</p>`;
    } else {
      lista.innerHTML = carrinho.map((item) => `
        <div class="cart-item">
          <img src="${item.imagem}" alt="${item.nome}">
          <div class="cart-item-info">
            <strong>${item.nome}</strong>
            <p style="color: var(--primary); font-weight: bold;">${formatarMoeda(item.preco * item.quantidade)}</p>
            <div class="qty-controls">
              <button class="qty-btn" data-menos="${item.id}">-</button>
              <span>${item.quantidade}</span>
              <button class="qty-btn" data-mais="${item.id}">+</button>
              <button class="remove-btn" data-remover="${item.id}">Remover</button>
            </div>
          </div>
        </div>
      `).join("");
    }

    const { subtotal, desconto, total } = calcularTotais();
    document.getElementById("valor-subtotal").innerText = formatarMoeda(subtotal);
    document.getElementById("valor-desconto").innerText = `- ${formatarMoeda(desconto)}`;
    document.getElementById("valor-total").innerText = formatarMoeda(total);
  }

  document.getElementById("itens-carrinho").addEventListener("click", (e) => {
    const menos = e.target.closest("[data-menos]");
    const mais = e.target.closest("[data-mais]");
    const remover = e.target.closest("[data-remover]");

    if (menos) {
      const item = carrinho.find((i) => i.id === Number(menos.dataset.menos));
      if (item.quantidade > 1) item.quantidade--;
      else carrinho = carrinho.filter((i) => i.id !== item.id);
      salvarCarrinho();
    } else if (mais) {
      const item = carrinho.find((i) => i.id === Number(mais.dataset.mais));
      item.quantidade++;
      salvarCarrinho();
    } else if (remover) {
      carrinho = carrinho.filter((i) => i.id !== Number(remover.dataset.remover));
      salvarCarrinho();
    }
  });

  // Cupom de Desconto
  document.getElementById("btn-aplicar-cupom").addEventListener("click", () => {
    const code = document.getElementById("input-cupom").value.trim().toUpperCase();
    const msg = document.getElementById("msg-cupom");

    if (code === "AURA10") {
      descontoPercentual = 0.10;
      msg.innerText = "Cupom AURA10 aplicado (10% OFF)!";
      msg.style.color = "#2b9348";
    } else {
      descontoPercentual = 0;
      msg.innerText = "Cupom inválido. Tente AURA10.";
      msg.style.color = "#dc3545";
    }
    atualizarCarrinho();
  });

  // 6. CHECKOUT E PAGAMENTO
  document.getElementById("btn-ir-checkout").addEventListener("click", () => {
    if (carrinho.length === 0) {
      mostrarToast("Adicione produtos à sacola antes de finalizar!");
      return;
    }
    fecharCarrinho();
    atualizarMetodoPagamento();
    abrirModal("modal-checkout");
  });

  function atualizarMetodoPagamento() {
    const metodo = document.querySelector('input[name="pagamento"]:checked').value;
    const boxPix = document.getElementById("box-pix");
    const boxCartao = document.getElementById("box-cartao");
    const grupoParcelas = document.getElementById("grupo-parcelas");
    const { total } = calcularTotais();

    let valorFinal = total;

    if (metodo === "pix") {
      boxPix.classList.remove("hidden");
      boxCartao.classList.add("hidden");
      valorFinal = total * 0.95; // 5% desconto extra no PIX
    } else {
      boxPix.classList.add("hidden");
      boxCartao.classList.remove("hidden");
      grupoParcelas.style.display = metodo === "credito" ? "block" : "none";

      if (metodo === "credito") {
        const select = document.getElementById("select-parcelas");
        select.innerHTML = "";
        for (let i = 1; i <= 6; i++) {
          select.innerHTML += `<option value="${i}">${i}x de ${formatarMoeda(total / i)} sem juros</option>`;
        }
      }
    }

    document.getElementById("checkout-valor-final").innerText = formatarMoeda(valorFinal);
  }

  document.querySelectorAll('input[name="pagamento"]').forEach((radio) => {
    radio.addEventListener("change", atualizarMetodoPagamento);
  });

  document.getElementById("form-checkout").addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("cliente-nome").value;
    const metodo = document.querySelector('input[name="pagamento"]:checked').value.toUpperCase();
    const totalPago = document.getElementById("checkout-valor-final").innerText;
    const pedidoNum = Math.floor(100000 + Math.random() * 900000);

    document.getElementById("resumo-pedido-sucesso").innerHTML = `
      Obrigado, <strong>${nome}</strong>!<br>
      Pedido <strong>#${pedidoNum}</strong> confirmado via <strong>${metodo}</strong>.<br>
      Valor total: <strong>${totalPago}</strong>.
    `;

    carrinho = [];
    descontoPercentual = 0;
    salvarCarrinho();
    e.target.reset();

    fecharModal("modal-checkout");
    abrirModal("modal-sucesso");
  });

  // 7. CONTROLES DE INTERFACE (MODAIS, CATEGORIAS, BUSCA, DARK MODE)
  function abrirCarrinho() {
    document.getElementById("drawer-carrinho").classList.add("open");
    document.getElementById("overlay").classList.add("active");
  }

  function fecharCarrinho() {
    document.getElementById("drawer-carrinho").classList.remove("open");
    document.getElementById("overlay").classList.remove("active");
  }

  function abrirModal(id) {
    document.getElementById(id).classList.add("open");
    document.getElementById("overlay").classList.add("active");
  }

  function fecharModal(id) {
    document.getElementById(id).classList.remove("open");
    document.getElementById("overlay").classList.remove("active");
  }

  function mostrarToast(texto) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = texto;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }

  document.getElementById("btn-abrir-carrinho").addEventListener("click", abrirCarrinho);
  document.getElementById("btn-fechar-carrinho").addEventListener("click", fecharCarrinho);
  document.getElementById("overlay").addEventListener("click", () => {
    fecharCarrinho();
    document.querySelectorAll(".modal").forEach((m) => m.classList.remove("open"));
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => fecharModal(btn.dataset.close));
  });

  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      categoriaAtual = btn.dataset.cat;
      document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const nomes = {
        todos: "Todos os Produtos",
        rosto: "Rosto & Pele",
        labios: "Lábios",
        olhos: "Olhos",
        acessorios: "Pincéis & Acessórios"
      };
      document.getElementById("titulo-categoria").innerText = nomes[categoriaAtual];
      renderizarProdutos();
    });
  });

  document.getElementById("logo-home").addEventListener("click", () => {
    document.querySelector('.cat-btn[data-cat="todos"]').click();
  });

  document.getElementById("input-busca").addEventListener("input", renderizarProdutos);
  document.getElementById("btn-busca").addEventListener("click", renderizarProdutos);
  document.getElementById("filtro-preco").addEventListener("change", renderizarProdutos);

  document.getElementById("btn-tema").addEventListener("click", (e) => {
    document.body.classList.toggle("dark-mode");
    e.target.innerText = document.body.classList.contains("dark-mode") ? "Tema Claro" : "Tema Escuro";
  });

  document.getElementById("cliente-cep").addEventListener("input", (e) => {
    let v = e.target.value.replace(/\D/g, "");
    if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5, 8);
    e.target.value = v;
  });

  // Inicializa a loja
  renderizarProdutos();
  atualizarCarrinho();
});