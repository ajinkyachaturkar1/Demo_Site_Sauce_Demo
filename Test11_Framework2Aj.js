import CartPage2 from "../../support/PageObjects_Framework2/CartPage2"
import CheckOut_Complete from "../../support/PageObjects_Framework2/CheckOut_Complete"
import CheckOut_info from "../../support/PageObjects_Framework2/Checkout_Info"
import CheckOut_Overview from "../../support/PageObjects_Framework2/Checkout_Overview"
import HomePage2 from "../../support/PageObjects_Framework2/HomePage2"
import ProductsPage2 from '../../support/PageObjects_Framework2/ProductsPage2'


describe("E2E Demo Ecommerse Test Suite", function () {
    before(function () {
        cy.fixture('example').then(function(data) {
            this.data = data
            this.homepage2 = new HomePage2
        })
    })
    it('Order Place', function () {
        const productName2 = "Sauce Labs Bolt T-Shirt"
        this.homepage2.goTo('https://www.saucedemo.com/')
        const productPage2 = this.homepage2.login(this.data.username2, this.data.password2)
        productPage2.pageValidation() //assertion for navigating to products page
        productPage2.selectProduct(productName2)
        productPage2.selectionValidation()//assertion for product selected
        productPage2.goToCart()

        const cartpage = new CartPage2()
        cartpage.cartPageValidation() //assertion for cart page
        cartpage.clickOnCheckOutButton()

        const checkOut_info = new CheckOut_info()
        checkOut_info.checkOut_infoPageValidation()
        checkOut_info.yourInformation(this.data.firstname, this.data.lastname, this.data.postalcode)

        const checkOut_Overview = new CheckOut_Overview()
        checkOut_Overview.checkOut_OverviewPageValidation()
        checkOut_Overview.clickOnFinishButton()

        const checkOut_Complete = new CheckOut_Complete()
        checkOut_Complete.checkOut_CompletPageValidation()





    })
})