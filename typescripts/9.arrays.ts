let skill: string = 'Programming';
let skills: string[] = ['Programming', 'DevOps', 'Architecture'];
console.log(skills);
console.log(skills[2]);

const numbers = [1, 2, 3, 4, 5];

numbers.forEach(num => {
    console.log(num);
});

const newNumbes = numbers.map((value, index) => {
    return value * index;
})
console.log(newNumbes);


function sumar(a: number, b: number): number {
    return a + b;
}

const arrow = (a: number, b: number) => { return a + b; };

const total = numbers.
    reduce(
        (accumulator, currentValue) => accumulator + currentValue
    );

console.log(total);

let skill2: [string, number];
skill2 = ['programming', 23];

console.log(skill2);


