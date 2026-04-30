-- Utzen — Base de datos
-- Exportada desde phpMyAdmin — 30-04-2026

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `utzen_db`
--
CREATE DATABASE IF NOT EXISTS `utzen_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `utzen_db`;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `imagen` varchar(500) DEFAULT NULL,
  `categoria` varchar(100) DEFAULT 'General',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `imagen`, `categoria`, `created_at`) VALUES
(1, 'Lámpara Zelda — Master Sword', 'Lámpara LED de escritorio inspirada en la Espada Maestra de Zelda. Fabricada en resina con iluminación RGB multicolor.', 34.99, 'https://sw6.elbenwald.de/media/c9/5f/62/1629841586/E1059305_2.jpg', 'Videojuegos', '2026-04-28 09:47:34'),
(2, 'Lámpara Portal — Aperture Science', 'Lámpara de mesa con el iconic portal naranja/azul de Portal. Diseño minimalista con cambio de color automático.', 29.99, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBEVuG5i2Wj9gKj8ybYMGO7G3JQNdYDrZTxA&s', 'Videojuegos', '2026-04-28 09:47:34'),
(3, 'Lámpara Dragon Ball — Esfera del Dragón', 'Lámpara LED con las 7 esferas del dragón. Se ilumina al detectar movimiento. Perfecta para fans de DBZ.', 39.99, 'https://i.ytimg.com/vi/lcW2gq6MOIA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDDWsUXukNJRmjHUy5KGuzZUDQyMg', 'Anime', '2026-04-28 09:47:34'),
(4, 'Lámpara Cyberpunk 2077 — Johnny Silverhand', 'Lámpara de brazo prostético estilo Johnny Silverhand. Luz cálida regulable, metal y resina.', 44.99, 'https://www.pro-bems.com/IMAGES/images_1/FIGNEACYBERPUNK/m/FIGNEACYBERPUNK_1.jpg', 'Videojuegos', '2026-04-28 09:47:34'),
(5, 'Lámpara Neon — Sailor Moon', 'Lámpara de neón flexible con la frase "Moon Prism Power". Rosa neón sobre base de madera natural.', 24.99, 'https://m.media-amazon.com/images/I/618J2P5XePL._AC_UF894,1000_QL80_.jpg', 'Anime', '2026-04-28 09:47:34'),
(6, 'Lámpara Studio Ghibli — Totoro', 'Lámpara nocturna de Totoro de 15cm. Luz suave cálida, activación por touch. Resina ecológica.', 22.99, 'https://lafrikileria.com/24686/lampara-led-home-totoro.jpg', 'Anime', '2026-04-28 09:47:34'),
(7, 'Lámpara Halo — Master Chief Visor', 'Lámpara de escritorio con el visor del Master Chief. LED azul brillante con efecto holográfico.', 37.99, 'https://ufobjects.com/wp-content/uploads/2021/07/153665784_465225431552807_3677523938798732038_n.jpg', 'Videojuegos', '2026-04-28 09:47:34'),
(8, 'Lámpara Demon Slayer — Hanafuda', 'Lámpara de luna con diseño de Hanafuda de Kimetsu no Yaiba. Luz regulable en 3 intensidades.', 27.99, 'https://i.etsystatic.com/46262095/r/il/b07271/7143035972/il_fullxfull.7143035972_ljuk.jpg', 'Anime', '2026-04-28 09:47:34');

COMMIT;
