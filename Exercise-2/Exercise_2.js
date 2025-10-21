// ARRAY EXERCISES
let people = ["Greg", "Mary", "Devon", "James"]
console.log("Array Pertama", people)

// 1. Using a for-loop
console.log("Nomor 1")
for (let i = 0; i < people.length; i++){
    console.log("for-loop: ", people[i])
}

// 2. Using a forEach()
console.log("\nNomor 2")
people.forEach(function(person){
    console.log("forEach: ", person)
})

// 3. Write the command to remove "Greg" from the array
console.log("\nNomor 3")
people.shift()
console.log(people)

// 4. Write the command to remove "James" from the array
console.log("\nNomor 4")
people.pop()
console.log(people)

// 5. Write the command to add "Matt" to the front of the array 
console.log("\nNomor 5")
people.unshift("Matt")
console.log(people)

// 6. Write the command to add your name to the end of the array
console.log("\nNomor 6")
people.push("Astrid")
console.log(people)

// 7. Using for-loop, iterate through this array and after console.log-ing "Mary", exit from the loop
console.log("\nNomor 7")
for(let i = 0; i < people.length; i++){
    console.log("Loop:", people[i]);
    if (people[i] === "Mary") break;
}

// 8. Write the command to make a copy of the array using slice. The copy should NOT include "Mary" or "Matt"
console.log("\nNomor 8")
let slicedPeople = people.slice(2)
console.log(slicedPeople)
//Karena kebetulan "Mary" dan "Matt" berada di index 0 dan 1 maka kita bisa slice atau ambil dari index 2 
//sampai akhir index

// 9. Using the splice command, remove "Devon" from array and add "Elizabeth" and "Artie" 
console.log("\nNomor 9")
people.splice(2, 1, "Elizabeth", "Artie")
console.log(people) 

// 10. New variable called withBob and set it equal to the people array concatenated with the string of "Bob"
console.log("\nNomor 10")
let withBob = people.concat("Bob")
console.log(withBob)

console.log("\n")
// OBJECT EXERCISES
let programming = {
    languages: ["JavaScript", "Python", "Ruby"],
    isChallenging: true,
    isRewarding: true,
    difficulty: 8,
    jokes: "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke"
    };
console.log("Object Pertama: ", "\n", programming)

// 1. Add the language "Go" to the end of the array
console.log("Nomor 1")
programming.languages.push("Go")
console.log(programming.languages)

// 2. By using the bracket notation, change the difficulty to the value of 7
console.log("\nNomor 2")
programming["difficulty"] = 7
console.log("Difficulty:", programming.difficulty)

// 3. Using the delete keyword, write the command to remove the jokes key from the programming object
console.log("\nNomor 3")
delete programming.jokes
console.log(programming)

// 4. By using the dot notation, write the command to add a new key called isFun and a value of true to the 
//    programming object
console.log("\nNomor 4")
programming.isFun = true
console.log(programming)

// 5. Using map(), iterate through the languages array and update each element to be "0 - JavaScript, 1 - Python, ...",
//    where 0 represents the index of the array, and console.log the output
console.log("\nNomor 5")
let updatedLanguages = programming.languages.map((lang, index) => {
    return `${index} - ${lang}`
})
console.log(updatedLanguages)