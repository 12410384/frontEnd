// Asynchronouse JavaScript

//Synchronouse --> istilalh lain single thread atau blocking 
//Cth: pertemuan offline --> Synchronouse
//Asynchronouse = tidak terjadi secara bersama (pertemuan online)

// console.log("Proses 1");
// console.log("Proses 2");
// console.log("Proses 3"); //jika proses ini memakan waktu lama akan terblock
// console.log("Proses 4");
//contoh diatas adalah Syn
//kenapa disebut blocking = sir berusaha semua mengerti, kalau ada satu  yg tidak mengerti maka belum akan
//lanjut materi (terjadi blocking)

//Asynchronouse --> multi thread atau non blocking
// 1. Berjalan secara Paralel
console.log("Proses 1");
console.log("Proses 2");
setTimeout(() => {       //function yang berjalan secara asyn
    console.log("Proses 3");
}, 3000);   //output = terakhir                   
console.log("Proses 4");

// Contoh lain (berjalan secara paralel) -- Raise Condition
setTimeout(() => {       
    console.log("Proses 1");
}, 5000);
setTimeout(() => {      
    console.log("Proses 2");
}, 2000);
setTimeout(() => {      
    console.log("Proses 3");
}, 4000);
setTimeout(() => {       
    console.log("Proses 4");
}, 1000);

// 2. Berjalan secara Concurrency / Concurrent
//perbedaannya, keduanya secara asyn tetapi paralel start sama-sama, concurrency start berurutan tapi tidak diblock

//ini contoh IS5 --> callback hell (piramid of doom)
setTimeout(() => {       
    console.log("Proses 1");
    setTimeout(() => {       
        console.log("Proses 2");
        setTimeout(() => {       
            console.log("Proses 3");
            setTimeout(() => {       
                console.log("Proses 4");
            }, 5000);
        }, 5000);
    }, 5000);
}, 5000); 

//ini contoh IS6 --> Promise
let condition = true;   //(jika kondisinya berhasil) 
const newPromise = new Promise((resolv, reject) => {   //resolv dijalankan jika promise berhasil sedangkan reject kebalikannya
    if (condition) { 
        resolve("Berhasil");
    } else {
        reject("Gagal");
    }
});

//Cara menggunakan promise
//cara pertama = then - catch  (jika kondisinya berhasil)
// newPromise.then( result => {   //then itu method
//     console.log(result);
// }); 

// newPromise
//    .then((result) => `${result} !!!`);  //promise 1
//    .then((result2) => console.log(result2));  //promise 2
//    .catch((error) => console.log(error));  //jika gagal


//cara kedua = Async/await (harus buat didalam fungsi/function)
// const getPromise = async() => {
//     const result = await newPromise; 
//     console.log(result);
// };

//kalau di promise terus mau handle error
// const getPromise = async() => {

// };

// getPromise(); 

// Simulasi fetch data API dari JSON Placeholder
// fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => response.json())
//     .then((json) => console.log(json));

//Mini Exercise
//Ganti fetch (then-catch) menjadi async/await
const getPromise2 = async() => {
    const result = await fetch("https://jsonplaceholder.typicode.com/users");
    console.log(result);
};

getPromise2(); 

//cara sir
const getDataJSON = async() => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const json = await response.json();
    json.forEach(({ name }) => console.log(name));
};

getDataJSON();

// axios sama dgn fetch (biasa dipakai axios)
// import axios from "axios";  //front-end
