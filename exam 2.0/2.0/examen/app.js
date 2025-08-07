const firebaseConfig = {
  apiKey: "AIzaSyAU690zOcGWZ-O4ifQV4vFEgrDY3Mb2uwk",
  authDomain: "examendesarrollo-9497d.firebaseapp.com",
  projectId: "examendesarrollo-9497d",
  storageBucket: "examendesarrollo-9497d.firebasestorage.app",
  messagingSenderId: "312795745964",
  appId: "1:312795745964:web:335f23a0d9cf4102e9d909",
  measurementId: "G-E6210G6D9J"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const form = document.getElementById("userForm");
const usuariosTabla = document.getElementById("usuariosTabla");

let idEditando = null;

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nombre = form.nombre.value;
  const correo = form.correo.value;
  const edad = parseInt(form.edad.value);
  const promedio = parseFloat(form.promedio.value); // <- NUEVO CAMPO

  if (idEditando) {
    await db.collection("usuarios").doc(idEditando).update({ nombre, correo, edad, promedio });
    idEditando = null;
  } else {
    await db.collection("usuarios").add({ nombre, correo, edad, promedio });
  }

  form.reset();
});

// Leer datos en tiempo real
db.collection("usuarios").onSnapshot(snapshot => {
  usuariosTabla.innerHTML = "";
  snapshot.forEach(doc => {
    const usuario = doc.data();
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${usuario.nombre}</td>
      <td>${usuario.correo}</td>
      <td>${usuario.edad}</td>
      <td>${usuario.promedio ?? "-"}</td>
      <td>
        <button onclick="editarUsuario('${doc.id}', '${usuario.nombre}', '${usuario.correo}', ${usuario.edad}, ${usuario.promedio})">
          <i class="fa-solid fa-pen-to-square"></i>
        </button>
        <button onclick="eliminarUsuario('${doc.id}')">
          <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    `;

    usuariosTabla.appendChild(fila);
  });
});

window.editarUsuario = (id, nombre, correo, edad, promedio) => {
  form.nombre.value = nombre;
  form.correo.value = correo;
  form.edad.value = edad;
  form.promedio.value = promedio;
  idEditando = id;
};

window.eliminarUsuario = async (id) => {
  await db.collection("usuarios").doc(id).delete();
};
