import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const mobileMenu = "#menu-mobile-navegacao";

Given("que acesso o site angelofdiasg.tech em viewport mobile", () => {
  cy.viewport(390, 844);
  cy.visit("https://angelofdiasg.tech/");
});

Given("que acesso o site angelofdiasg.tech em viewport iphone-xr", () => {
  cy.viewport("iphone-xr");
  cy.visit("https://angelofdiasg.tech/");
});

Given("que acesso o site angelofdiasg.tech no viewport {int} por {int}", (largura, altura) => {
  cy.viewport(largura, altura);
  cy.visit("https://angelofdiasg.tech/");
});

Then("o botão de menu hambúrguer está visível", () => {
  cy.get('button[aria-label="Abrir menu de navegação"]').should("be.visible");
});

Then("os links de navegação móveis não estão visíveis antes de abrir o menu", (links) => {
  cy.get("body").then(($body) => {
    links.hashes().forEach(({ link, href }) => {
      const mobileLink = $body.find(`${mobileMenu} a[href="${href}"]`);
      expect(mobileLink.is(":visible"), `link ${link} no menu móvel recolhido`).to.equal(false);
    });
  });
});

When("abro o menu de navegação", () => {
  cy.get('button[aria-label="Abrir menu de navegação"]').click();
});

When("clico em {string} no menu de navegação", (link) => {
  cy.get(mobileMenu).contains("a", link).click();
});

Then("a URL contém a âncora {string}", (anchor) => {
  cy.location("hash").should("eq", anchor);
});

Then("o menu móvel exibe os links principais", (links) => {
  cy.get(mobileMenu)
    .should("be.visible")
    .within(() => {
      links.hashes().forEach(({ link }) => {
        if (link === "Blog") {
          cy.get('a[href="/blog"]').should("be.visible");
        } else {
          cy.contains("a", link).should("be.visible");
        }
      });
    });
});

When("fecho o menu de navegação", () => {
  cy.get('button[aria-label="Fechar menu de navegação"]').click();
});

Then("o menu de navegação móvel fica oculto", () => {
  cy.get(mobileMenu).should("not.exist");
});
