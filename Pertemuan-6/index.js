// Array & Object in JavaScript --> menyimpan banyak data dlm 1 variable (array)
//array python = tipe data sama, hanya 'list' yg boleh beda-beda
//array JavaScript = tipe datanya boleh beda-beda

//Cara Deklarasi Array
//Cara Pertama --> Disebut Array Literal
let students = ["Astrid", "Amanda", "Renata", "Putri"]
let astrid = ["Astrid", 19, true [30, 40]] //bisa beda tipe data, bahkan bisa ada array di dlm array

//Cara Kedua --> Disebut Kata kunci "new"
// let employees = new array ["Astrid", "Amanda", "Renata", "Putri"] 

console.log(students) //menampilkan semua array sekaligus
students[1] = "Avril"
console.log(students[1]) //akses elemen dlm array melalui index
console.log(students.lenght) //menampilkan panjang array
//Akses elemen terakhir dalam array
console.log(students[students.length-1])

//Array Method 
let array = [1, 2, 3, "Hello", false, true]

//1. toString()
console.log(array.toString())  // mengubah semua array menjadi string

//2. join() --> menghubungkan satu index dgn simbol/space
console.log(array.join("-"))
console.log(array.join(" "))
console.log(array.join("*"))

//3. pop() --> mengeluarkan/menghapus elemen terakhir
array.pop()
console.log(array)

//4. push() --> tambah elemen terakhir
array.push("Good Morning")
console.log(array)

//5. shift() --> hapus elemen pertama/didepan
array.shift()
console.log(array)

//6. unshift() --> tambah elemen diawal
array.unshift("Good Evening")
console.log(array)

//7. splice() --> tambah di tengah-tengah
array.splice(3, 0, 4) //3 = index ketiga, 0 = tidak menghapus apa apa, 4 = tambah 4
console.log(array)

//8. slice() --> memotong/pisahkan
let number = array.slice(1, 5)
console.log(number)

//9. contact() --> contactination/menghubungkan array   ???
// let num1 = [1, 2, 3]
// let num2 = [4, 5, 6]
// let num3 = [7, 8, 9]
// let combineNum = num1.contact(num2, num3)
// console.log(combineNum)


//Object --> di dlm object boleh ada array dan di dlm object boleh ada object
//Cara Deklarasi Object
let astridObj = {
    fullName : "Astrid Mongi",
    age : 19,
    isActive : true,
    grade : [90, 80, 100], 
    address : {
        street : "Jl. Arnold Mononutu",
        city : "Minahasa Utara",
        province : "Sulawesi Utara",
    },
    sayHello: function (){
        console.log("Hello World")
    },
}
console.log(astridObj)

//Cara  akses elemen dlm object
//Cara 1. Dot notation --> pakai titik (.)
console.log(astridObj.fullName)
astridObj.sayHello()
console.log(astridObj.address.street)
console.log(astridObj.grade[1])

//Cara 2. Bracket notation
console.log(astridObj["fullName"])
console.log(astridObj["grade"]) //array index 
console.log(astridObj["address"]["street"]) //nested object
astridObj["sayHello"]() //function 

astrid.job = "Programmer" //tambah properti baru (jika tidak ada tambah properti baru)
console.log(astridObj)

delete astrid.isActive  //menghapus properti dalam object
console.log(astridObj)