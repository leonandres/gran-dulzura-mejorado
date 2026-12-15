/* Interfaz del sitio: productos, carrito, tema, carrusel y menú. */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Tema claro / oscuro ---------- */

const themeBtn = $('#themeBtn');

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
}

function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch { /* sin almacenamiento */ }
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (systemDark ? 'dark' : 'light'));

    themeBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem('theme', next); } catch { /* sin almacenamiento */ }
    });
}

/* ---------- Menú en pantallas chicas ---------- */

function initMenu() {
    const btn = $('#menuBtn');
    const list = $('#navList');

    const setOpen = open => {
        list.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };

    btn.addEventListener('click', () => setOpen(!list.classList.contains('open')));
    list.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
}

/* ---------- Productos ---------- */

function renderProducts() {
    $('#productGrid').innerHTML = PRODUCTS.map(p => `
        <article class="product" data-id="${p.id}">
            <div class="product-media">
                <img src="${p.image}" alt="${p.alt}" loading="lazy">
            </div>
            <div class="product-body">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                ${p.options ? `
                <label class="field">
                    <span>${p.optionLabel}</span>
                    <select data-option>
                        ${p.options.map(o => `<option value="${optionName(o)}">${optionName(o)}</option>`).join('')}
                    </select>
                </label>` : ''}
                <div class="product-foot">
                    <p class="price"><span data-price>${formatPrice(priceFor(p, p.options ? optionName(p.options[0]) : null))}</span> <small>${p.unit}</small></p>
                    <button class="btn btn-primary" type="button" data-add="${p.id}">Agregar</button>
                </div>
            </div>
        </article>
    `).join('');

    // Al cambiar la opción, se actualiza el precio de la tarjeta
    $('#productGrid').addEventListener('change', e => {
        const select = e.target.closest('[data-option]');
        if (!select) return;
        const card = select.closest('.product');
        $('[data-price]', card).textContent = formatPrice(priceFor(Cart.productOf(card.dataset.id), select.value));
    });

    $('#productGrid').addEventListener('click', e => {
        const btn = e.target.closest('[data-add]');
        if (!btn) return;
        const card = btn.closest('.product');
        const select = $('[data-option]', card);
        const product = Cart.productOf(btn.dataset.add);
        const option = select ? select.value : null;

        Cart.add(product.id, option);
        showToast(`${product.name}${option ? ` (${option})` : ''} se sumó a tu pedido`);
        bumpCartButton();
        burst(btn);
    });
}

/* ---------- Aviso (toast) ---------- */

let toastTimer;
function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* Corazones y puntitos que salen del botón al agregar */
function burst(el) {
    if (prefersReducedMotion) return;
    const r = el.getBoundingClientRect();
    const colors = ['var(--pink-strong)', 'var(--accent)', 'var(--brand)', 'var(--hero-bg)'];
    for (let i = 0; i < 14; i++) {
        const p = document.createElement('span');
        p.className = 'confetti' + (i % 3 === 0 ? ' heart' : '');
        p.textContent = i % 3 === 0 ? '♥' : '';
        p.style.left = `${r.left + r.width / 2}px`;
        p.style.top = `${r.top + r.height / 2}px`;
        p.style.background = colors[i % 4];
        p.style.color = colors[i % 4];
        document.body.appendChild(p);
        const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
        const dist = 50 + Math.random() * 50;
        p.animate([
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
            { transform: `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist - 24}px)) scale(0.6) rotate(${Math.random() * 180}deg)`, opacity: 0 }
        ], { duration: 750, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => p.remove();
    }
}

function bumpCartButton() {
    if (prefersReducedMotion) return;
    const btn = $('#cartBtn');
    btn.classList.remove('bump');
    void btn.offsetWidth; // reinicia la animación
    btn.classList.add('bump');
}

/* ---------- Panel del carrito ---------- */

const drawer = $('#cartDrawer');
const overlay = $('#overlay');
const cartBtn = $('#cartBtn');

function openCart() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
    document.body.classList.add('no-scroll');
    cartBtn.setAttribute('aria-expanded', 'true');
    $('#cartClose').focus();
}

function closeCart() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
    document.body.classList.remove('no-scroll');
    cartBtn.setAttribute('aria-expanded', 'false');
    cartBtn.focus();
}

function renderCart() {
    const lines = Cart.lines();
    const count = Cart.count();

    const badge = $('#cartCount');
    badge.textContent = count;
    badge.setAttribute('aria-label', `${count} ${count === 1 ? 'producto' : 'productos'}`);
    badge.classList.toggle('has-items', count > 0);

    $('#cartTotal').textContent = formatPrice(Cart.total());
    $('#checkoutForm').classList.toggle('is-empty', lines.length === 0);

    const body = $('#cartBody');
    if (lines.length === 0) {
        body.innerHTML = `
            <div class="cart-empty">
                <p>Todavía no agregaste nada a tu pedido.</p>
                <button class="btn btn-primary" type="button" data-go-products>Ver productos</button>
            </div>`;
        return;
    }

    body.innerHTML = `<ul class="cart-list">${lines.map(line => `
        <li class="cart-item">
            <img src="${line.product.image}" alt="" width="64" height="64">
            <div class="cart-item-info">
                <h3>${line.product.name}</h3>
                ${line.option ? `<p class="cart-item-option">${line.option}</p>` : ''}
                <p class="cart-item-price">${formatPrice(line.subtotal)}</p>
            </div>
            <div class="qty" role="group" aria-label="Cantidad de ${line.product.name}">
                <button type="button" data-action="dec" data-key="${line.key}" aria-label="Quitar una unidad">−</button>
                <span>${line.qty}</span>
                <button type="button" data-action="inc" data-key="${line.key}" aria-label="Sumar una unidad">+</button>
            </div>
            <button class="remove" type="button" data-action="remove" data-key="${line.key}" aria-label="Quitar ${line.product.name} del pedido">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
        </li>`).join('')}</ul>`;
}

/* ---------- Reglas de fecha y entrega ---------- */

const toISO = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const formatDate = iso => iso.split('-').reverse().join('/');
const daysLabel = n => (n === 1 ? '1 día' : `${n} días`);

// Anticipación del pedido: la mayor entre sus productos (cada uno puede tener su leadDays)
function leadDays() {
    const lines = Cart.lines();
    if (lines.length === 0) return ORDER_RULES.minDaysAhead;
    return Math.max(...lines.map(l => (Number.isFinite(l.product.leadDays) ? l.product.leadDays : ORDER_RULES.minDaysAhead)));
}

function earliestDate() {
    const d = new Date();
    d.setDate(d.getDate() + leadDays());
    return toISO(d);
}

// Devuelve el motivo por el que una fecha no se puede, o '' si está bien
function dateProblem(iso) {
    if (!iso) return '';
    if (iso < earliestDate()) {
        return `Este pedido necesita ${daysLabel(leadDays())} de anticipación. Elegí desde el ${formatDate(earliestDate())}.`;
    }
    if (ORDER_RULES.closedDates.includes(iso)) return 'Ese día no tomamos pedidos. Elegí otra fecha.';
    const [y, m, d] = iso.split('-').map(Number);
    if (ORDER_RULES.closedWeekdays.includes(new Date(y, m - 1, d).getDay())) {
        return 'Ese día de la semana no tomamos pedidos. Elegí otra fecha.';
    }
    return '';
}

function updateDateHint() {
    const hint = $('#dateHint');
    const problem = dateProblem($('#customerDate').value);
    const n = leadDays();
    hint.textContent = problem || (n > 0 ? `Este pedido necesita ${daysLabel(n)} de anticipación.` : '');
    hint.classList.toggle('is-error', Boolean(problem));
}

// Se recalcula cada vez que cambia el pedido, porque la anticipación depende de los productos
function refreshDate() {
    $('#customerDate').min = earliestDate();
    updateDateHint();
}

function updateDelivery() {
    $('#addressField').hidden = $('input[name="delivery"]:checked').value !== 'delivery';
}

function initCart() {
    cartBtn.addEventListener('click', openCart);
    $$('[data-open-cart]').forEach(el => el.addEventListener('click', openCart));
    $('#cartClose').addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) closeCart();
    });

    $('#cartBody').addEventListener('click', e => {
        if (e.target.closest('[data-go-products]')) {
            closeCart();
            location.hash = '#productos';
            return;
        }
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const line = Cart.lines().find(l => l.key === btn.dataset.key);
        if (!line) return;
        if (btn.dataset.action === 'inc') Cart.setQty(line.key, line.qty + 1);
        if (btn.dataset.action === 'dec') Cart.setQty(line.key, line.qty - 1);
        if (btn.dataset.action === 'remove') Cart.remove(line.key);
    });

    $('#clearCart').addEventListener('click', () => {
        Cart.clear();
    });

    // Fecha mínima según la anticipación, y entrega (retiro o envío)
    $('#customerDate').addEventListener('change', updateDateHint);
    Cart.onChange(refreshDate);
    refreshDate();
    $$('input[name="delivery"]').forEach(r => r.addEventListener('change', updateDelivery));

    // El aviso de error desaparece apenas la persona corrige algo
    $('#checkoutForm').addEventListener('input', () => { $('#formError').hidden = true; });
    $('#checkoutForm').addEventListener('submit', sendOrder);
    Cart.onChange(renderCart);
    renderCart();
}

/* ---------- Enviar pedido por WhatsApp ---------- */

function buildOrderMessage({ name, date, delivery, address, notes }) {
    const rows = Cart.lines().map(line => {
        const detail = line.option ? ` (${line.option})` : '';
        return `• ${line.qty} × ${line.product.name}${detail} — ${formatPrice(line.subtotal)}`;
    });

    const parts = [
        `¡Hola, Gaby! Soy ${name} y quiero hacer este pedido:`,
        '',
        ...rows,
        '',
        `Total: ${formatPrice(Cart.total())}`
    ];

    if (date) {
        const [y, m, d] = date.split('-');
        parts.push(`Para el día: ${d}/${m}/${y}`);
    }
    parts.push(delivery === 'delivery' ? `Entrega: envío a domicilio (${address})` : 'Entrega: retiro');
    if (notes) parts.push(`Aclaraciones: ${notes}`);

    parts.push('', '¡Gracias!');
    return parts.join('\n');
}

function sendOrder(e) {
    e.preventDefault();
    const error = $('#formError');
    const name = $('#customerName').value.trim();

    if (Cart.count() === 0) return;

    if (!name) {
        error.textContent = 'Escribí tu nombre para poder enviar el pedido.';
        error.hidden = false;
        $('#customerName').focus();
        return;
    }

    const date = $('#customerDate').value;
    const problem = dateProblem(date);
    if (problem) {
        error.textContent = problem;
        error.hidden = false;
        $('#customerDate').focus();
        return;
    }

    const delivery = $('input[name="delivery"]:checked').value;
    const address = $('#customerAddress').value.trim();
    if (delivery === 'delivery' && !address) {
        error.textContent = 'Escribí la dirección para poder coordinar el envío.';
        error.hidden = false;
        $('#customerAddress').focus();
        return;
    }
    error.hidden = true;

    const message = buildOrderMessage({
        name,
        date,
        delivery,
        address,
        notes: $('#customerNotes').value.trim()
    });
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener');
}

/* ---------- Carrusel ---------- */

function initCarousel() {
    const track = $('#carouselTrack');
    const dotsBox = $('#carouselDots');
    const root = $('#carousel');
    let index = 0;
    let timer = null;

    track.innerHTML = GALLERY.map((photo, i) => `
        <figure class="slide" aria-roledescription="diapositiva" aria-label="${i + 1} de ${GALLERY.length}">
            <img src="${photo.src}" alt="${photo.alt}" loading="${i === 0 ? 'eager' : 'lazy'}">
        </figure>`).join('');

    dotsBox.innerHTML = GALLERY.map((_, i) =>
        `<button type="button" data-slide="${i}" aria-label="Ir a la foto ${i + 1}"></button>`).join('');

    const dots = $$('button', dotsBox);

    function show(i) {
        index = (i + GALLERY.length) % GALLERY.length;
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((dot, n) => dot.setAttribute('aria-current', String(n === index)));
    }
    function start() {
        if (prefersReducedMotion || timer) return;
        timer = setInterval(() => show(index + 1), 5000);
    }
    function stop() {
        clearInterval(timer);
        timer = null;
    }
    $('#carouselPrev').addEventListener('click', () => show(index - 1));
    $('#carouselNext').addEventListener('click', () => show(index + 1));
    dotsBox.addEventListener('click', e => {
        const dot = e.target.closest('[data-slide]');
        if (dot) show(Number(dot.dataset.slide));
    });
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);
    show(0);
    start();
}

/* ---------- Inicio ---------- */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMenu();
    renderProducts();
    initCart();
    initCarousel();
    $('#year').textContent = new Date().getFullYear();
});