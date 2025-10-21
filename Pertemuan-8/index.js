// String Literal, Arrow Function & Default Parameter
// 1. String Literal
// let fullName = "Astrid Mongi";
// let age = "19";
// let address = "Manado";

// //Halo, nama saya Astrid Mongi, umur saya 19 tahun dan saya tinggal di manado 
// let kalimat = "Halo, nama saya " + fullName + ", umur saya " + age + " tahun dan saya tinggal di " + address;

// console.log(kalimat); 

// //Cara yang baru dalam membuat string di S6
let kalimat2 = `Halo, nama saya ${fullName}, umur saya ${age} tahun dan saya tinggal di ${address}`;  
console.log(kalimat2);

// 2. Arrow Function 
// function sayGreetings(fullName){
//     return `Helo, my name is ${fullName}`;
// };
// console.log(sayGreetings("Astrid Mongi"));

// //Cara kedua
// const sayGreetings2 = (fullName) => {
//     return `Helo, my name is ${fullName}`;
// };
// console.log(sayGreetings2("Astrid Mongi"));

//Kelebihan Arrow Function = memiliki fitur implicit return value (bagi sir), apa itu? tanpa harus return 
// dan pakai kurung kurawal. COntoh:
// kalau ada if else atau logik harus pakai
// const sayGreetings2 = (fullName) => `Helo, my name is ${fullName}`;
// console.log(sayGreetings2("Astrid Mongi"));

// Arrow Function pada callback (fungsi yang dikirim sebagai )
// let numbers = [1, 2, 3, 4, 5];
// let output = numbers.map(function(item) => item + 1);
// console.log(output);

// Arrow Function pada IIFE
let output2 = (() => `Helo`)();
console.log(output2);

// 3. Default Parameter
const sayGreetings = (fullName, age, address) =>
    `Halo, nama saya ${fullName}, umur saya ${age} tahun dan saya tinggal di ${address}`;  
console.log(sayGreetings2());

//Cara lama
// const sayGreetings = (fullName, age, address) => {
//     if (fullName == undefined){
//         fullName = "Astrid Mongi";
//     }
//     if (age == undefined){
//         age = 19;
//     }
//     if (address == undefined){
//         address = "Manado";
//     }
//     return `Halo, nama saya ${fullName}, umur saya ${age} tahun dan saya tinggal di ${address}`;  
// }
// console.log(sayGreetings2());

// //Cara lain
// const sayGreetings2 = (fullName = "Astrid Mongi", age = 19, address = "Manado"){
//     `Halo, nama saya ${fullName}, umur saya ${age} tahun dan saya tinggal di ${address}`; 
// }
// console.log(sayGreetings2())

//Mini Exercise
let countries = ["Afghanistan","Albania","Algeria","Andorra","Angola","Anguilla","Antigua &amp;Barbuda","Argentina","Armenia","Aruba","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia &amp; Herzegovina","Botswana","Brazil","British Virgin Islands","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Cape Verde","Cayman Islands","Chad","Chile","China","Colombia","Congo","Cook Islands","Costa Rica","Cote D Ivoire","Croatia","Cruise Ship","Cuba","Cyprus","Czech Republic","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Estonia","Ethiopia","Falkland Islands","Faroe Islands","Fiji","Finland","France","French Polynesia","French West Indies","Gabon","Gambia","Georgia","Germany","Ghana","Gibraltar","Greece","Greenland","Grenada","Guam","Guatemala","Guernsey","Guinea","Guinea Bissau","Guyana","Haiti","Honduras","Hong Kong","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Isle of Man","Israel","Italy","Jamaica","Japan","Jersey","Jordan","Kazakhstan","Kenya","Kuwait","Kyrgyz Republic","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Macau","Macedonia","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Mauritania","Mauritius","Mexico","Moldova","Monaco","Mongolia","Montenegro","Montserrat","Morocco","Mozambique","Namibia","Nepal","Netherlands","Netherlands Antilles","New Caledonia","New Zealand","Nicaragua","Niger","Nigeria","Norway","Oman","Pakistan","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Puerto Rico","Qatar","Reunion","Romania","Russia","Rwanda","Saint Pierre &amp; Miquelon","Samoa","San Marino","Satellite","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","South Africa","South Korea","Spain","Sri Lanka","St Kitts &amp; Nevis","St Lucia","St Vincent","St. Lucia","Sudan","Suriname","Swaziland","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Timor L'Este","Togo","Tonga","Trinidad &amp; Tobago","Tunisia","Turkey","Turkmenistan","Turks &amp; Caicos","Uganda","Ukraine","United Arab Emirates","United Kingdom","Uruguay","Uzbekistan","Venezuela","Vietnam","Virgin Islands (US)","Yemen","Zambia","Zimbabwe"];
//Cari indeks negara Indonesia, dengan menggunakan IS6 yang sudah dipelajari
//clue : findIndex() 
