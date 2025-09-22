        const ProductsModule = ( 
            
            () => {        
            const products = [
                {
                    id: 1,
                    name:"WIENERPØLSE",
                    price:68.90,
                    img: "wienerpølser.jpg",
                    
                },
                {
                    id: 2,
                    name :"RØKT KJØTTPØLSE",
                    price :59.70,
                    img :"røkte-kjøttpølser.jpg" ,
                    
                },
                {
                    id: 3,
                    name :"KJØTTDEIG AV KYLLING" ,
                    price :49.90 ,  
                    img :"kyllingkjøttdeig.jpg" ,
                    
                },
                {
                    id: 4,
                    name :"KARBONADE" ,
                    price :55.90 ,
                    img :"karbonader.jpg" ,
                    
                },
                {
                    id: 5,
                    name :"KARBONADEDEIG" ,
                    price :59.90 ,
                    img :"karbonadedeig.jpg" ,
                    
                },
                {
                    id: 6,
                    name :"GRILLPØLSE" ,
                    price :59.90 ,
                    img :"grillpølser.jpg" ,
                    
                },
                {
                    id: 7,
                    name :"FÅRIKÅLKJØTT" ,
                    price : 69.90,
                    img : "fårikålkjøtt.jpg",
                    
                },
                {
                    id: 8,
                    name :"CHIPOTLE PØLSE",
                    price :55.60 ,
                    img :"chipotle-pølse.jpg" ,
                    
                }
            ];
            
            const getAllProducts = () => products;

            const addProduct = (product) => {
                const productArray = JSON.parse(localStorage.getItem("products")) || [];

                let filterArrayId = productArray.filter(item => item.id === product.id)
                
                if(filterArrayId.length > 0){
                    filterArrayId[0].amount += 1;
                    filterArrayId[0].price = product.price * filterArrayId[0].amount
                }

                else {
                    productArray.push({
                        ...product,
                        amount: 1,
                    });
                }

                localStorage.setItem("products", JSON.stringify(productArray));    
               
            };

            const checkProductExist = () => {
                let productExists = localStorage.getItem("products") === null ? false : true;
                
                return productExists;
            }

            const getArrayLocalStorage = () => {
                const getArray = localStorage.getItem("products")
                
                const array = JSON.parse(getArray);

                return array;
            }

            const removeProductsFromCart = () => {
                localStorage.clear("products");
            }

            const isExistingProduct = () => {
                const getArray = localStorage.getItem("products") === null? false : true
                return getArray;
            }

            return {
                getAllProducts,
                addProduct,
                checkProductExist,
                getArrayLocalStorage,
                removeProductsFromCart,
                isExistingProduct,
            }

    })();
    
    export const {getAllProducts, addProduct, checkProductExist, getArrayLocalStorage, removeProductsFromCart, isExistingProduct} = ProductsModule;

