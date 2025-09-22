import {checkProductExist, getArrayLocalStorage, removeProductsFromCart, isExistingProduct} from "./modules/module.js";

const tableOutput = document.getElementById("cart--output");
const buttonRemove = document.getElementById("product--removeAll");

const outputProducts = () => {
    if (checkProductExist()) {
        let cart = getArrayLocalStorage();
        let htmlTxt = `
        <table class="table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Navn</th>
                    <th>Pris</th>
                    <th>Bilde</th>
                    <th>Antall</th>
                </tr>
            <thead>
        <tbody>        
        `;

        cart.forEach((product) => {
            htmlTxt += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td><img class="responsiveTableImage" src="images/${product.img}"></td>
                <td>${product.amount}</td>
            </tr>
            `;
        
        });
        htmlTxt +=`
            </tbody>
        </table>
        `
        tableOutput.innerHTML = htmlTxt;
    }
    else {
        tableOutput.innerHTML = "Handlekurv tom";
    }
}

(() => {
    outputProducts();
})();

buttonRemove.addEventListener('click', () => {
    removeProductsFromCart()
    outputProducts()
});


