import helloWorld from "./helloWorld.js";

async function message(){
    let msg = await helloWorld();
    console.log(msg);
}

message();

// Pertanyaan bagian 1 
// Jawaban:
// 1. Karena function helloWorld() mengembalikan sebuah Promise bukan nilai string. Kalau menambah await, 
//    program akan menunggu Promise selesai resolve sehingga variabel msg berisi string "Hello World!".

// 2. Jika await dihapus maka variabel msg hanya berisi objek Promise yang masih dalam keadaan "pending". 
//    Jadi nanti saat akan tampil di console bukan string Hello World! tapi bentuk objek Promise {<pending>}

// 3. Dengan export, function helloWorld dapat digunakan kembali di file lain. Sementara import, memungkinkan
//    kita mengambil function yang sudah di export. Supaya fungsi bisa dipakai lintas file.