# Utzen — Lámparas de Videojuegos y Anime

API REST eCommerce con Express + MySQL. Tienda online de lámparas artesanales inspiradas en mundos de videojuegos y anime.

---

## 📦 Instalación

### 1. Requisitos previos

- **Node.js** (v14 o superior)
- **MySQL** (XAMPP, MAMP, o servidor de universidad)
- **Git** (opcional, para clonar)

### 2. Clonar el proyecto

```bash
git clone https://github.com/Olivv14/Utzen.git
cd Utzen
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Crear la base de datos

1. Abre **XAMPP** → Activa **Apache** y **MySQL**
2. Ve a **http://localhost/phpmyadmin**
3. Ve a la pestaña **"Importar"**
4. Selecciona el archivo **`schema.sql`** del proyecto
5. Haz clic en **"Continuar"**

> Esto crea automáticamente la base de datos `utzen_db` con la tabla `productos` y 8 productos de prueba.

### 5. Configurar la conexión (si es necesario)

Abre **`db.js`** y ajusta los datos si tu configuración es diferente:

```js
const db = mysql.createConnection({
  host: 'localhost',    // Dirección del servidor MySQL
  user: 'root',        // Usuario (por defecto en XAMPP es 'root')
  password: '',         // Contraseña (en XAMPP suele estar vacía)
  database: 'utzen_db'  // Nombre de la base de datos
});
```

### 6. Iniciar el servidor

```bash
npm start
```

Verás:

```
✅ Conectado a MySQL correctamente — Base de datos: utzen_db
🚀 Servidor Utzen funcionando en http://localhost:3000
```

---

## 🌐 Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/productos` | Obtener todos los productos |
| `GET` | `/productos/:id` | Obtener un producto específico |
| `POST` | `/productos` | Insertar un nuevo producto |
| `PUT` | `/productos/:id` | Actualizar un producto existente |
| `DELETE` | `/productos/:id` | Eliminar un producto |

> También disponibles bajo `/api/productos` (ej: `/api/productos`).

### Ejemplos con curl

```bash
# Obtener todos los productos
curl http://localhost:3000/productos

# Obtener producto con ID 1
curl http://localhost:3000/productos/1

# Insertar un producto nuevo
curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Lámpara Zelda","descripcion":"Espada Maestra LED","precio":34.99,"imagen":"https://i.imgur.com/...","categoria":"Videojuegos"}'

# Actualizar un producto
curl -X PUT http://localhost:3000/productos/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Lámpara Zelda — Actualizada","descripcion":"Nueva descripción","precio":39.99,"imagen":"https://i.imgur.com/...","categoria":"Videojuegos"}'

# Eliminar un producto
curl -X DELETE http://localhost:3000/productos/1
```

---

## 🖥️ Frontend

Abre **http://localhost:3000** en tu navegador.

El frontend permite:
- ✅ Ver todos los productos en grid
- ✅ Filtrar por categoría (Todos / Videojuegos / Anime)
- ✅ Añadir nuevos productos
- ✅ Editar productos existentes
- ✅ Eliminar productos
- ✅ Buscar por nombre

---

## 📁 Estructura del proyecto

```
/Utzen
├── app.js          # Servidor Express + rutas API
├── db.js           # Conexión MySQL
├── package.json    # Dependencias del proyecto
├── schema.sql      # Script SQL para crear la BD
├── README.md       # Este archivo
└── public/
    ├── index.html  # Página principal
    ├── style.css   # Estilos (diseño Shopify-inspired)
    ├── script.js   # Lógica del cliente (CRUD via fetch)
    └── logo.png    # Logo de la marca
```

---

## 🎨 Diseño

- Inspirado en el estilo Shopify: minimalista, elegante, moderno
- Paleta cálida con acentos llamativos
- Responsive para móvil y escritorio
- Tipografía: Inter (body) + Playfair Display (display)

---

## 👥 Autores

- **Oliver** — Desarrollo frontend y backend
- **Krillin** — Soporte técnico y revisión

Entrega académica — 2026
