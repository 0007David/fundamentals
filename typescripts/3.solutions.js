function getProduct(id) {
    return {
        id: id,
        name: "Awesome product ".concat(id),
        price: 99
    };
}
var product = getProduct(1);
console.log("The product ".concat(product.name, " and price ").concat(product.price));
