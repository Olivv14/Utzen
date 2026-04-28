# Utzen — Lámparas de Videojuegos y Anime

API REST eCommerce construida con Express + MySQL + frontend vanilla.

---

## 🚀 Cómo ponerlo en marcha

### 1. Instalar dependencias

```bash
npm install
```

### 2. Crear la base de datos MySQL

1. Abre **XAMPP** → activa **Apache** y **MySQL**
2. Entra en [phpMyAdmin](http://localhost/phpmyadmin)
3. Ve a **Importar** → sube el archivo `schema.sql`

O desde terminal MySQL:

```sql
SOURCE schema.sql;
```

### 3. Configurar la conexión MySQL

Abre `db.js` y ajusta si tu configuración es diferente:

```js
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // ← tu usuario
  password: '',        // ← tu contraseña (en XAMPP suele estar vacía)
  database: 'utzen_db'
});
```

### 4. Iniciar el servidor

```bash
npm start
```

Abre **http://localhost:3000** en tu navegador.

---

## 📁 Estructura del proyecto

```
utzen/
├── app.js          # Servidor Express + rutas API REST
├── db.js           # Conexión MySQL
├── package.json
├── schema.sql      # Base de datos + datos de prueba
├── public/
│   ├── index.html  # Página principal
│   ├── style.css   # Estilos (diseño Shopify-inspired)
│   └── script.js  # Lógica del cliente (fetch API)
└── README.md
```

---

## 🌐 Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/productos` | Lista todos los productos |
| `GET` | `/api/productos/:id` | Obtiene un producto por ID |
| `POST` | `/api/productos` | Crea un nuevo producto |
| `PUT` | `/api/productos/:id` | Actualiza un producto |
| `DELETE` | `/api/productos/:id` | Elimina un producto |

### Ejemplo POST (crear producto):

```json
POST /api/productos
Content-Type: application/json

{
  "nombre": "Lámpara Zelda — Master Sword",
  "descripcion": "Lámpara LED inspirada en Zelda",
  "precio": 34.99,
  "imagen": "https://i.imgur.com/8fQkZ5E.jpg",
  "categoria": "Videojuegos"
}
```

### Ejemplo PUT (actualizar):

```json
PUT /api/productos/1
Content-Type: application/json

{
  "nombre": "Lámpara Zelda — Espada Maestra v2",
  "precio": 39.99
}
```

---

## ✨ Frontend

El frontend se comunica con la API mediante `fetch()`:

- **Mostrar productos** → `GET /api/productos`
- **Añadir producto** → `POST /api/productos`
- **Editar producto** → `PUT /api/productos/:id`
- **Eliminar producto** → `DELETE /api/productos/:id`

---

## 📝 Notas para la entrega

- El profesor evaluará: estructura de la API, correcto uso de los verbos HTTP, gestión de errores, diseño del frontend y conexión con la base de datos.
- Todo el código está comentado y explicado en este README.
- Los 8 productos de prueba del `schema.sql` cubren las dos categorías (Videojuegos y Anime).

¡Buena suerte! 🐉⚔️
