class CheckOut_Complete{
    checkOut_CompletPageValidation(){
        cy.get('.complete-header').should('contain', 'Thank you for your order!')
    }

}
export default CheckOut_Complete