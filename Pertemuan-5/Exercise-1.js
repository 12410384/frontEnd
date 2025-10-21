// //Exercise #1
// //Buatlah program untuk menghitung BMI dengan menggunakan IIFE & Callback Function 
// //(with parameter & return value). Bisa dilihat di mini exercise sebelumnya

// // Menggunakan IIFE
// let bmi = (function(berat, tinggi){ 
//     return berat / (tinggi * tinggi)
// })(47, 1.62)

// console.log("BMI Anda adalah " + bmi)
// console.log(bmi >= 25 ? "Kelebihan berat badan" : "Berat badan Anda normal")

// // Menggunakan Callback Function
// function hitungBMI(berat, tinggi, callBack){
//     let bmi = berat / (tinggi * tinggi)
//     return callBack(bmi)
// }

// function hasilBMI(bmi){
//     return bmi >= 25 ? "Kelebihan berat badan" : "Berat badan Anda normal"
// }

// let bmi = 47 / (1.62 * 1.62)
// let output = hitungBMI(47, 1.62, hasilBMI)
// console.log("BMI Anda adalah " + bmi)
// console.log(output)
