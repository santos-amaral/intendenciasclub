// ===== Animações e efeitos de rolagem (GSAP + ScrollTrigger + SplitText) =====
// Fica separado do script.js: aqui só tem movimento, nenhuma regra do pedido.
// Quem ativou "reduzir movimento" no sistema vê o site sem essas animações.

(() => {
  // Sem a biblioteca (sem internet, CDN fora do ar), o site funciona normalmente sem animação
  if (!window.gsap || !window.ScrollTrigger || !window.SplitText) return;

  gsap.registerPlugin(ScrollTrigger, SplitText);

  // ----- Vale para todos (não é movimento decorativo) -----

  // Navbar mais fina e com sombra depois de rolar um pouco
  ScrollTrigger.create({
    start: 40,
    end: "max",
    toggleClass: { targets: ".navbar-rancho", className: "rolou" }
  });

  // Barra de progresso da leitura
  gsap.to(".barra-progresso", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: true }
  });

  // ----- Só para quem não pediu menos movimento -----
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // 1. Entrada do topo: o título é "carimbado" letra por letra
    const titulo = new SplitText(".hero-titulo", { type: "words,chars" });

    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(".hero-fundo", { scale: 1.15, duration: 1.8, ease: "power2.out" }, 0)
      .from("#status-loja", { autoAlpha: 0, y: 12, duration: 0.5 }, 0.15)
      .from(titulo.chars, {
        autoAlpha: 0,
        yPercent: 35,
        scale: 1.6,
        rotate: () => gsap.utils.random(-10, 10),
        duration: 0.55,
        ease: "back.out(2)",
        stagger: 0.022
      }, 0.25)
      .from(".hero-texto", { autoAlpha: 0, y: 18, duration: 0.7 }, "-=0.3")
      .from(".hero-banner .d-sm-flex", { autoAlpha: 0, y: 18, duration: 0.7 }, "-=0.5");

    // 2. Profundidade no topo: a foto desce mais devagar e o texto some aos poucos
    const rolagemTopo = { trigger: ".hero-banner", start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero-fundo", { yPercent: 10, ease: "none", scrollTrigger: rolagemTopo });
    gsap.to(".hero-conteudo", { y: -70, opacity: 0.15, ease: "none", scrollTrigger: { ...rolagemTopo } });

    // 3. Faixa amarela desliza para a esquerda conforme a rolagem
    const trilho = document.querySelector(".faixa-trilho");
    trilho.innerHTML += trilho.innerHTML; // dobra o conteúdo para nunca sobrar espaço vazio
    gsap.fromTo(trilho, { xPercent: 0 }, {
      xPercent: -30,
      ease: "none",
      scrollTrigger: { trigger: ".faixa", start: "top bottom", end: "bottom top", scrub: 0.6 }
    });

    // 4. Títulos, textos e blocos aparecem quando chegam na tela
    const revelar = gsap.utils.toArray([
      ".secao-cardapio .titulo-secao",
      ".secao-cardapio .texto-apoio",
      "#filtros-categoria .btn",
      ".secao-passos .titulo-secao",
      ".secao-passos .texto-apoio",
      ".passo h3",
      ".passo p",
      ".secao-contato .titulo-secao",
      ".info-contato"
    ].join(","));

    gsap.set(revelar, { autoAlpha: 0, y: 36 });
    ScrollTrigger.batch(revelar, {
      start: "top 88%",
      once: true,
      onEnter: lote => gsap.to(lote, {
        autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true
      })
    });

    // 5. Cards do cardápio: entram em sequência na rolagem e de novo ao trocar o filtro
    const lista = document.getElementById("lista-produtos");
    let gatilhosCards = [];

    function animarCards(primeiraVez) {
      gatilhosCards.forEach(g => g.kill());
      gatilhosCards = [];
      const colunas = Array.from(lista.children);

      if (primeiraVez) {
        gsap.set(colunas, { autoAlpha: 0, y: 50 });
        gatilhosCards = ScrollTrigger.batch(colunas, {
          start: "top 90%",
          once: true,
          onEnter: lote => gsap.to(lote, {
            autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12, overwrite: true
          })
        });
      } else {
        gsap.fromTo(colunas,
          { autoAlpha: 0, y: 24, scale: 0.97 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out", stagger: 0.06, overwrite: true }
        );
      }
      ScrollTrigger.refresh();
    }

    animarCards(true);
    // O script.js redesenha os cards ao trocar o filtro; quando isso acontece, anima os novos
    const observaCards = new MutationObserver(() => animarCards(false));
    observaCards.observe(lista, { childList: true });

    // 6. Como pedir: a linha entre os passos é desenhada pela rolagem e os números "saltam"
    gsap.fromTo(".passos", { "--progresso-linha": 0 }, {
      "--progresso-linha": 1,
      ease: "none",
      scrollTrigger: { trigger: ".passos", start: "top 75%", end: "bottom 55%", scrub: true }
    });
    gsap.from(".passo-numero", {
      scale: 0,
      duration: 0.6,
      ease: "back.out(2.2)",
      stagger: 0.25,
      scrollTrigger: { trigger: ".passos", start: "top 80%", once: true }
    });

    // 7. Contador do carrinho "pula" quando entra um item
    const contador = document.getElementById("contador-carrinho");
    let ultimoTotal = Number(contador.textContent);
    const observaContador = new MutationObserver(() => {
      const total = Number(contador.textContent);
      if (total > ultimoTotal) {
        gsap.fromTo(contador, { scale: 1.8 }, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" });
        gsap.fromTo("#btn-carrinho", { rotate: -4 }, { rotate: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
      }
      ultimoTotal = total;
    });
    observaContador.observe(contador, { childList: true, characterData: true, subtree: true });

    // Limpeza se a preferência de movimento mudar com a página aberta
    return () => {
      observaCards.disconnect();
      observaContador.disconnect();
      titulo.revert();
    };
  });

  // Recalcula as posições depois que fontes e fotos terminam de carregar
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
