# 🌿 Organic Fruits
### Tienda Online de Frutas & Verduras — Entrega N°2

---

## 🚀 ¿De qué se trata?

Simulador de e-commerce desarrollado con **HTML + CSS + JavaScript puro**, donde el usuario puede explorar un catálogo de productos orgánicos, agregarlos al carrito y completar una compra — todo sin recargar la página.

---

## ✨ Funcionalidades

| Feature | Descripción |
|---|---|
| 👋 **Bienvenida personalizada** | Modal que pide el nombre del usuario al ingresar |
| 🛒 **Carrito lateral** | Se abre con animación, muestra productos y totales en tiempo real |
| 🔍 **Buscador en vivo** | Filtra productos con cada tecla que el usuario presiona |
| 🏷️ **Filtros por categoría** | Frutas, Cítricos, Verduras o Todos |
| 💰 **Descuento automático** | 10% en compras mayores a $100, con barra de progreso |
| ✅ **Checkout con resumen** | Modal que muestra el detalle completo de la compra |
| 💾 **Persistencia de datos** | El carrito y el nombre del usuario se recuerdan entre sesiones |

---

## 🧠 Conceptos de JavaScript aplicados

```
✅ Función Constructora      →  new Producto(id, nombre, precio...)
✅ localStorage.setItem()    →  Guarda carrito y nombre del usuario
✅ localStorage.getItem()    →  Recupera datos al recargar la página
✅ localStorage.removeItem() →  Limpia el carrito al vaciarlo
✅ JSON.stringify / parse    →  Serializa objetos para el storage
✅ .find()                   →  Busca productos por ID en el array
✅ .filter()                 →  Filtra por categoría y texto de búsqueda
✅ .forEach()                →  Recorre el carrito para renderizarlo
✅ .reduce()                 →  Acumula el subtotal del carrito
✅ DOM - getElementById      →  Accede a todos los elementos del HTML
✅ classList.add / remove    →  Abre/cierra modales y carrito lateral
✅ Template Literals         →  Genera HTML dinámico con backticks
✅ addEventListener          →  Captura clicks, inputs y teclas
✅ Event Delegation          →  Un solo listener para los filtros
```

---

## 📁 Estructura del proyecto

```
Entregable2+Apellido/
│
├── 📄 index.html
├── 📂 css/
│   └── styles.css
├── 📂 js/
│   └── app.js
└── 📂 images/
    ├── limon.jpg
    ├── bananas.jpg
    ├── naranja.jpg
    └── ... (12 productos)
```

---

## 🖥️ ¿Cómo correrlo?

> No requiere instalación ni servidor. Solo abrí el archivo `index.html` en tu navegador.

```bash
# Opción 1: doble click en index.html
# Opción 2: con VS Code + extensión Live Server
```

---

## 🛠️ Tecnologías

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 📌 Notas de la entrega

- ✅ Sin `prompt()`, `alert()` ni `confirm()` — toda la interacción es por DOM
- ✅ JS en archivo separado referenciado desde el HTML
- ✅ Archivos organizados en subcarpetas (`/css`, `/js`, `/images`)
- ✅ Datos del usuario persistidos con `localStorage`

---

*Organic Fruits — Todos los Derechos Reservados © 2026* 🌿