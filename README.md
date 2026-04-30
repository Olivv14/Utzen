# Utzen — Proyecto de eCommerce

Este proyecto lo hice yo para la práctica de Desarrollo de API eCommerce con Express. 
El objetivo era construir una aplicación web completa con un backend en Node.js y Express 
que gestionara un catálogo de productos a través de una API REST, conectado a una base 
de datos MySQL, con un frontend funcional que permitiera interactuar con esa API sin 
necesidad de recargar la página.

Elegí el tema de lámparas inspiradas en videojuegos y anime porque me parecía un 
nicho interesante que permitía ser creativo tanto en el diseño como en el contenido 
del catálogo.

---

## Lo que hice

### Backend — API REST con Express

El servidor está en `app.js`. Implementé los cinco endpoints que pedía el enunciado:

- `GET /productos` — devuelve todos los productos
- `GET /productos/:id` — devuelve un producto específico
- `POST /productos` — inserta un nuevo producto
- `PUT /productos/:id` — actualiza un producto existente
- `DELETE /productos/:id` — elimina un producto

Los mismos endpoints también están disponibles bajo `/api/productos` para mayor 
compatibilidad con el frontend.

Además añadí un endpoint de búsqueda en `/productos/buscar?q=termino` que busca por 
nombre, descripción o categoría. Esto no lo pedía el enunciado pero me pareció que 
mejoraba bastante la experiencia.

La conexión con la base de datos MySQL está en `db.js`. Usé la librería mysql2 con 
consultas parametrizadas para evitar inyecciones SQL.

### Base de datos — MySQL

La base de datos se llama `utzen_db` y tiene una sola tabla llamada `productos` con 
los campos: id, nombre, descripcion, precio, imagen, categoria y created_at.

En `schema.sql` está el script completo para crear la base de datos y la tabla, 
incluyendo 8 productos de prueba con lámparas de Zelda, Portal, Dragon Ball, 
Cyberpunk, Sailor Moon, Studio Ghibli, Halo y Demon Slayer.

### Frontend — HTML/CSS/JS

El frontend está en la carpeta `public/`. Usé un diseño minimalista inspirado en 
Shopify, con una paleta cálida (blancos, neutros cálidos y un acento en coral/naranja) 
y tipografía Inter + Playfair Display.

El archivo `script.js` se comunica con la API mediante fetch(). Implementé:

- Carga automática de productos al abrir la página
- Grid de productos con imagen, nombre, descripción, precio y categoría
- Filtro por categoría (Todos / Videojuegos / Anime)
- Buscador en tiempo real que filtra por nombre, descripción o categoría
- Modal para añadir y editar productos
- Eliminar productos con confirmación
- Fallback de imagen si la URL no funciona
- Manejo de errores cuando el servidor no está disponible o la búsqueda no devuelve resultados

---

## Cómo ejecutar el proyecto

1. Asegúrate de tener MySQL running (yo usé XAMPP con Apache y MySQL activos)
2. Importa `schema.sql` en phpMyAdmin para crear la base de datos y los datos de prueba
3. Ejecuta `npm install` para instalar las dependencias (express, mysql2, cors)
4. Ejecuta `npm start` y abre http://localhost:3000

---

## Decisiones que tomé

- **Rutas duplicadas:** el enunciado pide `/productos` en la raíz, pero el frontend 
  hace fetch a `/api/productos`. Implementé ambas para que funcione todo sin conflictos.
  
- **Búsqueda local en frontend:** aunque añadí el endpoint de búsqueda en el backend, 
  el filtrado rápido mientras escribes lo hago directamente en el navegador con la 
  caché de productos ya cargados. Es más rápido y no saturaba la API.

- **Validación en el cliente y en el servidor:** valido que nombre y precio existan 
  tanto en el formulario (required) como en el POST/PUT del backend.

---

## Estructura del proyecto

```
/Utzen
├── app.js          # Servidor Express + todas las rutas API
├── db.js           # Conexión MySQL
├── package.json    # Dependencias
├── schema.sql      # Script SQL para crear la BD
├── README.md       # Este archivo
└── public/
    ├── index.html  # Página principal
    ├── style.css   # Estilos (diseño Shopify-inspired)
    ├── script.js   # Lógica del cliente (CRUD + filtros)
    └── logo.png    # Logo de la marca
```

---

Hecho por Oliver — Entrega académica 2026
