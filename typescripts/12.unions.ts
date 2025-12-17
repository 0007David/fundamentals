function add(a: number, b: number) {
    return a + b;
}
console.log(add(1, 8));

function add2(
    a: number | string, b: number | string
): number | string | null {
    if (typeof (a) == 'number' && typeof (b) == 'number') {
        return a + b;
    }
    if (typeof (a) == 'string' && typeof (b) == 'string') {
        return a.concat(b);
    }
    return null;
}
console.log(add2(11, 6));
console.log(add2('Hello ', 'World'));
console.log(add2('Hello ', 3));