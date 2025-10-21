// Bagian 2 -- Fetch

// function ambilDataUser() {
//   return fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => response.json()) // ubah response ke JSON
//     .then((data) => {
//       data.forEach(({ username, email }) => {
//         console.log(`Username: ${username}, Email: ${email}`);
//       });
//     })
//     .catch((error) => {
//       console.error("Terjadi error:", error);
//     });
// }

// export default ambilDataUser;



// Bagian 3 -- async await (MODIFIKASI)
// ambilDataUser.js

async function ambilDataUser() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();

    data.forEach((user) => {
      console.log(`Nama Lengkap: ${user.name}`);
    });
  } catch (error) {
    console.error("Terjadi error:", error);
  }
}

export default ambilDataUser;

// Pertanyaan bagian 3
// Jawaban:
// Kalau Promise chaining (then) lebih banyak callback. Nanti bisa terlihat panjang kalau kompleks sedangkan 
// async/await lebih sederhana, mirip gaya synchronous, lebih mudah dibaca dan ditulis.