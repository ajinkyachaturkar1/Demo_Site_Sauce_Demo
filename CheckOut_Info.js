import CheckOut_Overview from "./Checkout_Overview"

class CheckOut_info{
    checkOut_infoPageValidation(){
        cy.get('.title').should('contain', 'Checkout: Your Information').should('be.visible')
    }

    yourInformation(firstname, lastname,postalcode){
    cy.get('#first-name').type(firstname)
    cy.get('#last-name').type(lastname)
    cy.get('#postal-code').type(postalcode)
    cy.contains('Continue').click()
    return new CheckOut_Overview()
    }

}
export default CheckOut_info