function add(numberA: number, numberB: number): number {
    return numberA + numberB;
}

function add2(numberA: number, numberB: number, numberC?: number): number {
    if (numberC) {
        return numberA + numberB + numberC;
    }
    return numberA + numberB;
}

function applyDiscount(
    price: number, discount = 0.05 // 5%
): number {
    return price * (1 - discount);
}