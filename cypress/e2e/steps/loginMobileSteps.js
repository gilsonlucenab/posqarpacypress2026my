import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que acesso o SauceDemo em um dispositivo {string}", (dispositivo) => {
    try {
        const [width, height] = JSON.parse(dispositivo);
        cy.viewport(width, height);
    }   catch {
        cy.viewport(dispositivo);
    }
    cy.visit("/");
    cy.log(`Viewport configurado para: ${dispositivo}`);
});

When("realizo login mobile com o usuário {string} e senha {string}", (usuario, senha) => {
  cy.get('[data-test="username"]').clear().type(usuario);
  cy.get('[data-test="password"]').clear().type(senha);
  cy.get('[data-test="login-button"]').click();
});

Then("devo ser redirecionado para a vitrine de produtos mobile", () => {
  cy.url().should("include", "/inventory.html");
});

Then("os produtos devem ser exibidos em uma unica coluna vertical", () => {
  cy.get(".inventory_item").then(($items) => {
    const posicoes = [...$items].map((el) => Cypress.$(el).offset());
    posicoes.forEach(({ left })=> {
        expect(left).to.be.closeTo(posicoes[0].left, 2);
    });
    posicoes.forEach(({ top }, index) => {
      if (index > 0) {
        expect(top).to.be.greaterThan(posicoes[index - 1].top);
      }
    });
  });
});
