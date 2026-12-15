<div align="center">
 
<img src="img/logo.jpg" alt="Logo de Gabylu" width="140">
 
# Gabylu · Pastelería artesanal
 
**Tortas, cupcakes, budines y roscas hechos a mano y por encargo.**
Elegís lo que te gusta, armás tu pedido y lo mandás por WhatsApp.
 
![HTML5](https://img.shields.io/badge/HTML5-e34f26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Sin dependencias](https://img.shields.io/badge/dependencias-0-66405c?style=flat-square)
 
[**Ver el sitio →**](https://ileonandres.github.io/gran-dulzura-mejorado/)
 
</div>
 
---
 
## ✨ Qué tiene
 
- 🛒 **Carrito de compras** con panel lateral, cantidades y total.
- 🍰 **Variedades con precio propio**: cada opción (sabor, decoración, tamaño) puede costar distinto, y el precio se actualiza en la tarjeta.
- 💬 **Pedido por WhatsApp**: el mensaje llega armado, con nombre, día deseado y aclaraciones.
- 💾 **El pedido se guarda** en el navegador, así no se pierde si cerrás la página.
- 🌙 **Tema claro y oscuro**, que arranca según la configuración del dispositivo.
- 🖼️ **Carrusel de fotos** y corazoncitos al agregar productos.
- 📱 **Responsive**: pensado primero para el celular.
- ♿ **Accesible**: se navega con teclado y respeta la opción de reducir animaciones.
 
## 🗂️ Estructura
 
```
├── index.html          Estructura de la página
├── styles.css          Estilos (tema claro y oscuro)
├── js/
│   ├── products.js     Catálogo, precios y número de WhatsApp
│   ├── cart.js         Lógica del carrito
│   └── main.js         Interfaz: productos, carrito, tema, carrusel
└── img/                Fotos, logo e íconos
```
 
## 🚀 Cómo usarlo
 
No necesita instalar nada:
 
1. Descargá o cloná el repositorio.
2. Abrí `index.html` en el navegador.
 
## ✏️ Cómo cambiar productos y precios
 
Todo el catálogo está en [`js/products.js`](js/products.js). Cada producto se ve así:
 
```js
{
    id: 'budines',
    name: 'Budines',
    image: 'img/budin.jpeg',
    alt: 'Budín inglés cortado en porciones',
    desc: 'Húmedos y con mucho relleno.',
    price: 7500,
    unit: 'unidad',
    optionLabel: 'Variedad',
    options: [
        { name: 'Clásico', price: 7500 },
        { name: 'Marmolado', price: 8000 }
    ]
}
```
 
- Para agregar un producto, sumá otro bloque igual a la lista `PRODUCTS`.
- Si el producto no tiene opciones, borrá `optionLabel` y `options`.
- El número que recibe los pedidos se cambia en `WHATSAPP_NUMBER`, con código de país y sin `+` ni espacios.
 
## 🖼️ Imágenes necesarias
 
Tienen que estar en la carpeta `img/` con estos nombres:
 
| Archivo | Se usa en |
| --- | --- |
| `logo.jpg` | Encabezado |
| `budin.jpeg` | Portada, productos y carrusel |
| `cupcake.jpeg` | Productos y carrusel |
| `lemon-pie-cortado.jpeg` | Productos y carrusel |
| `rosca.jpeg` | Productos y carrusel |
| `favicon.png`, `apple-touch-icon.png` | Ícono de la pestaña y del celular |
 
## 🌐 Publicarlo con GitHub Pages
 
1. En el repositorio, andá a **Settings → Pages**.
2. En **Source**, elegí la rama `main` y la carpeta `/ (root)`.
3. Guardá. En un par de minutos el sitio queda disponible en la dirección que te muestra GitHub.
 
## 🎨 Diseño
 
La paleta sale del logo: verde salvia, naranja, ciruela y rosa. Los bordes punteados repiten el borde del logo. Las tipografías son [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) y [Caveat](https://fonts.google.com/specimen/Caveat).
 
 
---
 
<div align="center">
Hecho con mucho amor 💜
</div>
 