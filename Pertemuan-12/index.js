// Destructuring & Module
// 1. Destructuring (kebalikannya Structuring. Bedanya)
// const numbers = [1, 2, 3, 4, 5];  //structuring (array). Berdasarkan index, melakukan deklarasi array.

// let num1 = numbers[0];
// let num2 = numbers[1];
// let num2 = numbers[2];
// let num2 = numbers[3];
// let num2 = numbers[4]; 
//mengambil nilai di array dan menyimpan di variable yg berbeda (model lama)

//Destructuring ES6. Cara ES6, structuring array
// const [num1, num2, num3, num4, num5] = numbers; //model yang baru
// console.log(num1, num2, num3, num4, num5); 

//Destructuring sebagian item saja. Caranya:
// const [, , num3, , ] = numbers; //harus ada comanya untuk menandakan posisinya
// console.log(num3); 

//Cara kedua. Destructuring menggunakan rest parameter
// const [num1, num2, ...rest] = numbers; 
// console.log(num1, num2, rest);

// //Destructuring Object
// const student = {
//     fullName: "Astrid",
//     age: 19,
//     status: "Active",
// }

// const fullName2 = student.fullName;
// const age = student.age;
// const status = student.status;
//Diatas adalah cara lama

// const { fullName, age, status } = student;
// console.log(fullName, age, status);

//Destructuring Object sebagian saja
// const { age } = student;
// console.log(age);

//Destructuring object dengan rest parameter
// const { fullName, ...rest } = student;
// console.log(fullName, rest);
//rest tipe data array
//jika rest dipakai di array maka tipe data array 
//tapi jika dipakai di object maka tipe data object

//CONTOH DESTRUCTURING DI EXERCISE 4
//Nomor 1:
// function calculateAge(birthYear){
// }

// function yearUntilRetirement(object){
// 	var age = calculateAge(object.year);
// 	var retirement = 60 - age;

// 	if(retirement > 0){
//     	console.log(object.firstName + ' retires in '+ retirement + ' years');
// 	} else {
//     	console.log(object.firstName + ' is already retired.');
// 	}
// }

// yearUntilRetirement({year: 1987, firstName: 'John'});

// //Nomor 3:
// var phi = 3.14;
// var power = 2;
// var radius = 0;

// var calculateArea = function ({radius, power}) {
// };

// radius = 21;
// var area21 = calculateArea({radius: radius, power: 2 });

// radius = 7;
// var area7 = calculateArea({radius: radius, power: 2 });

// console.log('area with 21 radius: ' + area21 + ', and area with 7 radius: ' + area7);

//MODULE
//cuma bisa running di browser (front-end)
//live server (instal untuk mengetes module). Wajib!
//memungkinkan kita bertukar data secara file

// import {student} from "./data.js";   //wajib instal live server
 
// console.log(student); 

// //Kalau dari sisi back-end
// import {student} from "./data.js";   //wajib instal live server
// const student = requirel("./data.js"); 
// console.log(student); 


// import {student, numbers} from "./data.js";   
 
// console.log(student); 
// console.log(numbers);


import {student as mahasiswa, angka} from "./data.js";   
import sayGreetings from "./sayGreetings.js";

console.log(mahasiswa); 
console.log(angka);
ucapkanSalam();

//Inilah konsep module 