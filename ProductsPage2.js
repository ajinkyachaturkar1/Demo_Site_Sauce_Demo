import CartPage2 from "./CartPage2"

class ProductsPage2{

    pageValidation(){
        cy.contains('Products').should('be.visible')
    }

    selectProduct(productName2){
        cy.get('.inventory_item').filter(`:contains(${productName2})`) //product selection
    .then($element =>
    {
        cy.wrap($element).should('have.length', 1)
        cy.wrap($element).contains('button', 'Add to cart').click()
    }
    )
    }

    selectionValidation(){
        cy.contains('button','Remove').should('be.visible')
    }

    goToCart(){
        cy.get('.shopping_cart_link').click()
        return new CartPage2()

    }
}
export default ProductsPage2