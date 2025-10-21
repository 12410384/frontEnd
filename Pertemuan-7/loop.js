// if..else, if
//switch and case

// 1. JavaScript Conditional
// if else
let suhu = 30
if (suhu >= 30){
    console.log("Suhu Sangat Panas")
} else {
    console.log("Suhu Normal")
}
console.log("Selesai")

// if else if else
//Jika umur dari 0-5 tampilkan balita
//Jika umur dari 6-11 tampilkan anak-anak
//Jika umur dari 12-17 tampilkan remaja
//Jika umur dari 18-23 tampilkan anak muda
//Jika umur dari 24-40 tampilkan dewasa
//Jika umur dari 41 keatas tampilkan orang tua
// contoh diatas --> dalam bentuk range nilai

// let umur = 19
// if (umur >= 0 && umur <= 5){
//     console.log("Balita")
// } else if (umur >= 6 && umur <= 11){
//     console.log("Anak-anak")
// } else if (umur >= 12 && umur <= 17){
//     console.log("Remaja")
// } else if (umur >= 18 && umur <= 23){
//     console.log("Anak muda")
// } else if (umur >= 24 && umur <= 40){
//     console.log("Dewasa")
// } else if (umur >= 41 && umur <= 100){
//     console.log("Orang tua")
// } else {
//     console.log("Tidak masuk kategori")
// }

// Swith & Case   --> bukan dalam bentuk range
// contoh hari
let hari = 7
switch (hari){
    case 1:
        console.log("Minggu")
        break
    case 2:
        console.log("Senin")
        break
    case 3:
        console.log("Selasa")
        break
    case 4:
        console.log("Rabu")
        break
    case 5:
        console.log("Kamis")
        break
    case 6:
        console.log("Jumat")
        break
    case 7:
        console.log("Sabtu")
        break 
    default:
        console.log("Tidak ada")
}

// 2. JavaScript Loop (pengulangan)
//a. for loop
//menampilkan angka 1-10
for (let i = 0; i < 10; i++){
    console.log(i) //output 0, 1, 2, 3, 4 5, 6, 7, 8, 9  --> dieksekusi sebanyak 10 kali
}

for (let i = 1; i <= 10; i++){
    console.log(i) //output 1, 2, 3, 4 5, 6, 7, 8, 9, 10  --> dieksekusi sebanyak 10 kali
}

//b. while loop
let i = 1;
while (i <= 10){
    console.log(i);
    i++;    // --> infinit loop
}

//c. do-while loop
// let i = 1
// do{
//     console.log(i)
//     i++
// } while (i < 10)

// Array built-in method
let numbers = [1, 2, 3, 4, 5]
console.log(numbers) // tamppilkan semua/sekaligus

//tampilkan satu persatu 
for (let i = 0; i <= 5; i++){ //pengulangan disini dari indexnya
    console.log(numbers[i])
}

for (let i = 0; i <= numbers.length; i++){ //menggunakan panjang array
    console.log(numbers[i])
}

//1. forEach()
numbers.forEach(function(value){   //value sudah menggantikan numbers
    console.log(value);
});

//2. map()
numbers.map(function(value){   //value sudah menggantikan numbers
    console.log(value);
});

//yang membedakan map dan forEach --> kalau map bisa return sedangkan forEach tidak bisa return
let output = numbers.map(function(value){   //value sudah menggantikan numbers
    return value 
});
console.log(output);
//kalo map bisa di modifikasi

//c. filter() --> lebih mirip map, tapi lebih ke mencari/pencarian
let filter = numbers.filter(function(value){   
    return value > 4
});
console.log(filter);
//semua item dikasih

let find = numbers.find(function(value){   
    return value > 4
});
console.log(find);
//hanya ambil item pertama