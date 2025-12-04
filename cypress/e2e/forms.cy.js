
describe("Forms spec", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.get("[data-cy=nav-cardset]").click();
    cy.get("#create-set-btn").click();
  });

  it("happy path: create set", () => {
    cy.get("[data-cy=create-set-title]").type("Biology 101");
    cy.get("[data-cy=create-set-submit]").click();
    cy.get("#sets-list").should("contain", "Set: Biology 101");
  });

  it("unhappy path: empty title shows error", () => {
    cy.get("[data-cy=create-set-title]").clear();
    cy.get("[data-cy=create-set-submit]").click();
    cy.get("[data-cy=create-set-error]").should("be.visible");
  });
});
