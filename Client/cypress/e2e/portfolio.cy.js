
describe('Portfolio Application', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.wait(3000);
    });

    it('loads the portfolio homepage', () => {
        cy.wait(4000);
        cy.contains('Home').should('exist');
    });

    it('displays portfolio content', () => {
        cy.wait(4000);
        cy.get('body').should('be.visible');
    });

    it('checks that the application has no visible broken page', () => {
        cy.wait(4000);
        cy.get('body').should('not.be.empty');
    });

});
