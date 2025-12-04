
describe("Navigation spec", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("navigates to Card Set page", () => {
    cy.get("[data-cy=nav-cardset]").click();
    cy.get("#cardsets").should("be.visible");
  });

  it("navigates to About page", () => {
    cy.get("[data-cy=nav-about]").click();
    cy.get("#about").should("be.visible");
  });

  it("navigates to Home page", () => {
    cy.get("[data-cy=nav-home]").click();
    cy.get("#home").should("be.visible");
  });
});
