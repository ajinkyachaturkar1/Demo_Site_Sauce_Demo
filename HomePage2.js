import ProductsPage2 from '../../support/PageObjects_Framework2/ProductsPage2'
class HomePage2{

    goTo(url){
        cy.visit(url)
    }

    login(username2, password2){
        cy.get('#user-name').type(username2)
    cy.get('input[name="password"]').type(password2)
    cy.get('#login-button').click()
    return new ProductsPage2()
    }
}
export default HomePage2