-- ============================================================
-- schema.sql — Base de datos Utzen
-- ============================================================
-- Ejecuta este script en tu phpMyAdmin o desde MySQL CLI
-- para crear la base de datos y la tabla de productos.
--
-- Pasos:
-- 1. Abre XAMPP y activa Apache + MySQL
-- 2. Entra en http://localhost/phpmyadmin
-- 3. Ve a "Importar" y sube este archivo O
-- 4. Ejecuta: mysql -u root -p < schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS utzen_db;
USE utzen_db;

-- Tabla de productos
CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    imagen VARCHAR(500),
    categoria VARCHAR(100) DEFAULT 'General',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- DATOS DE PRUEBA — 8 productos iniciales
-- ============================================================
INSERT INTO productos (nombre, descripcion, precio, imagen, categoria) VALUES
('Lámpara Zelda — Master Sword', 'Lámpara LED de escritorio inspirada en la Espada Maestra de Zelda. Fabricada en resina con iluminación RGB multicolor.', 34.99, 'https://i.imgur.com/8fQkZ5E.jpg', 'Videojuegos'),
('Lámpara Portal — Aperture Science', 'Lámpara de mesa con el iconic portal naranja/azul de Portal. Diseño minimalista con cambio de color automático.', 29.99, 'https://i.imgur.com/W9XrBnK.jpg', 'Videojuegos'),
('Lámpara Dragon Ball — Esfera del Dragón', 'Lámpara LED con las 7 esferas del dragón. Se ilumina al detectar movimiento. Perfecta para fans de DBZ.', 39.99, 'https://i.imgur.com/Yk3RpLe.jpg', 'Anime'),
('Lámpara Cyberpunk 2077 — Johnny Silverhand', 'Lámpara de brazo prostético estilo Johnny Silverhand. Luz cálida regulable, metal y resina.', 44.99, 'https://i.imgur.com/XvPqT2A.jpg', 'Videojuegos'),
('Lámpara Neon — Sailor Moon', 'Lámpara de neón flexible con la frase "Moon Prism Power". Rosa neón sobre base de madera natural.', 24.99, 'https://i.imgur.com/5nGqRvW.jpg', 'Anime'),
('Lámpara Studio Ghibli — Totoro', 'Lámpara nocturna de Totoro de 15cm. Luz suave cálida, activación por touch. Resina ecológica.', 22.99, 'https://i.imgur.com/J7KQmNp.jpg', 'Anime'),
('Lámpara Halo — Master Chief Visor', 'Lámpara de escritorio con el visor del Master Chief. LED azul brillante con efecto holográfico.', 37.99, 'https://i.imgur.com/MfRnTdV.jpg', 'Videojuegos'),
('Lámpara Demon Slayer — Hanafuda', 'Lámpara de luna con diseño de Hanafuda de Kimetsu no Yaiba. Luz regulable en 3 intensidades.', 27.99, 'https://i.imgur.com/PvQ8LkX.jpg', 'Anime');
