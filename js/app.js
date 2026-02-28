/* =====================================================
   ORGANIC FRUITS - app.js
   Entrega 2: JavaScript integrado con el DOM

   CAMBIOS PRINCIPALES respecto a la Entrega 1:
   ✓ Se eliminaron todos los prompt(), alert() y confirm()
   ✓ La bienvenida ahora usa un modal HTML (DOM)
   ✓ Eliminar producto usa un modal de confirmación
   ✓ El proceso de compra muestra un modal de resumen
   ✓ Se agregaron filtros por categoría con eventos click
   ✓ Se agregó barra de progreso hacia el descuento
   ✓ El localStorage sigue guardando el carrito

   CORRECCIONES DE ESTA VERSIÓN:
   ✓ CORRECCIÓN 1: Se eliminó abrirModal() duplicado que rompía la lógica
   ✓ CORRECCIÓN 2: calcularTotales() ahora usa reduce() en lugar de for
   ✓ CORRECCIÓN 3: vaciarCarrito() ahora usa localStorage.removeItem()
   ✓ CORRECCIÓN 4: Se agregó Función Constructora para crear productos
   ===================================================== */


/* ==================== VARIABLES GLOBALES ====================
   Acá guardamos los datos principales de la aplicación
   ============================================================ */

// ⚠️ CORRECCIÓN 4 — FUNCIÓN CONSTRUCTORA
// Antes los productos se creaban como objetos literales directamente.
// Ahora usamos una función constructora como vimos en el curso,
// para crear cada producto con el operador new.
function Producto(id, nombre, precio, unidad, imagen, categoria) {
    this.id        = id;
    this.nombre    = nombre;
    this.precio    = precio;
    this.unidad    = unidad;
    this.imagen    = imagen;
    this.categoria = categoria;
}
// ⚠️ FIN CORRECCIÓN 4


// Array con todos los productos de la tienda
// Ahora cada producto se crea con la función constructora Producto
let productos = [
    new Producto(1,  "Limón",     3.50, "kg", "images/limon.jpg",     "citricos"),
    new Producto(2,  "Bananas",   6.00, "kg", "images/bananas.jpg",   "frutas"  ),
    new Producto(3,  "Naranja",   3.20, "kg", "images/naranja.jpg",   "citricos"),
    new Producto(4,  "Manzana",   4.00, "kg", "images/manzana.jpg",   "frutas"  ),
    new Producto(5,  "Tomate",    2.80, "kg", "images/tomate.jpg",    "verduras"),
    new Producto(6,  "Berenjena", 3.50, "kg", "images/berenjena.jpg", "verduras"),
    new Producto(7,  "Pimiento",  4.20, "kg", "images/pimiento.jpg",  "verduras"),
    new Producto(8,  "Pera",      4.50, "kg", "images/pera.jpg",      "frutas"  ),
    new Producto(9,  "Uvas",      5.50, "kg", "images/uvas.jpg",      "frutas"  ),
    new Producto(10, "Sandía",    2.50, "kg", "images/sandia.jpg",    "frutas"  ),
    new Producto(11, "Zanahoria", 2.00, "kg", "images/zanahoria.jpg", "verduras"),
    new Producto(12, "Brócoli",   3.80, "kg", "images/brocoli.jpg",   "verduras")
];

// Array del carrito: aquí guardamos los productos que el usuario agrega
let carrito = [];

// Variable que guarda el nombre del usuario (se obtiene del modal de bienvenida)
let nombreUsuario = "";

// Constantes para el cálculo de descuentos
const MONTO_MINIMO_DESCUENTO = 100;
const PORCENTAJE_DESCUENTO = 10;

// Variable para guardar el índice del producto que se quiere eliminar
// Se usa para pasarlo entre funciones del modal de confirmación
let indiceAEliminar = null;


/* ==================== INICIALIZACIÓN ====================
   Se ejecuta cuando el HTML está completamente cargado.
   DOMContentLoaded asegura que podemos acceder a todos
   los elementos del HTML antes de ejecutar el código.
   ======================================================== */

document.addEventListener('DOMContentLoaded', function() {

    // Mostramos los productos en la grilla
    mostrarProductos(productos);

    // Recuperamos el carrito guardado en localStorage (si existe)
    cargarCarritoGuardado();

    // Recuperamos el nombre del usuario del localStorage
    // Si ya visitó la página antes, no mostramos el modal de bienvenida
    const nombreGuardado = localStorage.getItem('nombreUsuarioOF');
    if (nombreGuardado) {
        nombreUsuario = nombreGuardado;
        document.getElementById('userGreeting').textContent = `¡Hola, ${nombreUsuario}! 👋`;
        document.getElementById('cartUsername').textContent = `Compras de ${nombreUsuario}`;
        cerrarModal('welcomeModal');
    } else {
        // Si no hay nombre guardado, mostramos el modal de bienvenida
        abrirModal('welcomeModal');
    }

    // ⚠️ CORRECCIÓN 1 — SE ELIMINÓ LA LÍNEA abrirModal('welcomeModal') QUE ESTABA ACÁ
    // Esa línea duplicada hacía que el modal SIEMPRE se abriera,
    // ignorando completamente la lógica del if/else de arriba.
    // Solución: se borró esa línea sobrante. El if/else ya maneja todo.
    // ⚠️ FIN CORRECCIÓN 1

    // Conectamos todos los eventos (clicks, inputs, etc.)
    configurarEventos();
});


/* ==================== FUNCIÓN: MOSTRAR PRODUCTOS ====================
   Recibe un array de productos y los dibuja en el HTML.
   Usa innerHTML para crear las tarjetas dinámicamente.
   Parámetro: arrayProductos - los productos que queremos mostrar
   ==================================================================== */

function mostrarProductos(arrayProductos) {

    // Obtenemos el contenedor del grid
    const contenedor = document.getElementById('productsGrid');

    // Si no hay productos, mostramos un mensaje
    if (arrayProductos.length === 0) {
        contenedor.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <p style="font-size: 48px; margin-bottom: 16px;">🔍</p>
                <h3 style="font-size: 24px; color: #6c757d;">No se encontraron productos</h3>
                <p style="color: #6c757d; margin-top: 8px;">Intentá con otra búsqueda o categoría</p>
            </div>
        `;
        return;
    }

    // Limpiamos el contenedor antes de agregar los nuevos productos
    contenedor.innerHTML = '';

    // Recorremos cada producto con un ciclo for y creamos su tarjeta HTML
    for (let i = 0; i < arrayProductos.length; i++) {
        const producto = arrayProductos[i];

        const tarjetaHTML = `
            <div class="product-card" data-id="${producto.id}">
                <div class="product-image">
                    <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${producto.nombre}</h3>
                    <p class="product-price">$${producto.precio.toFixed(2)}</p>
                    <p class="product-unit">/ ${producto.unidad}</p>
                    <button class="add-to-cart-btn" onclick="agregarAlCarrito(${producto.id})">
                        + Agregar al carrito
                    </button>
                </div>
            </div>
        `;

        // Agregamos la tarjeta al contenedor
        contenedor.innerHTML += tarjetaHTML;
    }
}


/* ==================== FUNCIÓN: AGREGAR AL CARRITO ====================
   Agrega un producto al carrito. Si ya existe, aumenta la cantidad.
   Parámetro: idProducto - el ID del producto que se quiere agregar
   ==================================================================== */

function agregarAlCarrito(idProducto) {

    // Buscamos el producto en el array usando find()
    const producto = productos.find(p => p.id === idProducto);

    // Si no existe el producto, salimos
    if (!producto) return;

    // Verificamos si el producto ya está en el carrito
    const productoEnCarrito = carrito.find(item => item.producto.id === idProducto);

    if (productoEnCarrito) {
        // Si ya está, solo aumentamos la cantidad
        productoEnCarrito.cantidad++;
    } else {
        // Si no está, lo agregamos como nuevo objeto al array
        carrito.push({
            producto: producto,
            cantidad: 1
        });
    }

    // Mostramos una notificación visual en el carrito
    mostrarNotificacion(`✓ ${producto.nombre} agregado al carrito`);

    // Actualizamos la visualización del carrito
    actualizarCarrito();

    // Guardamos el carrito actualizado en localStorage
    guardarCarrito();

    // Animamos el contador del carrito
    animarContador();
}


/* ==================== FUNCIÓN: ACTUALIZAR CARRITO ====================
   Actualiza el contador del header, la lista de productos
   y los totales cada vez que el carrito cambia.
   ==================================================================== */

function actualizarCarrito() {

    // Calculamos el total de items sumando todas las cantidades
    let totalItems = 0;
    for (let i = 0; i < carrito.length; i++) {
        totalItems += carrito[i].cantidad;
    }

    // Actualizamos el número que aparece en el botón del header
    document.getElementById('cartCount').textContent = totalItems;

    // Redibujamos la lista de productos en el panel lateral
    mostrarProductosEnCarrito();

    // Calculamos y mostramos subtotal, descuento y total
    calcularTotales();
}


/* ==================== FUNCIÓN: MOSTRAR PRODUCTOS EN CARRITO ====================
   Dibuja la lista de items dentro del panel lateral del carrito.
   Si está vacío, muestra un mensaje indicativo.
   =============================================================================== */

function mostrarProductosEnCarrito() {
    const contenedorItems = document.getElementById('cartItems');

    // Si el carrito está vacío, mostramos un mensaje
    if (carrito.length === 0) {
        contenedorItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Tu carrito está vacío</p>
                <p style="font-size: 14px; margin-top: 8px;">¡Agregá productos para comenzar!</p>
            </div>
        `;
        return;
    }

    // Limpiamos el contenedor
    contenedorItems.innerHTML = '';

    // forEach recorre cada item del carrito y crea su HTML
    carrito.forEach((item, index) => {
        const producto = item.producto;
        const cantidad = item.cantidad;

        const itemHTML = `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${producto.nombre}</div>
                    <div class="cart-item-price">$${producto.precio.toFixed(2)}</div>
                    <div class="cart-item-quantity">Cantidad: ${cantidad}</div>
                </div>
                <button 
                    class="remove-item-btn" 
                    onclick="solicitarEliminacion(${index})" 
                    title="Eliminar producto">
                    🗑️
                </button>
            </div>
        `;

        contenedorItems.innerHTML += itemHTML;
    });
}


/* ==================== FUNCIÓN: CALCULAR TOTALES ====================
   Calcula subtotal, descuento y total final.
   También actualiza la barra de progreso hacia el descuento.
   Retorna un objeto con los tres valores calculados.
   =================================================================== */

function calcularTotales() {

    // ⚠️ CORRECCIÓN 2 — SE REEMPLAZÓ EL CICLO for POR reduce()
    // Antes se acumulaba el subtotal con un for:
    //   let subtotal = 0;
    //   for (let i = 0; i < carrito.length; i++) {
    //       subtotal += carrito[i].producto.precio * carrito[i].cantidad;
    //   }
    // Ahora usamos reduce() que es el método del curso para acumular valores.
    // reduce() recorre el array y va sumando precio x cantidad al acumulador,
    // que empieza en 0 (segundo parámetro del reduce).
    let subtotal = carrito.reduce((acumulador, item) => {
        return acumulador + (item.producto.precio * item.cantidad);
    }, 0);
    // ⚠️ FIN CORRECCIÓN 2

    // Calculamos el descuento si el subtotal supera el mínimo
    let descuento = 0;
    if (subtotal >= MONTO_MINIMO_DESCUENTO) {
        descuento = subtotal * (PORCENTAJE_DESCUENTO / 100);
    }

    const total = subtotal - descuento;

    // Actualizamos los textos del resumen en el HTML
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('discount').textContent = `-$${descuento.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;

    // Actualizamos la barra de progreso hacia el descuento
    actualizarBarraProgreso(subtotal);

    // Retornamos los valores para usarlos en otras funciones
    return { subtotal, descuento, total };
}


/* ==================== FUNCIÓN: ACTUALIZAR BARRA DE PROGRESO ====================
   Muestra visualmente cuánto le falta al usuario para obtener el descuento.
   Parámetro: subtotal - monto actual del carrito
   =============================================================================== */

function actualizarBarraProgreso(subtotal) {
    const fill = document.getElementById('discountProgressFill');
    const label = document.getElementById('discountProgressLabel');

    // Calculamos el porcentaje de avance hacia el mínimo
    const porcentajeAvance = Math.min((subtotal / MONTO_MINIMO_DESCUENTO) * 100, 100);

    // Actualizamos el ancho de la barra visualmente
    fill.style.width = porcentajeAvance + '%';

    // Actualizamos el texto según si ya tiene descuento o no
    if (subtotal >= MONTO_MINIMO_DESCUENTO) {
        label.textContent = '🎉 ¡Descuento del 10% aplicado!';
        label.style.color = '#2e7d32';
    } else {
        const falta = (MONTO_MINIMO_DESCUENTO - subtotal).toFixed(2);
        label.textContent = `Agregá $${falta} más para obtener 10% de descuento`;
        label.style.color = '';
    }
}


/* ==================== FUNCIÓN: SOLICITAR ELIMINACIÓN ====================
   Muestra el modal de confirmación antes de eliminar un producto.
   Reemplaza el confirm() de la Entrega 1.
   Parámetro: indice - posición del producto en el array del carrito
   ======================================================================= */

function solicitarEliminacion(indice) {

    // Guardamos el índice en la variable global para usarlo al confirmar
    indiceAEliminar = indice;

    // Obtenemos el nombre del producto para mostrarlo en el modal
    const nombreProducto = carrito[indice].producto.nombre;

    // Personalizamos el texto del modal con el nombre del producto
    document.getElementById('confirmTitle').textContent = `¿Eliminar "${nombreProducto}"?`;
    document.getElementById('confirmMessage').textContent = 
        `Este producto se quitará de tu carrito. ¿Estás segura?`;

    // Abrimos el modal de confirmación
    abrirModal('confirmModal');
}


/* ==================== FUNCIÓN: CONFIRMAR ELIMINACIÓN ====================
   Se ejecuta cuando el usuario hace click en "ELIMINAR" en el modal.
   Elimina el producto usando el índice guardado en indiceAEliminar.
   ======================================================================= */

function confirmarEliminacion() {

    // Verificamos que haya un índice válido
    if (indiceAEliminar === null) return;

    const nombreProducto = carrito[indiceAEliminar].producto.nombre;

    // splice() elimina el elemento en la posición indicada
    carrito.splice(indiceAEliminar, 1);

    // Mostramos notificación de éxito
    mostrarNotificacion(`✓ "${nombreProducto}" eliminado del carrito`);

    // Actualizamos la vista y guardamos
    actualizarCarrito();
    guardarCarrito();

    // Limpiamos el índice guardado
    indiceAEliminar = null;

    // Cerramos el modal de confirmación
    cerrarModal('confirmModal');
}


/* ==================== FUNCIÓN: VACIAR CARRITO ====================
   Elimina todos los productos del carrito.
   Si está vacío, muestra una notificación en lugar de alert.
   ================================================================ */

function vaciarCarrito() {

    if (carrito.length === 0) {
        mostrarNotificacion('El carrito ya está vacío');
        return;
    }

    // Vaciamos el array del carrito
    carrito = [];

    // Actualizamos la vista y guardamos el cambio
    actualizarCarrito();
    guardarCarrito();

    // ⚠️ CORRECCIÓN 3 — SE AGREGÓ localStorage.removeItem()
    // El curso vio guardar, recuperar Y eliminar del localStorage.
    // Cuando el usuario vacía el carrito, también limpiamos el localStorage
    // con removeItem() para no dejar datos viejos guardados en el navegador.
    localStorage.removeItem('carritoOrganicFruits');
    // ⚠️ FIN CORRECCIÓN 3

    mostrarNotificacion('🗑️ Carrito vaciado');
}


/* ==================== FUNCIÓN: PROCESAR COMPRA ====================
   Muestra el modal de checkout con el resumen de la compra.
   Reemplaza todos los alert() y confirm() del proceso de pago.
   ================================================================= */

function procesarCompra() {

    // Verificamos que haya productos en el carrito
    if (carrito.length === 0) {
        mostrarNotificacion('⚠️ Tu carrito está vacío');
        return;
    }

    // Calculamos los totales
    const totales = calcularTotales();

    // Construimos el HTML del resumen de compra
    let resumenHTML = '';

    // Recorremos cada item del carrito con un ciclo for
    for (let i = 0; i < carrito.length; i++) {
        const item = carrito[i];
        const subtotalItem = (item.producto.precio * item.cantidad).toFixed(2);

        resumenHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                <span>${item.producto.nombre} x${item.cantidad}</span>
                <strong>$${subtotalItem}</strong>
            </div>
        `;
    }

    // Agregamos los totales al resumen
    resumenHTML += `<hr class="checkout-separator">`;
    resumenHTML += `
        <div style="display:flex; justify-content:space-between; margin-top:8px;">
            <span>Subtotal:</span>
            <span>$${totales.subtotal.toFixed(2)}</span>
        </div>
    `;

    // Solo mostramos el descuento si se aplicó
    if (totales.descuento > 0) {
        resumenHTML += `
            <div style="display:flex; justify-content:space-between; color:#2e7d32;">
                <span>Descuento (${PORCENTAJE_DESCUENTO}%):</span>
                <span>-$${totales.descuento.toFixed(2)}</span>
            </div>
        `;
    }

    resumenHTML += `
        <div style="display:flex; justify-content:space-between; font-size:18px; font-weight:700; margin-top:8px;">
            <span>Total:</span>
            <span>$${totales.total.toFixed(2)}</span>
        </div>
    `;

    // Agregamos el número de pedido (número aleatorio simulado)
    const numeroPedido = Math.floor(Math.random() * 90000) + 10000;
    resumenHTML += `
        <div style="margin-top:12px; padding:10px; background:#e8f5e9; border-radius:8px; text-align:center;">
            📦 Pedido #${numeroPedido} confirmado<br>
            <small>🚚 Tu pedido llegará en 24-48 horas</small>
        </div>
    `;

    // Escribimos el resumen en el modal de checkout usando el DOM
    document.getElementById('checkoutBody').innerHTML = resumenHTML;
    document.getElementById('checkoutTitle').textContent = '¡Compra realizada con éxito!';
    document.getElementById('checkoutEmoji').textContent = '✅';

    // Abrimos el modal de checkout
    abrirModal('checkoutModal');

    // Vaciamos el carrito y guardamos el cambio
    carrito = [];
    actualizarCarrito();
    guardarCarrito();
    cerrarCarrito();
}


/* ==================== FUNCIÓN: MOSTRAR NOTIFICACIÓN ====================
   Muestra un mensaje temporal en el panel del carrito.
   Reemplaza algunos alert() de la Entrega 1.
   Parámetros: mensaje - texto a mostrar
   ======================================================================= */

function mostrarNotificacion(mensaje) {
    const notificacion = document.getElementById('cartNotification');

    notificacion.textContent = mensaje;
    notificacion.classList.add('show');

    // Ocultamos la notificación después de 3 segundos con setTimeout
    setTimeout(() => {
        notificacion.classList.remove('show');
    }, 3000);
}


/* ==================== FUNCIÓN: ANIMAR CONTADOR ====================
   Agrega una animación CSS al número del carrito cuando cambia.
   ================================================================= */

function animarContador() {
    const contador = document.getElementById('cartCount');
    contador.classList.add('updated');
    setTimeout(() => {
        contador.classList.remove('updated');
    }, 300);
}


/* ==================== FUNCIÓN: BUSCAR PRODUCTOS ====================
   Filtra el array de productos según el texto ingresado.
   Parámetro: textoBusqueda - lo que escribe el usuario
   =================================================================== */

function buscarProductos(textoBusqueda) {

    const busqueda = textoBusqueda.toLowerCase().trim();

    // Si no hay texto, mostramos todos los productos
    if (busqueda === '') {
        mostrarProductos(productos);
        return;
    }

    // filter() crea un nuevo array con los productos que coinciden
    const productosFiltrados = productos.filter(producto => {
        return producto.nombre.toLowerCase().includes(busqueda) ||
               producto.categoria.toLowerCase().includes(busqueda);
    });

    mostrarProductos(productosFiltrados);
}


/* ==================== FUNCIÓN: FILTRAR POR CATEGORÍA ====================
   Filtra los productos según la categoría del botón clickeado.
   Nueva funcionalidad en la Entrega 2 usando eventos y DOM.
   Parámetro: categoria - "todos", "frutas", "citricos" o "verduras"
   ======================================================================== */

function filtrarPorCategoria(categoria) {

    // Si se seleccionó "todos", mostramos todos los productos
    if (categoria === 'todos') {
        mostrarProductos(productos);
        return;
    }

    // Filtramos el array de productos por la categoría elegida
    const productosFiltrados = productos.filter(p => p.categoria === categoria);

    mostrarProductos(productosFiltrados);
}


/* ==================== FUNCIÓN: GUARDAR CARRITO ====================
   Guarda el array del carrito en localStorage como texto JSON.
   Se llama cada vez que el carrito cambia.
   ================================================================= */

function guardarCarrito() {
    // JSON.stringify convierte el array de objetos en texto
    localStorage.setItem('carritoOrganicFruits', JSON.stringify(carrito));
}


/* ==================== FUNCIÓN: CARGAR CARRITO GUARDADO ====================
   Recupera el carrito guardado de localStorage al iniciar la página.
   ========================================================================= */

function cargarCarritoGuardado() {
    const carritoGuardado = localStorage.getItem('carritoOrganicFruits');

    if (carritoGuardado) {
        // JSON.parse convierte el texto de vuelta en array de objetos
        carrito = JSON.parse(carritoGuardado);
        actualizarCarrito();
    }
}


/* ==================== FUNCIONES DE MODALES ====================
   Abrir y cerrar los modales del HTML.
   Reemplazan el prompt(), alert() y confirm().
   Parámetro: idModal - el ID del modal a abrir/cerrar
   ============================================================== */

function abrirModal(idModal) {
    // Agregamos la clase "active" que hace visible el modal (definida en CSS)
    document.getElementById(idModal).classList.add('active');
}

function cerrarModal(idModal) {
    // Removemos la clase "active" para ocultar el modal
    document.getElementById(idModal).classList.remove('active');
}


/* ==================== FUNCIONES DEL CARRITO LATERAL ====================
   Abrir y cerrar el panel lateral del carrito.
   ======================================================================= */

function abrirCarrito() {
    document.getElementById('cartSidebar').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function cerrarCarrito() {
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}


/* ==================== FUNCIÓN: CONFIGURAR EVENTOS ====================
   Conecta todos los eventos del HTML con las funciones de JS.
   Se ejecuta una sola vez al cargar la página.
   ==================================================================== */

function configurarEventos() {

    // --- MODAL DE BIENVENIDA ---

    // Evento: click en el botón "ENTRAR" del modal de bienvenida
    document.getElementById('welcomeBtn').addEventListener('click', function() {

        const inputNombre = document.getElementById('inputNombreUsuario');
        const errorMsg = document.getElementById('welcomeError');
        const nombre = inputNombre.value.trim();

        // Validamos que haya escrito un nombre
        if (nombre === '') {
            // Mostramos el mensaje de error en el DOM (sin alert)
            errorMsg.classList.add('visible');
            inputNombre.focus();
            return;
        }

        // Guardamos el nombre y lo mostramos en la interfaz
        nombreUsuario = nombre;
        errorMsg.classList.remove('visible');

        // Escribimos el saludo en el header y en el carrito usando innerHTML
        document.getElementById('userGreeting').textContent = `¡Hola, ${nombreUsuario}! 👋`;
        document.getElementById('cartUsername').textContent = `Compras de ${nombreUsuario}`;

        // Guardamos el nombre en localStorage para recordarlo en la próxima visita
        localStorage.setItem('nombreUsuarioOF', nombreUsuario);

        // Cerramos el modal de bienvenida
        cerrarModal('welcomeModal');
    });

    // Evento: presionar Enter en el input también activa el botón
    document.getElementById('inputNombreUsuario').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            document.getElementById('welcomeBtn').click();
        }
    });

    // --- MODAL DE CONFIRMACIÓN (ELIMINAR) ---

    // Evento: click en "CANCELAR" del modal de confirmación
    document.getElementById('confirmCancelar').addEventListener('click', function() {
        indiceAEliminar = null;
        cerrarModal('confirmModal');
    });

    // Evento: click en "ELIMINAR" del modal de confirmación
    document.getElementById('confirmAceptar').addEventListener('click', confirmarEliminacion);

    // --- MODAL DE CHECKOUT ---

    // Evento: click en "CERRAR" del modal de compra exitosa
    document.getElementById('checkoutCerrar').addEventListener('click', function() {
        cerrarModal('checkoutModal');
    });

    // --- MODAL DE DESCUENTO ---

    // Evento: click en "CONOCER MÁS" abre el modal de descuento
    document.getElementById('discountInfoBtn').addEventListener('click', function() {
        abrirModal('discountModal');
    });

    // Evento: click en "¡ENTENDIDO!" cierra el modal de descuento
    document.getElementById('discountCerrar').addEventListener('click', function() {
        cerrarModal('discountModal');
    });

    // --- CARRITO LATERAL ---

    // Evento: click en el botón del carrito (abre el panel)
    document.getElementById('cartBtn').addEventListener('click', abrirCarrito);

    // Evento: click en la X (cierra el panel)
    document.getElementById('cartClose').addEventListener('click', cerrarCarrito);

    // Evento: click en el overlay oscuro (cierra el panel)
    document.getElementById('overlay').addEventListener('click', cerrarCarrito);

    // Evento: click en "VACIAR CARRITO"
    document.getElementById('vaciarCarritoBtn').addEventListener('click', vaciarCarrito);

    // Evento: click en "COMPRAR AHORA"
    document.getElementById('checkoutBtn').addEventListener('click', procesarCompra);

    // --- BUSCADOR ---

    // Evento: input en el buscador (se ejecuta con cada tecla que el usuario presiona)
    document.getElementById('searchInput').addEventListener('input', function(evento) {
        buscarProductos(evento.target.value);
    });

    // Evento: click en el botón de lupa
    document.querySelector('.search-btn').addEventListener('click', function() {
        buscarProductos(document.getElementById('searchInput').value);
    });

    // --- FILTROS POR CATEGORÍA ---
    // Usamos un criterio homogéneo: un solo event listener en el contenedor padre
    // que detecta qué botón fue clickeado gracias al atributo data-categoria

    document.getElementById('filterBar').addEventListener('click', function(evento) {
        // Verificamos que se haya clickeado un botón de filtro
        if (evento.target.classList.contains('filter-btn')) {

            // Removemos la clase "active" de todos los botones
            const botones = document.querySelectorAll('.filter-btn');
            botones.forEach(btn => btn.classList.remove('active'));

            // Le ponemos "active" solo al botón clickeado
            evento.target.classList.add('active');

            // Obtenemos la categoría del atributo data-categoria del HTML
            const categoria = evento.target.dataset.categoria;

            // Filtramos los productos
            filtrarPorCategoria(categoria);
        }
    });
}