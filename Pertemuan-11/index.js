// Rest Parameter & Spread Operator (...)
// 1. Rest Parameter 

// const funct1 = () => {
//     let array = [param1, param2, param3, param4, param5];
//     let result = 0;
//     array.forEach((item) => (result += item));
//     console.log(result);
// }

// funct1(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
// Contoh Lain
const funct1 = (param1, param2, ...rest) => {
    let result = 0;
    rest.forEach((item) => (result += item));
    console.log(result);
}

funct1(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

// 2. Spread Operator 
// Berkaitan dengan array dan object 

const number = [1, 2, ,3, 4, 5];
console.log(number);
console.log(...number)  //disebarkan(kita buka) --> output 1, 2, 3, 4, 5 (kesamping beda dgn array)

//Kegunaan Spread Operator pada Array
//1. Duplikasi Array
// const numbers2 = number;
// number.push(6);
// console.log(numbers2);

let numbers2 = [...number];
numbers2.push(6);
console.log(numbers2);

//2. Menggabungkan Array
let num1 = [1, 2, 3];
let num2 = [4, 5, 6];
let num3 = [7, 8, 9];
let combineNum1 = num1.concat(num2, num3);
let combineNum2 = [...num1, ...num2, ...num3];
console.log(combineNum1);
console.log(combineNum2);

// Kegunaan Object
//1. Duplikasi Object
const student = {
    fullName: "Astrid",
    status: "Active",
};

const student2 = { ...student, address: "Manado"};
console.log(student2);

//2. Menggabungkan Object 
const obj1 = { a: 1, b: 2};
const obj2 = { c: 3, d: 4};

const combineObj = { ...obj1, ...obj2};
console.log(combineObj);