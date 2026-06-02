const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);   // ← Arregla el error de DNS

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));

// Conexión (usa exactamente la tuya)
mongoose.connect('mongodb://alexgsan14_db_user:123@ac-vrqdzgg-shard-00-00.xc5qay2.mongodb.net:27017,ac-vrqdzgg-shard-00-01.xc5qay2.mongodb.net:27017,ac-vrqdzgg-shard-00-02.xc5qay2.mongodb.net:27017/?ssl=true&replicaSet=atlas-24emnc-shard-0&authSource=admin&appName=Cluster0')
  .then(() => console.log("Conectado a MongoDB NoSQL"))
  .catch(err => console.error("Error de conexión:", err));

// Esquema y modelo
const UsuarioSchema = new mongoose.Schema({
  nombre: String,
  rol: String,
  edad: Number,
  status: { type: Boolean, default: true }
});

const Usuario = mongoose.model('Usuario', UsuarioSchema);

// Ruta
app.get('/datos', async (req, res) => {
  const usuarios = await Usuario.find();
  res.json(usuarios);
});

app.listen(3000, () => console.log("Servidor corriendo en el puerto 3000"));

// Ruta POST para recibir y guardar datos
app.post('/guardar', async (req, res) => {
try {
const nuevoUsuario = new Usuario({
nombre: req.body.nombre,
rol: req.body.rol,
edad: req.body.edad,
status: true // Por defecto activo
});

await nuevoUsuario.save(); // Guarda el documento en MongoDB
res.status(201).json({ mensaje: "Usuario guardado con éxito" });
} catch (error) {
res.status(500).json({ error: "Error al guardar" });
}
});

// Ruta DELETE para eliminar por ID
app.delete('/eliminar/:id', async (req, res) => {
try {
const id = req.params.id;
await Usuario.findByIdAndDelete(id);
res.json({ mensaje: "Usuario eliminado correctamente" });
} catch (error) {
res.status(500).json({ error: "Error al eliminar" });
}
});

// Ruta para buscar usuarios por nombre (Case-insensitive)
app.get('/buscar/:nombre', async (req, res) => {
try {
const nombreBusqueda = req.params.nombre;
// Buscamos con una expresión regular para que sea flexible
const resultados = await Usuario.find({
nombre: { $regex: nombreBusqueda, $options: 'i' }
});
res.json(resultados);
} catch (error) {
res.status(500).json({ error: "Error en la búsqueda" });
}
});

// Ruta para busqueda por Rol

app.get('/buscar-rol/:rol', async (req, res) => {
  try {
    const rolBusqueda = req.params.rol;
    const resultados = await Usuario.find({
      rol: { $regex: rolBusqueda, $options: 'i' }
    });
    res.json(resultados); // tenías req.json, se corrige a res.json
  } catch (error) {
    res.status(500).json({ error: "Error en la búsqueda por rol" });
  }
});