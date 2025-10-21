// // IIPE & Callback Function

// //1. IIPE (Imediately Invoked Function Expression)
// //   self-executing anonymous function

// (function (){
//     console.log("Hello Word")
// })()
// //diatas contoh IIPE yang tidak ada parameter 

// //With parameter & return value
// let output = (function (fullName){
//     return "Hello " + fullName    
// })("Astrid")  //bagian argumen, bukan string/number tetapi fungsi

// console.log(output)

// //2. Callback Function --> 
// //   function passed into another function as an argument
// //                  fungsi
function greetings(callBack) {
    callBack("Astrid") //argumen
}
// //Function as args must be a anonymous function  --> callbacknya yang ini
greetings(function () {
    console.log("Hello Callback")
}) 

//Semua yang kita pelajari saat ini coding dgn Synchronous

//Callback function with parameter & return value
function greetings(callBack) {
    let output = callBack("Astrid")
    return output
}

let output2 = greeetings(function (fullName){
        return "Hello " + fullName    
    })

greetings(function (callBack) {
    return "Hello " + callBack
}) 

