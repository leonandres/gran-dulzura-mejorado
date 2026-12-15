/* Catálogo de productos.
   Para agregar o cambiar algo del sitio, editá solo este archivo. */

// Número de WhatsApp que recibe los pedidos (código de país + área + número, sin + ni espacios)
const WHATSAPP_NUMBER = '541165378382';

/* Precios:
   - "price" es el precio base del producto.
   - Si cada opción (tamaño, variedad, decoración) cuesta distinto, escribila como
     { name: 'Nombre', price: 12000 }. El precio se actualiza en la tarjeta al elegirla
     y se usa en el pedido. Una opción escrita solo como texto usa el precio base.
   - Para agregar tamaños a un producto que hoy no tiene opciones, sumá
     optionLabel: 'Tamaño' y options: [{ name: '8 porciones', price: 18000 }, ...].
   TODO: los precios son de ejemplo (cada opción tiene hoy el mismo precio). Ajustalos. */
const PRODUCTS = [
    {
        id: 'cupcakes',
        name: 'Cupcakes',
        image: 'img/cupcake.jpeg',
        alt: 'Cupcakes decorados con crema y brillantina comestible',
        desc: 'Unos con crema chantillí decorada con brillantina comestible y otros con merengue italiano en dos colores.',
        price: 9000,
        unit: 'caja x 6',
        optionLabel: 'Cobertura',
        options: [
            { name: 'Chantillí con brillantina', price: 9000 },
            { name: 'Merengue en dos colores', price: 9000 }
        ]
    },
    {
        id: 'lemon-pie',
        name: 'Lemon Pie',
        image: 'img/lemon-pie-cortado.jpeg',
        alt: 'Lemon pie cortado, con relleno de curd de limón y merengue',
        desc: 'Base de masa sablée, rellena de curd de limón y cubierta con merengue italiano.',
        price: 18000,
        unit: 'torta entera'
    },
    {
        id: 'budines',
        name: 'Budines',
        image: 'img/budin.jpeg',
        alt: 'Budín inglés cortado en porciones, con nueces y frutas abrillantadas',
        desc: 'Húmedos y con mucho relleno. Elegí entre cuatro variedades.',
        price: 7500,
        unit: 'unidad',
        optionLabel: 'Variedad',
        options: [
            { name: 'Clásico', price: 7500 },
            { name: 'Inglés', price: 7500 },
            { name: 'Marmolado', price: 7500 },
            { name: 'Cítrico', price: 7500 }
        ]
    },
    {
        id: 'rosca',
        name: 'Rosca de Pascua',
        image: 'img/rosca.jpeg',
        alt: 'Rosca de Pascua cubierta con crema pastelera y frutas',
        desc: 'Hecha con manteca de primera calidad y ralladura de naranja y limón, cubierta con mucha crema pastelera.',
        price: 16000,
        unit: 'rosca entera',
        optionLabel: 'Decoración',
        options: [
            { name: 'Cerezas', price: 16000 },
            { name: 'Cerezas e higos', price: 16000 }
        ]
    }
];

/* Reglas de pedido (se aplican a la fecha y a la entrega en el carrito).
   - minDaysAhead es la anticipación por defecto de todos los productos.
   - Un producto puede tener la suya con leadDays: por ejemplo, leadDays: 0 para algo que se
     puede pedir para el mismo día (medialunas). Si el pedido mezcla productos, vale la mayor.
   TODO: la anticipación es de ejemplo; ajustala a lo que realmente necesitás. */
const ORDER_RULES = {
    minDaysAhead: 2,      // días de anticipación por defecto (0 = se puede pedir para hoy)
    closedDates: [],      // días sin pedidos, formato 'AAAA-MM-DD'. Ej: ['2026-12-24', '2026-12-25']
    closedWeekdays: []    // días de la semana sin pedidos: 0 = domingo, 1 = lunes ... 6 = sábado
};

// Fotos del carrusel de "Sobre nosotros"
const GALLERY = [
    { src: 'img/cupcake.jpeg', alt: 'Cupcakes de Gabylu' },
    { src: 'img/lemon-pie-cortado.jpeg', alt: 'Lemon pie cortado' },
    { src: 'img/rosca.jpeg', alt: 'Rosca de Pascua' },
    { src: 'img/budin.jpeg', alt: 'Budín inglés en porciones' }
];

const priceFormatter = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
});

function formatPrice(amount) {
    return priceFormatter.format(amount);
}

// Nombre de una opción (puede ser texto o { name, price })
const optionName = option => (typeof option === 'string' ? option : option.name);

// Precio de un producto según la opción elegida (si la opción no tiene precio propio, el base)
function priceFor(product, option) {
    const found = (product.options || []).find(o => optionName(o) === option);
    return found && typeof found === 'object' && Number.isFinite(found.price) ? found.price : product.price;
}