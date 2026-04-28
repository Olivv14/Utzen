const mysql = require('mysql2');

// ============================================================
// db.js — Configuración de la conexión MySQL
// ============================================================
// Este archivo establece la conexión con la base de datos MySQL.
// cambiar 'host', 'user', 'password' y 'database' por los valores
// de tu entorno local (XAMPP, MAMP, o el servidor de la universidad).
// ============================================================

const db = mysql.createConnection({
  host: 'localhost',       // Dirección del servidor MySQL
  user: 'root',            // Usuario de MySQL (por defecto en XAMPP es 'root')
  password: '',            // Contraseña (en XAMPP suele estar vacía)
  database: 'utzen_db'     // Nombre de la base de datos
});

// Conectar a MySQL
db.connect((err) => {
  if (err) {
    console.error('❌ Error de conexión a MySQL:', err.message);
    process.exit(1);
  }
  console.log('✅ Conectado a MySQL correctamente');
});

module.exports = db;
