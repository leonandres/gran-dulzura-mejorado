/* Carrito de compras.
   Guarda solo id, variedad y cantidad; el nombre y el precio se leen siempre de PRODUCTS,
   así un cambio de precio en products.js se refleja en pedidos guardados. */

const Cart = (() => {
    const STORAGE_KEY = 'gabylu-cart';
    const MAX_QUANTITY = 99;
    const listeners = [];
    let items = load();

    function load() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            if (!Array.isArray(saved)) return [];
            return saved.filter(item =>
                PRODUCTS.some(p => p.id === item.id) &&
                Number.isInteger(item.qty) && item.qty > 0
            );
        } catch {
            return [];
        }
    }

    function save() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            /* Sin almacenamiento disponible: el carrito funciona igual durante la visita */
        }
        listeners.forEach(fn => fn());
    }

    const keyOf = (id, option) => `${id}|${option || ''}`;
    const find = key => items.find(i => keyOf(i.id, i.option) === key);
    const productOf = id => PRODUCTS.find(p => p.id === id);

    return {
        keyOf,
        productOf,

        // Líneas del pedido con los datos del producto ya resueltos
        lines() {
            return items.map(item => {
                const product = productOf(item.id);
                return {
                    key: keyOf(item.id, item.option),
                    product,
                    option: item.option,
                    qty: item.qty,
                    unitPrice: priceFor(product, item.option),
                    subtotal: priceFor(product, item.option) * item.qty
                };
            });
        },

        add(id, option) {
            const existing = find(keyOf(id, option));
            if (existing) {
                existing.qty = Math.min(existing.qty + 1, MAX_QUANTITY);
            } else {
                items.push({ id, option: option || null, qty: 1 });
            }
            save();
        },

        setQty(key, qty) {
            const item = find(key);
            if (!item) return;
            if (qty <= 0) {
                items = items.filter(i => i !== item);
            } else {
                item.qty = Math.min(qty, MAX_QUANTITY);
            }
            save();
        },

        remove(key) {
            items = items.filter(i => keyOf(i.id, i.option) !== key);
            save();
        },

        clear() {
            items = [];
            save();
        },

        count() {
            return items.reduce((sum, i) => sum + i.qty, 0);
        },

        total() {
            return items.reduce((sum, i) => sum + priceFor(productOf(i.id), i.option) * i.qty, 0);
        },

        onChange(fn) {
            listeners.push(fn);
        }
    };
})();