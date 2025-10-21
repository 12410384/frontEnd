// //Variable and Operators
// //1. JavaScript Variable   (left & const)

// let fullName = "Astrid Mongi"   //istilah = camel case
// let full_Name = "Astrid Mongi"  //istilah = snake case
// let FullName = "Astrid Mongi"   //istilah = pascal case

// console.log(fullName)
// //JavaScript ada tiga tipe data = string, number, boolean
// let gender = "Female"   //tipe data string
// let age = 30            //tipe data number (number : integer & float)
// let isMarried = false   //tipe data boolean
// let grade = null        //belum ada data atau tidak ada data 
// let address             //underined (belum tahu tipe data apa)

// console.log(gender, age, isMarried, grade, address)

// //2. JavaScript Operators
// //a. Arimetic Operator (+, -, *, /, &, **)
// let bil1 = 20
// let bill2 = 5
// console.log(bill1 + bill2)   //25
// console.log(bill1 - bill2)   //15
// console.log(bill1 * bill2)   //100
// console.log(bill1 / bill2)   //4
// console.log(bill1 & bill2)   //0
// console.log(bill1 ** bill2)  //3200000

// //Mini Exercise
// //Buatlah program yang menghitung luas segitiga dimana alas = 5, tinggi = 5 dan hasilnya 
// let alas = 5
// let tinggi = 5
// console.log(1/2 * alas * tinggi)
// let luas = 0.5 * alas * tinggi
// console.log(luas)

// //b. Assignment Operator (=, +=, -=, *=, /=)
// let bilangan = 5 
// bilangan = bilangan + 10  //bilangan sekarang sudah bernilai 15
// bilangan += 5             //20 = bilangan + 5
// console.log(bilangan)

// //c. String Operator (+)
// let firstName = "Astrid"
// let lastName = "Mongi"

// let fullName = firstName + " " + lastName
// console.log(fullName)

// //d. Relational Operator (==, ===, <=, >=, <, >, !=)  --> biasa dipakai pada kondisi if else
// let bill1 = 10
// let bill2 = "10"

// console.log(bill1 == bill2)     //true (kalau == hanya mengecek nilai, kalau === mengecek nilai dan tipe data)
// console.log(bill1 === bill2)    //false
// console.log(bill1 > bill2)      //true
// console.log(bill1 < bill2)      //false

// //e. Logical Operator (&&, not)
// console.log(true && true)
// console.log(true && false)
// console.log(false && true)
// console.log(false && false)

// console.log(!true)

// //f. Ternary Operator (?, :)
// let age = 19
// let isEligible = age >= 17 ? "Bisa buat KTP" : "Belum bisa buat KTP"
// console.log(isEligible)

// //Mini Exercise
// //Buat program yang menghitung BMI 
// // Rumus BMI : berat badan (kg) / (tinggi badan (m) * tinggi badan (m))
// //Tampilkan hasilnya, jika BMI > 25 maka Kelebihan berat badan, BMI < 25 maka berat Anda normal
// let berat = 47
// let tinggi = 1.62
// let hasil = berat / (tinggi * tinggi)
// let isEligible = hasil >= 25 ? "Kelebihan berat badan" : "Berat badan Anda normal"

// console.log(isEligible) 