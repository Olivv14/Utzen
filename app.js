const express = require('express');
const db = require('./db');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ============================================================
// MIDDLEWARES
// ============================================================
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ============================================================
// HELPERS
// ============================================================
const handleQuery = (err, results, res) => {
  if (err) {
    console.error('Error en base de datos:', err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
  res.json(results);
};

const notFound = (res) => res.status(404).json({ error: 'Producto no encontrado' });

// ============================================================
// RUTAS API — /api/productos
// ============================================================

app.get('/api/productos', (req, res) => {
  db.query('SELECT * FROM productos ORDER BY id ASC', (err, results) => handleQuery(err, results, res));
});

app.get('/api/productos/:id', (req, res) => {
  db.query('SELECT * FROM productos WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return handleQuery(err, results, res);
    results.length === 0 ? notFound(res) : res.json(results[0]);
  });
});

app.post('/api/productos', (req, res) => {
  const { nombre, descripcion, precio, imagen, categoria } = req.body;
  if (!nombre || !precio) return res.status(400).json({ error: 'Nombre y precio son obligatorios' });
  db.query(
    'INSERT INTO productos (nombre, descripcion, precio, imagen, categoria) VALUES (?, ?, ?, ?, ?)',
    [nombre, descripcion || '', precio, imagen || '', categoria || 'General'],
    (err, result) => err ? handleQuery(err, [], res) : res.status(201).json({ mensaje: 'Producto creado correctamente', id: result.insertId })
  );
});

app.put('/api/productos/:id', (req, res) => {
  const { nombre, descripcion, precio, imagen, categoria } = req.body;
  db.query(
    'UPDATE productos SET nombre=?, descripcion=?, precio=?, imagen=?, categoria=? WHERE id=?',
    [nombre, descripcion, precio, imagen, categoria, req.params.id],
    (err, result) => err ? handleQuery(err, result, res) : result.affectedRows === 0 ? notFound(res) : res.json({ mensaje: 'Producto actualizado correctamente' })
  );
});

app.delete('/api/productos/:id', (req, res) => {
  db.query('DELETE FROM productos WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return handleQuery(err, result, res);
    result.affectedRows === 0 ? notFound(res) : res.json({ mensaje: 'Producto eliminado correctamente' });
  });
});

// ============================================================
// RUTAS EN RAÍZ — /productos (requisito del enunciado)
// ============================================================

app.get('/productos', (req, res) => {
  db.query('SELECT * FROM productos ORDER BY id ASC', (err, results) => handleQuery(err, results, res));
});

app.get('/productos/:id', (req, res) => {
  db.query('SELECT * FROM productos WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return handleQuery(err, results, res);
    results.length === 0 ? notFound(res) : res.json(results[0]);
  });
});

app.post('/productos', (req, res) => {
  const { nombre, descripcion, precio, imagen, categoria } = req.body;
  if (!nombre || !precio) return res.status(400).json({ error: 'Nombre y precio son obligatorios' });
  db.query(
    'INSERT INTO productos (nombre, descripcion, precio, imagen, categoria) VALUES (?, ?, ?, ?, ?)',
    [nombre, descripcion || '', precio, imagen || '', categoria || 'General'],
    (err, result) => err ? handleQuery(err, [], res) : res.status(201).json({ mensaje: 'Producto creado correctamente', id: result.insertId })
  );
});

app.put('/productos/:id', (req, res) => {
  const { nombre, descripcion, precio, imagen, categoria } = req.body;
  db.query(
    'UPDATE productos SET nombre=?, descripcion=?, precio=?, imagen=?, categoria=? WHERE id=?',
    [nombre, descripcion, precio, imagen, categoria, req.params.id],
    (err, result) => err ? handleQuery(err, result, res) : result.affectedRows === 0 ? notFound(res) : res.json({ mensaje: 'Producto actualizado correctamente' })
  );
});

app.delete('/productos/:id', (req, res) => {
  db.query('DELETE FROM productos WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return handleQuery(err, result, res);
    result.affectedRows === 0 ? notFound(res) : res.json({ mensaje: 'Producto eliminado correctamente' });
  });
});

// ============================================================
// BÚSQUEDA — GET /productos/buscar?q=nombre
// ============================================================
app.get('/productos/buscar', (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) return db.query('SELECT * FROM productos ORDER BY id ASC', (err, results) => handleQuery(err, results, res));
  const sql = 'SELECT * FROM productos WHERE nombre LIKE ? OR descripcion LIKE ? OR categoria LIKE ? ORDER BY id ASC';
  const like = `%${q}%`;
  db.query(sql, [like, like, like], (err, results) => handleQuery(err, results, res));
});

app.get('/api/productos/buscar', (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) return db.query('SELECT * FROM productos ORDER BY id ASC', (err, results) => handleQuery(err, results, res));
  const sql = 'SELECT * FROM productos WHERE nombre LIKE ? OR descripcion LIKE ? OR categoria LIKE ? ORDER BY id ASC';
  const like = `%${q}%`;
  db.query(sql, [like, like, like], (err, results) => handleQuery(err, results, res));
});

// ============================================================
// RUTA PRINCIPAL
// ============================================================
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

// ============================================================
// INICIAR SERVIDOR
// ============================================================
app.listen(PORT, () => {
  console.log(`🚀 Servidor Utzen funcionando en http://localhost:${PORT}`);
});
