const mysql = require('mysql2');

// ============================================================
// db.js — Conexión MySQL Utzen
// ============================================================
// Edita 'host', 'user', 'password' según tu entorno:
// XAMPP → host:'localhost', user:'root', password:''
// Universidad → usa las credenciales del servidor proporcionado
// ============================================================

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'utzen_db'
});

db.connect((err) => {
  if (err) {
    console.error('❌ Error de conexión a MySQL:', err.message);
    console.error('    Asegúrate de que MySQL (XAMPP) esté iniciado y la BD exista.');
    process.exit(1);
  }
  console.log('✅ Conectado a MySQL correctamente — Base de datos: utzen_db');
});

module.exports = db;
