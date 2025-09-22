    import {getAllProducts, addProduct} from "./modules/module.js";

    const productsOutput = document.getElementById("products--output");

    const showProducts = (products) => {
        
        let htmlTxt = "";
        
        products.forEach(product => {
            htmlTxt += `<article class="col-3 col-6 col-12">
                            <div class="image-container">
                                <img class="responsive-image" src="images/${product.img}">
                            </div>
                            <div class="product-content">
                                <h3>${product.name}</h3>
                                <span id="price">Pris: ${product.price}</span>
                                <button type="button" class="product--add">Add to cart</button>
                            </div>
                            </article>
`;
        })
            productsOutput.innerHTML = htmlTxt;
            const buttons = document.querySelectorAll(".product--add");

            buttons.forEach((productButton, index) => {
                productButton.addEventListener('click', () => {
                    const product = products[index];
                    addProduct(product)
                    alert(`${product.name} has been added to cart`);
                })
            })
        }

            const showAllProducts = () => {
                const products = getAllProducts();
                showProducts(products);
            }
   
            (
    () => {
        showAllProducts();
    }
)();


