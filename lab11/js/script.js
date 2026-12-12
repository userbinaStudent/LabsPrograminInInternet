
console.log("Завдання 1");

function findMax(a, b){
    return (a > b) ? a : b;
}


const a = Number(prompt("Введіть a:"));
const b = Number(prompt("Введіть b:"));



console.log("більше число = "+findMax(a,b));


console.log("Завдання 2");

const sub = function subtract(a, b){
    return a-b;
}

console.log(sub(a,b));

console.log("Завдання 3");

const sqrt=(n)=> Math.sqrt(n);
const n = Number(prompt("Введіть n:"));
console.log(sqrt(n));

console.log("Завдання 4");
const r = Number(prompt("Введіть r:"));
let sum = 0;
function geometricProgression(n, a, r) {
    if (n <= 0) {
        return 0;
    }
    return a + r * geometricProgression(n - 1, a, r);
}

console.log(geometricProgression(n, a, r));


console.log("Завдання 5");

function createDivider(divisor) {
    return function (number) {
        if (divisor === 0) {
            return "Ділення на нуль неможливе";
        }
        return number / divisor;
    };
}

const divideBy2 = createDivider(2);
const divideBy5 = createDivider(5);

console.log(divideBy2(10)); 
console.log(divideBy5(100)); 


console.log("Завдання 6");

function processSet(set, callback) {
    for (const element of set) {
        callback(element);
    }
}

const numbers = new Set([1, 2, 3, 4, 5]);

processSet(numbers, (x) => console.log(x * x));