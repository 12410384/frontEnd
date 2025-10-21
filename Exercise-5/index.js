import ambilDataUser from "./ambilDataUser.js";

ambilDataUser(); 

// Pertanyaan bagian 2
// Jawaban:
// 1. Kita butuh .json() karena response dari fetch() bukan langsung data yang bisa digunakan. Jadi kita 
//    perlu mengubahnya ke JSON agar bisa diolah sebagai data JavaScript.
// 2. Jika API gagal merespon, kita gunakan error handling dengan menggunakan .catch() untuk handle error 
//    atau try...catch pada async/await. 