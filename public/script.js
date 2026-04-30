/* ============================================================
   script.js — Lógica del cliente Utzen
   Se comunica con la API REST mediante fetch()
   ============================================================ */

const API_BASE = '/api/productos';
let todosLosProductos = []; // Caché local de productos

// ============================================================
// CARGAR PRODUCTOS DESDE LA API
// ============================================================
async function cargarProductos() {
  const grid = document.getElementById('productos-grid');

  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Error al cargar productos');

    todosLosProductos = await res.json();
    renderizarProductos(todosLosProductos);
  } catch (err) {
    console.error(err);
    grid.innerHTML = `
      <div class="loading-spinner">
        <p>⚠️ No se pudieron cargar los productos.</p>
        <p style="font-size:13px;margin-top:8px;">¿Está el servidor MySQL iniciado?</p>
      </div>`;
  }
}

// ============================================================
// RENDERIZAR PRODUCTOS EN EL DOM
// ============================================================
function renderizarProductos(productos) {
  const grid = document.getElementById('productos-grid');

  if (productos.length === 0) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#9b9b9b;padding:60px 0;">No hay productos en esta categoría.</p>';
    return;
  }

  grid.innerHTML = productos.map(p => `
    <article class="producto-card" data-id="${p.id}">
      <div class="producto-img-wrap">
        <img
          src="${p.imagen || 'https://i.imgur.com/placeholder.png'}"
          alt="${p.nombre}"
          class="producto-img"
          onerror="this.src='https://via.placeholder.com/400x400/f3f0eb/9b9b9b?text=Utzen'"
        >
        <span class="producto-categoria-badge">${p.categoria}</span>
      </div>
      <div class="producto-body">
        <h3 class="producto-nombre">${p.nombre}</h3>
        <p class="producto-desc">${p.descripcion || 'Sin descripción'}</p>
        <div class="producto-footer">
          <span class="producto-precio">${parseFloat(p.precio).toFixed(2)} <span>EUR</span></span>
          <div class="producto-acciones">
            <button class="btn-icon" title="Editar" onclick='editarProducto(${p.id})'>✎</button>
            <button class="btn-icon" title="Eliminar" onclick='eliminarProducto(${p.id})'>✕</button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

// ============================================================
// FILTRADO COMBINADO — categoría × búsqueda
// ============================================================
let filtroCategoria = 'Todos';
let terminoBusqueda = '';

function aplicarFiltros() {
  let resultado = todosLosProductos;

  if (filtroCategoria !== 'Todos') {
    resultado = resultado.filter(p => p.categoria === filtroCategoria);
  }

  if (terminoBusqueda.trim() !== '') {
    const q = terminoBusqueda.toLowerCase();
    resultado = resultado.filter(p =>
      p.nombre.toLowerCase().includes(q) ||
      (p.descripcion || '').toLowerCase().includes(q) ||
      p.categoria.toLowerCase().includes(q)
    );
  }

  renderizarProductos(resultado);
}

// ============================================================
// BUSCADOR POR NOMBRE / DESCRIPCIÓN / CATEGORÍA
// ============================================================
document.getElementById('buscador').addEventListener('input', (e) => {
  terminoBusqueda = e.target.value;
  aplicarFiltros();
});

// ============================================================
// FILTRAR POR CATEGORÍA
// ============================================================
document.querySelectorAll('.pill').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    filtroCategoria = btn.dataset.cat;
    aplicarFiltros();
  });
});

// ============================================================
// AÑADIR PRODUCTO (abre modal vacío)
// ============================================================
function abrirModalAñadir() {
  document.getElementById('modal-titulo').textContent = 'Añadir Producto';
  document.getElementById('producto-form').reset();
  document.getElementById('producto-id').value = '';
  document.getElementById('modal').classList.add('open');
}

// ============================================================
// EDITAR PRODUCTO (abre modal con datos)
// ============================================================
function editarProducto(id) {
  const p = todosLosProductos.find(x => x.id === id);
  if (!p) return;

  document.getElementById('modal-titulo').textContent = 'Editar Producto';
  document.getElementById('producto-id').value = p.id;
  document.getElementById('nombre').value = p.nombre;
  document.getElementById('descripcion').value = p.descripcion || '';
  document.getElementById('precio').value = p.precio;
  document.getElementById('categoria').value = p.categoria || 'General';
  document.getElementById('imagen').value = p.imagen || '';
  document.getElementById('modal').classList.add('open');
}

// ============================================================
// CERRAR MODAL
// ============================================================
function cerrarModal() {
  document.getElementById('modal').classList.remove('open');
}

// ============================================================
// ENVIAR FORMULARIO (crear o actualizar)
// ============================================================
document.getElementById('producto-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('producto-id').value;
  const data = {
    nombre: document.getElementById('nombre').value,
    descripcion: document.getElementById('descripcion').value,
    precio: parseFloat(document.getElementById('precio').value),
    imagen: document.getElementById('imagen').value,
    categoria: document.getElementById('categoria').value
  };

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_BASE}/${id}` : API_BASE;

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      const err = await res.json();
      alert('Error: ' + (err.error || 'Error desconocido'));
      return;
    }

    cerrarModal();
    cargarProductos(); // Recargar la lista
  } catch (err) {
    alert('Error de conexión con el servidor');
    console.error(err);
  }
});

// ============================================================
// ELIMINAR PRODUCTO
// ============================================================
async function eliminarProducto(id) {
  if (!confirm('¿Seguro que quieres eliminar este producto?')) return;

  try {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const err = await res.json();
      alert(err.error || 'Error al eliminar');
      return;
    }
    cargarProductos();
  } catch (err) {
    alert('Error de conexión con el servidor');
    console.error(err);
  }
}

// ============================================================
// CIERRE DE MODAL CON ESC
// ============================================================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') cerrarModal();
});

// ============================================================
// INICIALIZAR
// ============================================================
cargarProductos();

// Exponer función global para el botón de añadir (inline en HTML)
window.abrirModalAñadir = abrirModalAñadir;
