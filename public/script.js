const boton = document.getElementById('btn-accion');

boton.addEventListener('click', async () => {
    try {
// Petición al servidor (Back-end)
const respuesta = await fetch('http://localhost:3000/datos');
const datos = await respuesta.json();

const contenedor = document.getElementById('contenedor-datos');
contenedor.innerHTML = ""; // Limpiar contenedor

// Mapear los documentos de la colección NoSQL
datos.forEach(user => {
contenedor.innerHTML += `
<div style="border-bottom: 1px solid #ccc; margin-bottom: 10px;">
<h3>${user.nombre}</h3>
<p>Estado: ${user.status ? 'Activo' : 'Inactivo'}</p>
<p><strong>Rol:</strong> ${user.rol || 'Sin rol'}</p>
<p><strong>Edad:</strong> ${user.edad ? user.edad + ' años' : 'No registrada'}</p>
</div>
<div class= "tarjeta-usuario">
<h3>${user.nombre}</h3>
<p>ID: <small>${user._id}</small></p>
<button class="btn-borrar" onclick="eliminarUsuario('${user._id}')">
Eliminar</button>
</div>

`;
});
} catch (error) {
console.error("Error conectando con la BD:", error);
}
});

const btnGuardar = document.getElementById('btn-guardar');



btnGuardar.addEventListener('click', async () => {
const nombre = document.getElementById('nombre').value;
const rol = document.getElementById('rol').value;
const edad = document.getElementById('edad').value;

if (!nombre) return alert("Escribe un nombre");

const datosAEnviar = { nombre, rol, edad };

try {
const respuesta = await fetch('http://localhost:3000/guardar', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(datosAEnviar)
});
if (respuesta.ok) {
alert("¡Datos guardados en la nube NoSQL!");
document.getElementById('nombre').value = ""; // Limpiar campo
}
} catch (error) {
console.error("Error al enviar datos:", error);
}
});

async function eliminarUsuario(id) {
if (confirm("¿Estás seguro de eliminar este registro NoSQL?")) {
try {
const respuesta = await fetch(`http://localhost:3000/eliminar/${id}`, {
method: 'DELETE'
});

if (respuesta.ok) {
alert("Registro borrado");
// Volvemos a cargar la lista automáticamente
document.getElementById('btn-accion').click();
}
} catch (error) {
console.error("Error al borrar:", error);
}
}
}

const btnBuscar = document.getElementById('btn-buscar');

btnBuscar.addEventListener('click', async () => {
const termino = document.getElementById('input-buscar').value;
if (!termino) return alert("Ingresa un término de búsqueda");
try {
const respuesta = await fetch(`http://localhost:3000/buscar/${termino}`);
const resultados = await respuesta.json();

const contenedor = document.getElementById('contenedor-datos');
contenedor.innerHTML = `<h4>Resultados de: "${termino}"</h4>`;

if (resultados.length === 0) {
contenedor.innerHTML += "<p>No se encontraron coincidencias.</p>";
}

resultados.forEach(user => {
contenedor.innerHTML += `
<div class="tarjeta-usuario" style="border-left-color: #ffc107;">
<h3>${user.nombre}</h3>
<p>Rol: ${user.rol}</p>
<button class="btn-borrar"
onclick="eliminarUsuario('${user._id}')">Eliminar</button>
</div>
`;
});
} catch (error) {
console.error("Error en la consulta:", error);
}
});

document.getElementById('btn-buscar-rol').addEventListener('click', async () => {
  const rol = document.getElementById('roles').value;
  const respuesta = await fetch(`http://localhost:3000/buscar-rol/${rol}`);
  const resultados = await respuesta.json();
  const contenedor = document.getElementById('contenedor-datos');
  contenedor.innerHTML = `<h4>Rol: "${rol}"</h4>`;
  resultados.forEach(user => {
    contenedor.innerHTML += `<div><h3>${user.nombre}</h3><p>Rol: ${user.rol}</p></div>`;
  });
});

document.getElementById('btn-limpiar').addEventListener('click', () => {
  document.getElementById('btn-accion').click();
});