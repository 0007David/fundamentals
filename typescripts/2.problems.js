let box;

console.log(typeof (box));

//...
box = 'Hello'
console.log(typeof (box));

function getProduct(id) {
    return {
        id,
        name: `Awesome product ${id}`,
        price: 99
    }
}

const product = getProduct(1);

console.log(`The product ${product.name} and price ${product.price}`);

