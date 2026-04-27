class CartPage2{
    cartPageValidation(){
        cy.get('.title').should('contain', 'Your Cart').should('be.visible')
    }

    clickOnCheckOutButton(){
        cy.contains('Checkout').click()
    }

}
export default CartPage2