const n = 5;

console.log("Завдання 1");

for(let i = 0; i < n; i++){
     let row = "";
    for(let j = 0; j< n-1;j++){
       row += (i + j) % 2 === 0 ? "1 " : "0 ";
    }
    console.log(row.trim());
}

console.log("Завдання 2");

const a = Number(prompt("Введіть a (перший елемент):"));
const r = Number(prompt("Введіть r (співвідношення):"));
const num = Number(prompt("Введіть n (кількість членів):"));

if (Number.isNaN(a) || Number.isNaN(r) || !Number.isInteger(num) || num <= 0) {
    console.log("Помилка: a і r мають бути числами, а n цілим додатним числом.");
} else {
    let term = a; // current member of the series
    let sum = 0;
    const series = [];

    for (let i = 0; i < n; i++) {
        series.push(term);
        sum += term;
        term *= r; // next member is the previous one multiplied by r
    }

    console.log("Ряд: " + series.join(" + "));
    console.log("Сума: " + sum);
}
