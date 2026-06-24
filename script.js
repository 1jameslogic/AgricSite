// ============================================
// Pathi's Farm - Main Application Script
// ============================================

// Data Store
const STORE_KEYS = {
    PRODUCTS: 'pathi_products',
    ORDERS: 'pathi_orders',
    SCHEDULE: 'pathi_schedule',
    NOTIFICATION: 'pathi_notification',
    ADMIN_AUTH: 'pathi_admin_auth'
};

// Default products data
const defaultProducts = [
    {
        id: '1',
        name: 'Fresh Tomatoes',
        category: 'vegetables',
        price: '$3.50',
        status: 'available',
        description: 'Plump, juicy tomatoes ripened under the warm sun. Perfect for salads, sauces, and sandwiches. Grown without any pesticides.',
        delivery: 'Available for immediate delivery. Same-day pickup available for orders placed before 10 AM.',
        quantity: '45 baskets',
        image: 'http://static.photos/agriculture/320x240/10'
    },
    {
        id: '2',
        name: 'Green Cabbages',
        category: 'greens',
        price: '$2.00',
        status: 'available',
        description: 'Crisp, firm cabbages with tightly packed leaves. Ideal for coleslaw, stews, and traditional dishes.',
        delivery: 'Delivery within 1-2 days. Farm pickup available this Saturday.',
        quantity: '30 heads',
        image: 'http://static.photos/agriculture/320x240/15'
    },
    {
        id: '3',
        name: 'Sweet Potatoes',
        category: 'tubers',
        price: '$4.00',
        status: 'available',
        description: 'Naturally sweet and creamy sweet potatoes, freshly dug from the soil. Great for roasting, mashing, or baking.',
        delivery: 'Available for delivery starting next Monday. Pre-order now to secure yours!',
        quantity: '25 sacks',
        image: 'http://static.photos/agriculture/320x240/20'
    },
    {
        id: '4',
        name: 'Fresh Spinach',
        category: 'greens',
        price: '$2.50',
        status: 'preorder',
        description: 'Tender, dark green spinach leaves packed with iron and nutrients. Perfect for salads, smoothies, and cooking.',
        delivery: 'Pre-order now! Pathi will harvest on her next farm visit. Delivery expected 2 days after harvest.',
        quantity: '20 bundles',
        image: 'http://static.photos/agriculture/320x240/25'
    },
    {
        id: '5',
        name: 'Red Onions',
        category: 'vegetables',
        price: '$2.00',
        status: 'available',
        description: 'Pungent and flavorful red onions, great for cooking, salads, and pickling. Farm-fresh and firm.',
        delivery: 'Immediate delivery available. Bulk orders get priority delivery.',
        quantity: '40 bags',
        image: 'http://static.photos/agriculture/320x240/30'
    },
    {
        id: '6',
        name: 'Green Beans',
        category: 'vegetables',
        price: '$3.00',
        status: 'preorder',
        description: 'Crisp, tender green beans hand-picked at peak freshness. Wonderful for stir-fries, steaming, or casseroles.',
        delivery: 'Pre-order for next farm visit. Expected availability in 5 days.',
        quantity: '15 baskets',
        image: 'http://static.photos/agriculture/320x240/35'
    },
    {
        id: '7',
        name: 'Carrots',
        category: 'vegetables',
        price: '$2.50',
        status: 'available',
        description: 'Sweet, crunchy carrots freshly pulled from the ground. Rich in beta-carotene and perfect for juicing, cooking, or snacking.',
        delivery: 'Available now. Delivery within 24 hours for local orders.',
        quantity: '35 bundles',
        image: 'http://static.photos/agriculture/320x240/40'
    },
    {
        id: '8',
        name: 'Fresh Maize',
        category: 'vegetables',
        price: '$1.50',
        status: 'available',
        description: 'Sweet, milky corn on the cob, harvested at the perfect stage. Boil, roast, or grill for a delicious treat.',
        delivery: 'Same-day delivery available. Best enjoyed fresh!',
        quantity: '50 ears',
        image: 'http://static.photos/agriculture/320x240/45'
    },
    {
        id: '9',
        name: 'Bell Peppers',
        category: 'vegetables',
        price: '$3.00',
        status: 'preorder',
        description: 'Vibrant, crunchy bell peppers in mixed colors. Sweet flavor perfect for salads, stuffing, and stir-fries.',
        delivery: 'Pre-order now! Pathi will bring these from her next farm visit. Delivery in 5-7 days.',
        quantity: '20 baskets',
        image: 'http://static.photos/agriculture/320x240/50'
    },
    {
        id: '10',
        name: 'Butternut Squash',
        category: 'vegetables',
        price: '$3.50',
        status: 'available',
        description: 'Sweet, nutty butternut squash with smooth, orange flesh. Perfect for soups, roasting, and baking.',
        delivery: 'In stock now. Delivery within 1-2 business days.',
        quantity: '18 pieces',
        image: 'http://static.photos/agriculture/320x240/55'
    },
    {
        id: '11',
        name: 'Fresh Herbs Bundle',
        category: 'herbs',
        price: '$1.50',
        status: 'available',
        description: 'A mixed bundle of fresh herbs including cilantro, basil, and parsley. Hand-picked and wonderfully aromatic.',
        delivery: 'Immediate delivery. Best used within 3 days of delivery.',
        quantity: '30 bundles',
        image: 'http://static.photos/agriculture/320x240/60'
    },
    {
        id: '12',
        name: 'Pumpkin',
        category: 'vegetables',
        price: '$4.50',
        status: 'preorder',
        description: 'Large, golden pumpkins with rich, sweet flesh. Great for traditional dishes, soups, and roasting.',
        delivery: 'Pre-order for next harvest. Delivery in approximately 7-10 days.',
        quantity: '10 pieces',
        image: 'http://static.photos/agriculture/320x240/65'
    }
];

// Default schedule data
const defaultSchedule = [
    {
        id: '1',
        date: '2025-01-20',
        deliveryDate: '2025-01-22',
        notes: 'Harvesting tomatoes, cabbages, and spinach. Taking pre-orders now!',
        status: 'upcoming'
    },
    {
        id: '2',
        date: '2025-01-27',
        deliveryDate: '2025-01-29',
        notes: 'Will check on sweet potatoes, green beans, and bell peppers.',
        status: 'upcoming'
    },
    {
        id: '3',
        date: '2025-02-03',
        deliveryDate: '2025-02-05',
        notes: 'General harvest and produce collection. All products available.',
        status: 'upcoming'
    }
];

// ============================================
// Initialization
// ============================================
function initApp() {
    // Load or initialize products
    if (!localStorage.getItem(STORE_KEYS.PRODUCTS)) {
        localStorage.setItem(STORE_KEYS.PRODUCTS, JSON.stringify(defaultProducts));
    }
    if (!localStorage.getItem(STORE_KEYS.ORDERS)) {
        localStorage.setItem(STORE_KEYS.ORDERS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORE_KEYS.SCHEDULE)) {
        localStorage.setItem(STORE_KEYS.SCHEDULE, JSON.stringify(defaultSchedule));
    }

    renderAll();
    checkNotification();
    lucide.createIcons();
}

function renderAll() {
    renderHomeProducts();
    renderAllProducts();
    renderHomeSchedule();
    renderFullSchedule();
    renderAdminProducts();
    renderAdminOrders();
    renderAdminSchedule();
    updateStats();
    updateHeroNextVisit();
}

// ============================================
// Data Access
// ============================================
function getProducts() {
    return JSON.parse(localStorage.getItem(STORE_KEYS.PRODUCTS)) || [];
}

function saveProducts(products) {
    localStorage.setItem(STORE_KEYS.PRODUCTS, JSON.stringify(products));
}

function getOrders() {
    return JSON.parse(localStorage.getItem(STORE_KEYS.ORDERS)) || [];
}

function saveOrders(orders) {
    localStorage.setItem(STORE_KEYS.ORDERS, JSON.stringify(orders));
}

function getSchedule() {
    return JSON.parse(localStorage.getItem(STORE_KEYS.SCHEDULE)) || [];
}

function saveSchedule(schedule) {
    localStorage.setItem(STORE_KEYS.SCHEDULE, JSON.stringify(schedule));
}

function getNotification() {
    return localStorage.getItem(STORE_KEYS.NOTIFICATION) || '';
}

// ============================================
// Navigation
// ============================================
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    document.getElementById(`page-${page}`).classList.remove('hidden');

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    const navLinks = document.querySelectorAll('.nav-link');
    const pageMap = { home: 0, products: 1, schedule: 2, about: 3 };
    if (pageMap[page] !== undefined) {
        navLinks[pageMap[page]]?.classList.add('active');
    }

    // Reset admin if not on admin page
    if (page !== 'admin') {
        // Keep admin logged in but hide dashboard if they navigate away
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderAll();
    setTimeout(() => lucide.createIcons(), 100);
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

// ============================================
// Product Rendering
// ============================================
function getStatusBadge(status) {
    const badges = {
        available: '<span class="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full"><i data-lucide="check-circle" class="w-3 h-3"></i> Available</span>',
        preorder: '<span class="inline-flex items-center gap-1 bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full badge-preorder"><i data-lucide="clock" class="w-3 h-3"></i> Pre-Order</span>',
        soldout: '<span class="inline-flex items-center gap-1 bg-red-100 text-red-600 text-xs font-semibold px-2.5 py-1 rounded-full"><i data-lucide="x-circle" class="w-3 h-3"></i> Sold Out</span>'
    };
    return badges[status] || badges.available;
}

function getCategoryIcon(category) {
    const icons = {
        vegetables: 'carrot',
        fruits: 'apple',
        greens: 'leaf',
        tubers: 'circle-dot',
        herbs: 'flask-round',
        other: 'package'
    };
    return icons[category] || 'package';
}

function createProductCard(product) {
    const statusClass = product.status === 'soldout' ? 'opacity-75 pointer-events-none' : 'cursor-pointer';
    return `
        <div class="product-card bg-white rounded-2xl shadow-md border border-farm-100 overflow-hidden ${statusClass}" onclick="openProductModal('${product.id}')">
            <div class="relative h-40 md:h-48 overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="card-image w-full h-full object-cover">
                <div class="absolute top-3 right-3">
                    ${getStatusBadge(product.status)}
                </div>
                <div class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            <div class="p-4">
                <div class="flex items-start justify-between gap-2 mb-1">
                    <h3 class="font-display font-bold text-farm-800 text-sm md:text-base leading-tight">${product.name}</h3>
                    <span class="text-farm-600 font-bold text-sm whitespace-nowrap">${product.price}</span>
                </div>
                <div class="flex items-center gap-1 text-farm-500 text-xs">
                    <i data-lucide="${getCategoryIcon(product.category)}" class="w-3 h-3"></i>
                    <span class="capitalize">${product.category}</span>
                </div>
                ${product.status !== 'soldout' ? `
                <button onclick="event.stopPropagation(); openProductModal('${product.id}')" class="mt-3 w-full bg-farm-600 hover:bg-farm-700 text-white text-sm font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-1">
                    <i data-lucide="shopping-basket" class="w-4 h-4"></i> ${product.status === 'preorder' ? 'Pre-Order' : 'Order Now'}
                </button>` : `
                <button disabled class="mt-3 w-full bg-gray-300 text-gray-500 text-sm font-medium py-2 rounded-lg cursor-not-allowed">Sold Out</button>`}
            </div>
        </div>
    `;
}

function renderHomeProducts() {
    const products = getProducts();
    const available = products.filter(p => p.status !== 'soldout').slice(0, 8);
    document.getElementById('homeProducts').innerHTML = available.map(p => createProductCard(p)).join('');
    setTimeout(() => lucide.createIcons(), 50);
}

function renderAllProducts(filter = 'all') {
    const products = getProducts();
    let filtered = products;
    if (filter === 'available') filtered = products.filter(p => p.status === 'available');
    if (filter === 'preorder') filtered = products.filter(p => p.status === 'preorder');

    const container = document.getElementById('allProducts');
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-16">
                <i data-lucide="search-x" class="w-16 h-16 text-farm-300 mx-auto mb-4"></i>
                <h3 class="font-display text-xl font-bold text-farm-800 mb-2">No Products Found</h3>
                <p class="text-farm-600">Check back later for new produce!</p>
            </div>`;
    } else {
        container.innerHTML = filtered.map(p => createProductCard(p)).join('');
    }
    setTimeout(() => lucide.createIcons(), 50);
}

function filterProducts(filter) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderAllProducts(filter);
}

// ============================================
// Product Modal
// ============================================
function openProductModal(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const isPreOrder = product.status === 'preorder';
    const isSoldOut = product.status === 'soldout';

    document.getElementById('modalContent').innerHTML = `
        <div class="relative h-56 md:h-64 overflow-hidden rounded-t-3xl">
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div class="absolute bottom-4 left-6 right-6">
                <div class="flex items-center gap-2 mb-2">
                    ${getStatusBadge(product.status)}
                    <span class="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full capitalize">
                        <i data-lucide="${getCategoryIcon(product.category)}" class="w-3 h-3"></i> ${product.category}
                    </span>
                </div>
                <h2 class="font-display text-2xl font-bold text-white">${product.name}</h2>
            </div>
        </div>
        <div class="p-6">
            <div class="flex items-center justify-between mb-4">
                <span class="text-2xl font-bold text-farm-700">${product.price}</span>
                <span class="text-sm text-farm-600 flex items-center gap-1">
                    <i data-lucide="package" class="w-4 h-4"></i> ${product.quantity} available
                </span>
            </div>

            <div class="mb-4">
                <h4 class="font-semibold text-farm-800 mb-1 flex items-center gap-1">
                    <i data-lucide="info" class="w-4 h-4 text-farm-600"></i> Description
                </h4>
                <p class="text-farm-600 text-sm leading-relaxed">${product.description}</p>
            </div>

            <div class="mb-4 bg-farm-50 rounded-xl p-4 border border-farm-100">
                <h4 class="font-semibold text-farm-800 mb-1 flex items-center gap-1">
                    <i data-lucide="truck" class="w-4 h-4 text-farm-600"></i> Delivery Information
                </h4>
                <p class="text-farm-600 text-sm leading-relaxed">${product.delivery}</p>
            </div>

            ${!isSoldOut ? `
            <div class="border-t border-farm-100 pt-4">
                <h4 class="font-semibold text-farm-800 mb-3 flex items-center gap-1">
                    <i data-lucide="shopping-cart" class="w-4 h-4 text-farm-600"></i> ${isPreOrder ? 'Place Pre-Order' : 'Place Order'}
                </h4>
                <div class="grid grid-cols-1 gap-3">
                    <div>
                        <label class="block text-xs font-medium text-farm-700 mb-1">Your Name *</label>
                        <input type="text" id="orderName" placeholder="Enter your name" class="w-full px-3 py-2 border border-farm-200 rounded-lg text-sm focus:ring-2 focus:ring-farm-500 focus:border-farm-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-farm-700 mb-1">Phone Number *</label>
                        <input type="tel" id="orderPhone" placeholder="Enter your phone number" class="w-full px-3 py-2 border border-farm-200 rounded-lg text-sm focus:ring-2 focus:ring-farm-500 focus:border-farm-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-farm-700 mb-1">Quantity *</label>
                        <input type="number" id="orderQty" min="1" value="1" class="w-full px-3 py-2 border border-farm-200 rounded-lg text-sm focus:ring-2 focus:ring-farm-500 focus:border-farm-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-farm-700 mb-1">Delivery Address *</label>
                        <input type="text" id="orderAddress" placeholder="Enter your delivery address" class="w-full px-3 py-2 border border-farm-200 rounded-lg text-sm focus:ring-2 focus:ring-farm-500 focus:border-farm-500 outline-none">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-farm-700 mb-1">Notes (optional)</label>
                        <input type="text" id="orderNotes" placeholder="Any special instructions?" class="w-full px-3 py-2 border border-farm-200 rounded-lg text-sm focus:ring-2 focus:ring-farm-500 focus:border-farm-500 outline-none">
                    </div>
                </div>
                <button onclick="placeOrder('${product.id}', '${product.status}')" class="mt-4 w-full bg-farm-600 hover:bg-farm-700 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                    <i data-lucide="${isPreOrder ? 'clock' : 'shopping-basket'}" class="w-5 h-5"></i>
                    ${isPreOrder ? 'Submit Pre-Order' : 'Submit Order'}
                </button>
            </div>` : `
            <div class="bg-red-50 rounded-xl p-4 border border-red-100 text-center">
                <i data-lucide="x-circle" class="w-8 h-8 text-red-400 mx-auto mb-2"></i>
                <p class="text-red-600 font-medium">This product is currently sold out.</p>
                <p class="text-red-500 text-sm">Check back later or contact us for restock info.</p>
            </div>`}
        </div>
    `;

    document.getElementById('productModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => lucide.createIcons(), 50);
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
    document.body.style.overflow = '';
}

// ============================================
// Order Placement
// ============================================
function placeOrder(productId, productStatus) {
    const name = document.getElementById('orderName').value.trim();
    const phone = document.getElementById('orderPhone').value.trim();
    const qty = document.getElementById('orderQty').value;
    const address = document.getElementById('orderAddress').value.trim();
    const notes = document.getElementById('orderNotes').value.trim();

    if (!name || !phone || !qty || !address) {
        alert('Please fill in all required fields.');
        return;
    }

    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const order = {
        id: Date.now().toString(),
        productId: product.id,
        productName: product.name,
        productPrice: product.price,
        customerName: name,
        phone: phone,
        quantity: qty,
        address: address,
        notes: notes,
        type: productStatus === 'preorder' ? 'Pre-Order' : 'Order',
        status: 'pending',
        date: new Date().toISOString()
    };

    const orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);

    closeProductModal();
    showToast(`${order.type} placed successfully! We'll contact you soon.`);

    renderAll();
}

function showToast(message) {
    document.getElementById('toastMessage').textContent = message;
    const toast = document.getElementById('orderToast');
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 4000);
}

// ============================================
// Schedule Rendering
// ============================================
function formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function getVisitStatusColor(status) {
    const colors = {
        upcoming: { bg: 'bg-blue-100', text: 'text-blue-700', icon: 'calendar-clock' },
        onthefarm: { bg: 'bg-green-100', text: 'text-green-700', icon: 'tractor' },
        completed: { bg: 'bg-gray-100', text: 'text-gray-600', icon: 'check-circle' }
    };
    return colors[status] || colors.upcoming;
}

function getVisitStatusLabel(status) {
    const labels = {
        upcoming: 'Upcoming',
        onthefarm: 'On the Farm',
        completed: 'Completed'
    };
    return labels[status] || 'Upcoming';
}

function createScheduleCard(visit, isAdmin = false) {
    const status = getVisitStatusColor(visit.status);
    const adminBtns = isAdmin ? `
        <div class="flex gap-2 mt-3 pt-3 border-t border-farm-100">
            <button onclick="editVisit('${visit.id}')" class="text-xs text-farm-600 hover:text-farm-800 font-medium flex items-center gap-1">
                <i data-lucide="pencil" class="w-3 h-3"></i> Edit
            </button>
            <button onclick="deleteVisit('${visit.id}')" class="text-xs text-red-600 hover:text-red-800 font-medium flex items-center gap-1">
                <i data-lucide="trash-2" class="w-3 h-3"></i> Delete
            </button>
        </div>` : '';

    const bgClass = visit.status === 'completed' ? 'bg-gray-50 opacity-75' : (visit.status === 'onthefarm' ? 'bg-green-50 border-green-200' : 'bg-white');

    return `
        <div class="schedule-card ${bgClass} rounded-2xl shadow-md border border-farm-100 p-5">
            <div class="flex items-center justify-between mb-3">
                <span class="inline-flex items-center gap-1 ${status.bg} ${status.text} text-xs font-semibold px-3 py-1 rounded-full">
                    <i data-lucide="${status.icon}" class="w-3 h-3"></i> ${getVisitStatusLabel(visit.status)}
                </span>
            </div>
            <div class="flex items-center gap-3 mb-2">
                <div class="w-10 h-10 bg-farm-100 rounded-full flex items-center justify-center">
                    <i data-lucide="calendar" class="w-5 h-5 text-farm-600"></i>
                </div>
                <div>
                    <p class="font-bold text-farm-800 text-sm">${formatDate(visit.date)}</p>
                    <p class="text-xs text-farm-600">Farm Visit Day</p>
                </div>
            </div>
            <div class="flex items-center gap-3 mb-3">
                <div class="w-10 h-10 bg-earth-100 rounded-full flex items-center justify-center">
                    <i data-lucide="truck" class="w-5 h-5 text-earth-600"></i>
                </div>
                <div>
                    <p class="font-bold text-farm-800 text-sm">${visit.deliveryDate ? formatDate(visit.deliveryDate) : 'TBD'}</p>
                    <p class="text-xs text-farm-600">Expected Delivery</p>
                </div>
            </div>
            ${visit.notes ? `<p class="text-sm text-farm-600 bg-farm-50 rounded-lg p-3 border border-farm-100">${visit.notes}</p>` : ''}
            ${adminBtns}
        </div>
    `;
}

function renderHomeSchedule() {
    const schedule = getSchedule().filter(s => s.status !== 'completed').slice(0, 3);
    const container = document.getElementById('homeSchedule');
    if (schedule.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-8">
                <i data-lucide="calendar-x" class="w-12 h-12 text-farm-500 mx-auto mb-2"></i>
                <p class="text-farm-300">No upcoming visits scheduled yet.</p>
            </div>`;
    } else {
        container.innerHTML = schedule.map(s => createScheduleCard(s)).join('');
    }
    setTimeout(() => lucide.createIcons(), 50);
}

function renderFullSchedule() {
    const schedule = getSchedule();
    const container = document.getElementById('fullSchedule');
    const noSchedule = document.getElementById('noSchedule');

    if (schedule.length === 0) {
        container.innerHTML = '';
        noSchedule.classList.remove('hidden');
    } else {
        noSchedule.classList.add('hidden');
        container.innerHTML = schedule.map(s => createScheduleCard(s)).join('');
    }
    setTimeout(() => lucide.createIcons(), 50);
}

function updateHeroNextVisit() {
    const schedule = getSchedule().filter(s => s.status === 'upcoming');
    const el = document.getElementById('heroNextVisit');
    if (schedule.length > 0) {
        el.textContent = formatDate(schedule[0].date);
    } else {
        el.textContent = 'TBA';
    }
}

function updateStats() {
    const products = getProducts();
    const orders = getOrders();
    const schedule = getSchedule();

    document.getElementById('statProducts').textContent = products.length;
    document.getElementById('statCustomers').textContent = Math.max(orders.length, 42); // Show at least 42 for social proof
    document.getElementById('statVisits').textContent = schedule.filter(s => s.status !== 'completed').length;
}

// ============================================
// Admin - Authentication
// ============================================
function attemptAdminLogin() {
    const password = document.getElementById('adminPassword').value;
    if (password === 'pathi2026') {
        localStorage.setItem(STORE_KEYS.ADMIN_AUTH, 'true');
        document.getElementById('adminLogin').classList.add('hidden');
        document.getElementById('adminDashboard').classList.remove('hidden');
        document.getElementById('loginError').classList.add('hidden');
        renderAll();
        setTimeout(() => lucide.createIcons(), 100);
    } else {
        document.getElementById('loginError').classList.remove('hidden');
        setTimeout(() => lucide.createIcons(), 50);
    }
}

function adminLogout() {
    localStorage.removeItem(STORE_KEYS.ADMIN_AUTH);
    document.getElementById('adminLogin').classList.remove('hidden');
    document.getElementById('adminDashboard').classList.add('hidden');
    document.getElementById('adminPassword').value = '';
}

// Check if already logged in
function checkAdminAuth() {
    if (localStorage.getItem(STORE_KEYS.ADMIN_AUTH)) {
        document.getElementById('adminLogin').classList.add('hidden');
        document.getElementById('adminDashboard').classList.remove('hidden');
    }
}

// ============================================
// Admin - Tabs
// ============================================
function showAdminTab(tab) {
    document.querySelectorAll('.admin-tab-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(`adminTab-${tab}`).classList.remove('hidden');

    document.querySelectorAll('.admin-tab').forEach(btn => {
        btn.classList.remove('active');
        btn.classList.add('bg-farm-100', 'text-farm-700');
        btn.classList.remove('bg-farm-600', 'text-white');
    });
    event.target.classList.add('active');
    event.target.classList.add('bg-farm-600', 'text-white');
    event.target.classList.remove('bg-farm-100', 'text-farm-700');

    renderAll();
    setTimeout(() => lucide.createIcons(), 100);
}

// ============================================
// Admin - Products Management
// ============================================
function saveProduct() {
    const name = document.getElementById('prodName').value.trim();
    const category = document.getElementById('prodCategory').value;
    const price = document.getElementById('prodPrice').value.trim();
    const status = document.getElementById('prodStatus').value;
    const description = document.getElementById('prodDesc').value.trim();
    const delivery = document.getElementById('prodDelivery').value.trim();
    const quantity = document.getElementById('prodQty').value.trim();
    const image = document.getElementById('prodImage').value.trim();
    const editId = document.getElementById('editProdId').value;

    if (!name || !price) {
        alert('Please fill in product name and price.');
        return;
    }

    const products = getProducts();

    if (editId) {
        // Edit existing
        const index = products.findIndex(p => p.id === editId);
        if (index !== -1) {
            products[index] = {
                ...products[index],
                name, category, price, status, description, delivery, quantity,
                image: image || `http://static.photos/agriculture/320x240/${Math.floor(Math.random() * 90) + 10}`
            };
        }
    } else {
        // Add new
        const newProduct = {
            id: Date.now().toString(),
            name, category, price, status, description, delivery, quantity,
            image: image || `http://static.photos/agriculture/320x240/${Math.floor(Math.random() * 90) + 10}`
        };
        products.push(newProduct);
    }

    saveProducts(products);
    resetProductForm();
    renderAll();
    showToast('Product saved successfully!');
}

function editProduct(id) {
    const products = getProducts();
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('prodName').value = product.name;
    document.getElementById('prodCategory').value = product.category;
    document.getElementById('prodPrice').value = product.price;
    document.getElementById('prodStatus').value = product.status;
    document.getElementById('prodDesc').value = product.description;
    document.getElementById('prodDelivery').value = product.delivery;
    document.getElementById('prodQty').value = product.quantity;
    document.getElementById('prodImage').value = product.image;
    document.getElementById('editProdId').value = product.id;
    document.getElementById('productFormTitle').textContent = 'Edit Product';

    // Scroll to form
    document.getElementById('productFormTitle').scrollIntoView({ behavior: 'smooth' });
}

function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const products = getProducts().filter(p => p.id !== id);
    saveProducts(products);
    renderAll();
    showToast('Product deleted.');
}

function resetProductForm() {
    document.getElementById('prodName').value = '';
    document.getElementById('prodCategory').value = 'vegetables';
    document.getElementById('prodPrice').value = '';
    document.getElementById('prodStatus').value = 'available';
    document.getElementById('prodDesc').value = '';
    document.getElementById('prodDelivery').value = '';
    document.getElementById('prodQty').value = '';
    document.getElementById('prodImage').value = '';
    document.getElementById('editProdId').value = '';
    document.getElementById('productFormTitle').textContent = 'Add New Product';
}

function renderAdminProducts() {
    const products = getProducts();
    const container = document.getElementById('adminProductList');
    document.getElementById('prodListCount').textContent = `${products.length} products`;

    if (products.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8 text-farm-600">
                <i data-lucide="package-x" class="w-8 h-8 mx-auto mb-2 text-farm-400"></i>
                <p>No products yet. Add your first product above!</p>
            </div>`;
    } else {
        container.innerHTML = products.map(p => `
            <div class="flex items-center justify-between p-4 hover:bg-farm-50 transition-colors">
                <div class="flex items-center gap-3">
                    <img src="${p.image}" alt="${p.name}" class="w-12 h-12 rounded-lg object-cover">
                    <div>
                        <p class="font-semibold text-farm-800 text-sm">${p.name}</p>
                        <div class="flex items-center gap-2 text-xs">
                            <span class="text-farm-600">${p.price}</span>
                            ${getStatusBadge(p.status)}
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="editProduct('${p.id}')" class="p-2 text-farm-600 hover:bg-farm-100 rounded-lg transition-colors">
                        <i data-lucide="pencil" class="w-4 h-4"></i>
                    </button>
                    <button onclick="deleteProduct('${p.id}')" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
    setTimeout(() => lucide.createIcons(), 50);
}

// ============================================
// Admin - Orders Management
// ============================================
let currentOrderFilter = 'all';

function filterOrders(filter) {
    currentOrderFilter = filter;
    document.querySelectorAll('.order-filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderAdminOrders();
}

function renderAdminOrders() {
    const orders = getOrders();
    let filtered = orders;
    if (currentOrderFilter !== 'all') {
        filtered = orders.filter(o => o.status === currentOrderFilter);
    }

    document.getElementById('orderCount').textContent = orders.filter(o => o.status === 'pending').length;
    const container = document.getElementById('adminOrderList');
    const noOrders = document.getElementById('noOrders');

    if (filtered.length === 0) {
        container.innerHTML = '';
        noOrders.classList.remove('hidden');
    } else {
        noOrders.classList.add('hidden');
        container.innerHTML = filtered.map(o => `
            <div class="p-4 hover:bg-farm-50 transition-colors">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div class="flex items-start gap-3">
                        <div class="w-10 h-10 ${o.type === 'Pre-Order' ? 'bg-amber-100' : 'bg-farm-100'} rounded-full flex items-center justify-center flex-shrink-0">
                            <i data-lucide="${o.type === 'Pre-Order' ? 'clock' : 'shopping-basket'}" class="w-5 h-5 ${o.type === 'Pre-Order' ? 'text-amber-600' : 'text-farm-600'}"></i>
                        </div>
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <p class="font-semibold text-farm-800 text-sm">${o.productName}</p>
                                <span class="text-xs px-2 py-0.5 rounded-full ${o.type === 'Pre-Order' ? 'bg-amber-100 text-amber-700' : 'bg-farm-100 text-farm-700'}">${o.type}</span>
                            </div>
                            <p class="text-xs text-farm-600">${o.customerName} • ${o.quantity}x • ${o.productPrice}</p>
                            <p class="text-xs text-farm-500 mt-1">${o.phone} • ${o.address}</p>
                            ${o.notes ? `<p class="text-xs text-farm-500 italic mt-1">Note: ${o.notes}</p>` : ''}
                            <p class="text-xs text-farm-400 mt-1">${new Date(o.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 md:flex-shrink-0">
                        <select onchange="updateOrderStatus('${o.id}', this.value)" class="text-xs border border-farm-200 rounded-lg px-2 py-1.5 bg-white focus:ring-2 focus:ring-farm-500 outline-none">
                            <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="confirmed" ${o.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                            <option value="delivered" ${o.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                        </select>
                        <button onclick="deleteOrder('${o.id}')" class="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    setTimeout(() => lucide.createIcons(), 50);
}

function updateOrderStatus(orderId, newStatus) {
    const orders = getOrders();
    const index = orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
        orders[index].status = newStatus;
        saveOrders(orders);
        renderAdminOrders();
        showToast(`Order status updated to ${newStatus}.`);
    }
}

function deleteOrder(id) {
    if (!confirm('Delete this order?')) return;
    const orders = getOrders().filter(o => o.id !== id);
    saveOrders(orders);
    renderAll();
    showToast('Order deleted.');
}

// ============================================
// Admin - Schedule Management
// ============================================
function saveVisit() {
    const date = document.getElementById('visitDate').value;
    const deliveryDate = document.getElementById('deliveryDate').value;
    const notes = document.getElementById('visitNotes').value.trim();
    const status = document.getElementById('visitStatus').value;
    const editId = document.getElementById('editVisitId').value;

    if (!date) {
        alert('Please select a visit date.');
        return;
    }

    const schedule = getSchedule();

    if (editId) {
        const index = schedule.findIndex(s => s.id === editId);
        if (index !== -1) {
            schedule[index] = { ...schedule[index], date, deliveryDate, notes, status };
        }
    } else {
        schedule.push({
            id: Date.now().toString(),
            date, deliveryDate, notes, status
        });
    }

    // Sort by date
    schedule.sort((a, b) => new Date(a.date) - new Date(b.date));
    saveSchedule(schedule);
    resetVisitForm();
    renderAll();
    showToast('Farm visit saved!');
}

function editVisit(id) {
    const schedule = getSchedule();
    const visit = schedule.find(s => s.id === id);
    if (!visit) return;

    document.getElementById('visitDate').value = visit.date;
    document.getElementById('deliveryDate').value = visit.deliveryDate || '';
    document.getElementById('visitNotes').value = visit.notes;
    document.getElementById('visitStatus').value = visit.status;
    document.getElementById('editVisitId').value = visit.id;
    document.getElementById('scheduleFormTitle').textContent = 'Edit Farm Visit';

    document.getElementById('scheduleFormTitle').scrollIntoView({ behavior: 'smooth' });
}

function deleteVisit(id) {
    if (!confirm('Delete this scheduled visit?')) return;
    const schedule = getSchedule().filter(s => s.id !== id);
    saveSchedule(schedule);
    renderAll();
    showToast('Visit deleted.');
}

function resetVisitForm() {
    document.getElementById('visitDate').value = '';
    document.getElementById('deliveryDate').value = '';
    document.getElementById('visitNotes').value = '';
    document.getElementById('visitStatus').value = 'upcoming';
    document.getElementById('editVisitId').value = '';
    document.getElementById('scheduleFormTitle').textContent = 'Add Farm Visit';
}

function renderAdminSchedule() {
    const schedule = getSchedule();
    const container = document.getElementById('adminScheduleList');

    if (schedule.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8 text-farm-600">
                <i data-lucide="calendar-x" class="w-8 h-8 mx-auto mb-2 text-farm-400"></i>
                <p>No visits scheduled. Add one above!</p>
            </div>`;
    } else {
        container.innerHTML = schedule.map(s => `
            <div class="flex items-center justify-between p-4 hover:bg-farm-50 transition-colors">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 ${s.status === 'completed' ? 'bg-gray-100' : 'bg-farm-100'} rounded-full flex items-center justify-center">
                        <i data-lucide="calendar" class="w-5 h-5 ${s.status === 'completed' ? 'text-gray-500' : 'text-farm-600'}"></i>
                    </div>
                    <div>
                        <p class="font-semibold text-farm-800 text-sm">${formatDate(s.date)}</p>
                        <div class="flex items-center gap-2 text-xs text-farm-600">
                            <span>Delivery: ${s.deliveryDate ? formatDate(s.deliveryDate) : 'TBD'}</span>
                            ${s.notes ? `<span>• ${s.notes.substring(0, 40)}${s.notes.length > 40 ? '...' : ''}</span>` : ''}
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <span class="inline-flex items-center gap-1 ${getVisitStatusColor(s.status).bg} ${getVisitStatusColor(s.status).text} text-xs font-semibold px-2.5 py-1 rounded-full">
                        ${getVisitStatusLabel(s.status)}
                    </span>
                    <button onclick="editVisit('${s.id}')" class="p-2 text-farm-600 hover:bg-farm-100 rounded-lg transition-colors">
                        <i data-lucide="pencil" class="w-4 h-4"></i>
                    </button>
                    <button onclick="deleteVisit('${s.id}')" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
    setTimeout(() => lucide.createIcons(), 50);
}

// ============================================
// Admin - Notifications
// ============================================
function sendNotification() {
    const message = document.getElementById('notifMessage').value.trim();
    if (!message) {
        alert('Please enter a notification message.');
        return;
    }
    localStorage.setItem(STORE_KEYS.NOTIFICATION, message);
    document.getElementById('notifMessage').value = '';
    checkNotification();
    showToast('Notification sent! Customers will see it on the website.');
}

function clearNotification() {
    localStorage.removeItem(STORE_KEYS.NOTIFICATION);
    checkNotification();
    showToast('Notification cleared.');
}

function checkNotification() {
    const message = getNotification();
    const banner = document.getElementById('notificationBanner');
    const bannerText = document.getElementById('bannerText');

    if (message) {
        bannerText.textContent = message;
        banner.classList.remove('hidden');
    } else {
        banner.classList.add('hidden');
    }
    setTimeout(() => lucide.createIcons(), 50);
}

function closeBanner() {
    document.getElementById('notificationBanner').classList.add('hidden');
}

// ============================================
// Initialize on DOM ready
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    checkAdminAuth();
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});