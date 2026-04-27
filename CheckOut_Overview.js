import CheckOut_Complete from "./CheckOut_Complete"

class CheckOut_Overview{
    checkOut_OverviewPageValidation(){
        cy.get('.title').should('contain', 'Checkout: Overview').should('be.visible')
    }

    clickOnFinishButton(){
        cy.get('#finish').click()
        return new CheckOut_Complete()
    }

}
export default CheckOut_Overview