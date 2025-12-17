interface Product {
    id: number;
    name: string;
    price: number;
}

function getProduct(id: number): Product {
    return {
        id,
        name: `Awesome product ${id}`,
        price: 99
    }
}

const product: Product = getProduct(1);

console.log(`The product ${product.name} and price ${product.price}`);
