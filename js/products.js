/* Catálogo de productos.
   Para agregar o cambiar algo del sitio, editá solo este archivo. */

// Número de WhatsApp que recibe los pedidos (código de país + área + número, sin + ni espacios)
const WHATSAPP_NUMBER = '541165378382';

// TODO: los precios son de ejemplo. Reemplazalos por los reales.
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
        options: ['Crema chantillí con brillantina', 'Merengue italiano en dos colores']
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
        options: ['Clásico', 'Inglés', 'Marmolado', 'Cítrico']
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
        options: ['Cerezas', 'Cerezas e higos']
    }
];

// Fotos del carrusel de "Sobre nosotros"
const GALLERY = [
    { src: 'img/cupcake.jpeg', alt: 'Cupcakes de Gran Dulzura' },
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
