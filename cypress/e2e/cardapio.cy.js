describe("Cardápio e carrinho", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit("/");
  });

  it("filtra os produtos por categoria", () => {
    cy.get("#lista-produtos .card-produto").should("have.length", 12);

    cy.get('#filtros-categoria [data-categoria="prensado"]').click();

    cy.get("#lista-produtos .card-produto").should("have.length", 3);
    cy.contains("#lista-produtos .card-title", "Prensado Completo da Guarda").should("be.visible");
    cy.contains("#lista-produtos .card-title", "X-Intendência Clássico").should("not.exist");
  });

  it("destaca um card selecionado e remove o foco ao clicar fora", () => {
    cy.get("#lista-produtos .card-produto").first().click();

    cy.get("#lista-produtos").should("have.class", "tem-foco");
    cy.get("#lista-produtos .card-produto").first().should("have.class", "ativo");
    cy.get("#lista-produtos .card-produto").eq(1).should("not.have.class", "ativo");

    cy.get("#cardapio h2").click();

    cy.get("#lista-produtos").should("not.have.class", "tem-foco");
    cy.get("#lista-produtos .card-produto").first().should("not.have.class", "ativo");
  });

  it("adiciona um lanche com adicional ao carrinho sem enviar o pedido", () => {
    cy.get("#lista-produtos .card-produto").first()
      .contains("button", "Adicionar ao pedido")
      .click();

    cy.get("#modalPersonalizar").should("have.class", "show");
    cy.get('#lista-adicionais input[value="Bacon crocante"]').check();
    cy.get("#modal-preco-total").should("contain.text", "29,40");
    cy.get('#form-personalizar button[type="submit"]').click();

    cy.get("#carrinho-itens .item-carrinho").should("contain.text", "X-Intendência Clássico");
    cy.get("#carrinho-itens .item-carrinho-detalhes").should("contain.text", "Bacon crocante");
    cy.get("#carrinho-total").should("contain.text", "29,40");
    cy.get("#contador-carrinho").should("have.text", "1");
  });
});
