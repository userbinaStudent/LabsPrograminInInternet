//Завдання 1

// console.log(a); // undefine
// var a = 10;
// console.log(b); //  Uncaught ReferenceError: Cannot access 'b' before initialization
// let b = 20;
// console.log(c); //   Uncaught ReferenceError: Cannot access 'c' before initialization
// const c = 30;


//Завдання 2
// function testScope() {
// if (true) {
// var x = 5;
// let y = 10;
// const z = 15;
// }
// console.log(x); // 5
// console.log(y); //  Uncaught ReferenceError: Cannot access 'y' before initialization
// console.log(z); //  Uncaught ReferenceError: Cannot access 'z' before initialization
// }
// testScope();


//Завдання 3

// console.log(5 + "5"); // 55
// console.log("5" - 2); // 3
// console.log(true + false); // 1
// console.log(null + 1); // 1
// console.log(undefined + 1); // NaN
// console.log(0 == false); // true
// console.log(0 === false); // false  


//Завдання 4

// const person = {
// name: "John",
// age: 30
// };
// person.age = 31;
// person.city = "New York";
// console.log(person); // {name:'John', age: 31, city: 'New York'}
// person = { name: "Alice", age: 25 }; // не працює 


//Завдання 5
// function checkType(value) {
// return typeof(value);
// }
// console.log(checkType(10)); // "number"
// console.log(checkType("Hello")); // "string"
// console.log(checkType(null)); // "object"

