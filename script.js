/* =========================================================
   PROCESSOR PRO - TO'LIQ DINAMIK INTERNET-DO'KON MANTIG'I
   ========================================================= */

// 1. 30 TA PROTSESSOR MAHSULOTI (ALOHIDA OBYEKTLAR SIFATIDA)
const processorsData = [
    // --- INTEL CORE (10 ta) ---
    {
        id: 1,
        name: "Intel Core i9-14900KS",
        brand: "Intel",
        category: "Intel Core",
        price: 8950000,
        rating: 4.9,
        description: "Eng yuqori chastotali flagman geyming va ekstremal ish stansiyalari protsessori.",
        cores: "24 (8P + 16E)",
        threads: "32",
        baseClock: "3.2 GHz",
        boostClock: "6.2 GHz",
        socket: "LGA 1700",
        cache: "36 MB Intel Smart Cache",
        tdp: "150W (253W Max)"
    },
    {
        id: 2,
        name: "Intel Core i9-14900K",
        brand: "Intel",
        category: "Intel Core",
        price: 7450000,
        rating: 4.9,
        description: "4K geyming, video montaj va og'ir render jarayonlari uchun murosasiz quvvat.",
        cores: "24 (8P + 16E)",
        threads: "32",
        baseClock: "3.2 GHz",
        boostClock: "6.0 GHz",
        socket: "LGA 1700",
        cache: "36 MB Intel Smart Cache",
        tdp: "125W (253W Max)"
    },
    {
        id: 3,
        name: "Intel Core i9-13900K",
        brand: "Intel",
        category: "Intel Core",
        price: 6500000,
        rating: 4.8,
        description: "13-avlod flagmani, ko'p oqimli dasturlar va professional kontent yaratish uchun.",
        cores: "24 (8P + 16E)",
        threads: "32",
        baseClock: "3.0 GHz",
        boostClock: "5.8 GHz",
        socket: "LGA 1700",
        cache: "36 MB Intel Smart Cache",
        tdp: "125W"
    },
    {
        id: 4,
        name: "Intel Core i7-14700K",
        brand: "Intel",
        category: "Intel Core",
        price: 5350000,
        rating: 4.9,
        description: "20 yadroli kuchaytirilgan arxitektura — striming va o'yinlar uchun eng yaxshi tanlov.",
        cores: "20 (8P + 12E)",
        threads: "28",
        baseClock: "3.4 GHz",
        boostClock: "5.6 GHz",
        socket: "LGA 1700",
        cache: "33 MB Intel Smart Cache",
        tdp: "125W"
    },
    {
        id: 5,
        name: "Intel Core i7-14700F",
        brand: "Intel",
        category: "Intel Core",
        price: 4850000,
        rating: 4.7,
        description: "Diskret videokartali tizimlar uchun mo'ljallangan yuqori unumdor Intel Core i7.",
        cores: "20 (8P + 12E)",
        threads: "28",
        baseClock: "2.1 GHz",
        boostClock: "5.4 GHz",
        socket: "LGA 1700",
        cache: "33 MB Intel Smart Cache",
        tdp: "65W"
    },
    {
        id: 6,
        name: "Intel Core i7-13700K",
        brand: "Intel",
        category: "Intel Core",
        price: 4600000,
        rating: 4.8,
        description: "Yuqori takt chastotasi va barqaror ish haroratiga ega universal protsessor.",
        cores: "16 (8P + 8E)",
        threads: "24",
        baseClock: "3.4 GHz",
        boostClock: "5.4 GHz",
        socket: "LGA 1700",
        cache: "30 MB Intel Smart Cache",
        tdp: "125W"
    },
    {
        id: 7,
        name: "Intel Core i5-14600K",
        brand: "Intel",
        category: "Intel Core",
        price: 3950000,
        rating: 4.9,
        description: "Narx va unumdorlik nisbati bo'yicha geymerlar orasida eng ommabop model.",
        cores: "14 (6P + 8E)",
        threads: "20",
        baseClock: "3.5 GHz",
        boostClock: "5.3 GHz",
        socket: "LGA 1700",
        cache: "24 MB Intel Smart Cache",
        tdp: "125W"
    },
    {
        id: 8,
        name: "Intel Core i5-13400F",
        brand: "Intel",
        category: "Intel Core",
        price: 2450000,
        rating: 4.7,
        description: "O'rta byudjetli geyming kompyuterlar uchun tejamkor va tezkor 10 yadroli chip.",
        cores: "10 (6P + 4E)",
        threads: "16",
        baseClock: "2.5 GHz",
        boostClock: "4.6 GHz",
        socket: "LGA 1700",
        cache: "20 MB Intel Smart Cache",
        tdp: "65W"
    },
    {
        id: 9,
        name: "Intel Core i3-14100F",
        brand: "Intel",
        category: "Intel Core",
        price: 1490000,
        rating: 4.6,
        description: "Ofis ishlari, o'qish va boshlang'ich darajadagi o'yinlar uchun ideal yechim.",
        cores: "4 (4P + 0E)",
        threads: "8",
        baseClock: "3.5 GHz",
        boostClock: "4.7 GHz",
        socket: "LGA 1700",
        cache: "12 MB Intel Smart Cache",
        tdp: "58W"
    },
    {
        id: 10,
        name: "Intel Core i3-12100F",
        brand: "Intel",
        category: "Intel Core",
        price: 1180000,
        rating: 4.6,
        description: "Eng hamyonbop va ishonchli 4 yadroli zamonaviy protsessor.",
        cores: "4 (4P + 0E)",
        threads: "8",
        baseClock: "3.3 GHz",
        boostClock: "4.3 GHz",
        socket: "LGA 1700",
        cache: "12 MB Intel Smart Cache",
        tdp: "58W"
    },

    // --- AMD RYZEN (10 ta) ---
    {
        id: 11,
        name: "AMD Ryzen 9 7950X3D",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 8200000,
        rating: 5.0,
        description: "3D V-Cache texnologiyasi bilan jihozlangan dunyodagi eng kuchli geyming va ish protsessori.",
        cores: "16",
        threads: "32",
        baseClock: "4.2 GHz",
        boostClock: "5.7 GHz",
        socket: "AM5",
        cache: "144 MB (L2+L3)",
        tdp: "120W"
    },
    {
        id: 12,
        name: "AMD Ryzen 9 7950X",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 6950000,
        rating: 4.9,
        description: "Zen 4 arxitekturasi asosidagi 16 yadroli professional render va dasturlash flagmani.",
        cores: "16",
        threads: "32",
        baseClock: "4.5 GHz",
        boostClock: "5.7 GHz",
        socket: "AM5",
        cache: "80 MB",
        tdp: "170W"
    },
    {
        id: 13,
        name: "AMD Ryzen 9 7900X",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 5600000,
        rating: 4.8,
        description: "12 ta yuqori chastotali yadro bilan ko'p vazifali rejimlarni osonlikcha bajaradi.",
        cores: "12",
        threads: "24",
        baseClock: "4.7 GHz",
        boostClock: "5.6 GHz",
        socket: "AM5",
        cache: "76 MB",
        tdp: "170W"
    },
    {
        id: 14,
        name: "AMD Ryzen 7 7800X3D",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 5250000,
        rating: 5.0,
        description: "Kibersport va maksimal FPS izlayotgan geymerlar uchun mutlaq qirol.",
        cores: "8",
        threads: "16",
        baseClock: "4.2 GHz",
        boostClock: "5.0 GHz",
        socket: "AM5",
        cache: "104 MB (3D V-Cache)",
        tdp: "120W"
    },
    {
        id: 15,
        name: "AMD Ryzen 7 7700X",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 4100000,
        rating: 4.8,
        description: "AM5 platformasida DDR5 va PCIe 5.0 tezligini to'liq ochib beruvchi 8 yadroli chip.",
        cores: "8",
        threads: "16",
        baseClock: "4.5 GHz",
        boostClock: "5.4 GHz",
        socket: "AM5",
        cache: "40 MB",
        tdp: "105W"
    },
    {
        id: 16,
        name: "AMD Ryzen 7 5800X3D",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 3850000,
        rating: 4.9,
        description: "AM4 platformasi egalari uchun afsonaviy 3D keshli geyming protsessori.",
        cores: "8",
        threads: "16",
        baseClock: "3.4 GHz",
        boostClock: "4.5 GHz",
        socket: "AM4",
        cache: "100 MB",
        tdp: "105W"
    },
    {
        id: 17,
        name: "AMD Ryzen 5 7600X",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 2950000,
        rating: 4.7,
        description: "Yangi avlod AM5 tizimini yig'ish uchun eng optimal va tezkor 6 yadroli protsessor.",
        cores: "6",
        threads: "12",
        baseClock: "4.7 GHz",
        boostClock: "5.3 GHz",
        socket: "AM5",
        cache: "38 MB",
        tdp: "105W"
    },
    {
        id: 18,
        name: "AMD Ryzen 5 5600X",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 1890000,
        rating: 4.8,
        description: "Vaqt sinovidan o'tgan, kam energiya sarflaydigan va o'yinlarda yuqori natija beruvchi chip.",
        cores: "6",
        threads: "12",
        baseClock: "3.7 GHz",
        boostClock: "4.6 GHz",
        socket: "AM4",
        cache: "35 MB",
        tdp: "65W"
    },
    {
        id: 19,
        name: "AMD Ryzen 3 4100",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 1050000,
        rating: 4.5,
        description: "Kundalik vazifalar va byudjet kompyuterlar uchun ishonchli 4 yadroli protsessor.",
        cores: "4",
        threads: "8",
        baseClock: "3.8 GHz",
        boostClock: "4.0 GHz",
        socket: "AM4",
        cache: "6 MB",
        tdp: "65W"
    },
    {
        id: 20,
        name: "AMD Ryzen 3 3200G",
        brand: "AMD",
        category: "AMD Ryzen",
        price: 1120000,
        rating: 4.6,
        description: "Ichki Radeon Vega 8 grafik yadrosiga ega bo'lgan alohida videokartasiz ishlovchi chip.",
        cores: "4",
        threads: "4",
        baseClock: "3.6 GHz",
        boostClock: "4.0 GHz",
        socket: "AM4",
        cache: "6 MB",
        tdp: "65W"
    },

    // --- INTEL XEON (5 ta) ---
    {
        id: 21,
        name: "Intel Xeon w9-3495X",
        brand: "Intel",
        category: "Intel Xeon",
        price: 42500000,
        rating: 5.0,
        description: "56 yadroli super-kompyuter va sun'iy intellekt modellarini o'qitish uchun monster protsessor.",
        cores: "56",
        threads: "112",
        baseClock: "1.9 GHz",
        boostClock: "4.8 GHz",
        socket: "LGA 4677",
        cache: "105 MB",
        tdp: "350W"
    },
    {
        id: 22,
        name: "Intel Xeon w7-3465X",
        brand: "Intel",
        category: "Intel Xeon",
        price: 26800000,
        rating: 4.9,
        description: "Kino sanoati, 8K vizual effektlar va muhandislik simulyatsiyalari uchun workstation chipi.",
        cores: "28",
        threads: "56",
        baseClock: "2.5 GHz",
        boostClock: "4.8 GHz",
        socket: "LGA 4677",
        cache: "75 MB",
        tdp: "300W"
    },
    {
        id: 23,
        name: "Intel Xeon Silver 4410Y",
        brand: "Intel",
        category: "Intel Xeon",
        price: 9400000,
        rating: 4.7,
        description: "Korporativ ma'lumotlar markazlari va 24/7 uzluksiz ishlovchi serverlar uchun.",
        cores: "12",
        threads: "24",
        baseClock: "2.0 GHz",
        boostClock: "3.9 GHz",
        socket: "LGA 4677",
        cache: "30 MB",
        tdp: "150W"
    },
    {
        id: 24,
        name: "Intel Xeon Gold 6430",
        brand: "Intel",
        category: "Intel Xeon",
        price: 21500000,
        rating: 4.9,
        description: "Bulutli texnologiyalar va yuqori yuklamali ma'lumotlar bazalari uchun 32 yadroli Xeon Gold.",
        cores: "32",
        threads: "64",
        baseClock: "2.1 GHz",
        boostClock: "3.4 GHz",
        socket: "LGA 4677",
        cache: "60 MB",
        tdp: "270W"
    },
    {
        id: 25,
        name: "Intel Xeon E-2388G",
        brand: "Intel",
        category: "Intel Xeon",
        price: 6200000,
        rating: 4.7,
        description: "Kichik va o'rta biznes serverlari uchun ECC xotirani qo'llab-quvvatlovchi ishonchli chip.",
        cores: "8",
        threads: "16",
        baseClock: "3.2 GHz",
        boostClock: "5.1 GHz",
        socket: "LGA 1200",
        cache: "16 MB",
        tdp: "95W"
    },

    // --- AMD THREADRIPPER (5 ta) ---
    {
        id: 26,
        name: "AMD Ryzen Threadripper PRO 7995WX",
        brand: "AMD",
        category: "AMD Threadripper",
        price: 68000000,
        rating: 5.0,
        description: "96 yadro va 192 oqim! Jahon rekordlarini o'rnatgan mutlaq hisoblash qiroli.",
        cores: "96",
        threads: "192",
        baseClock: "2.5 GHz",
        boostClock: "5.1 GHz",
        socket: "sTR5",
        cache: "384 MB",
        tdp: "350W"
    },
    {
        id: 27,
        name: "AMD Ryzen Threadripper 7980X",
        brand: "AMD",
        category: "AMD Threadripper",
        price: 49500000,
        rating: 5.0,
        description: "64 yadroli HEDT flagmani — murakkab 3D animatsiya va Unreal Engine 5 loyihalari uchun.",
        cores: "64",
        threads: "128",
        baseClock: "3.2 GHz",
        boostClock: "5.1 GHz",
        socket: "sTR5",
        cache: "256 MB",
        tdp: "350W"
    },
    {
        id: 28,
        name: "AMD Ryzen Threadripper 7970X",
        brand: "AMD",
        category: "AMD Threadripper",
        price: 31200000,
        rating: 4.9,
        description: "32 yadroli ekstremal unumdorlik va 4 kanalli DDR5 xotira qo'llab-quvvatlovi.",
        cores: "32",
        threads: "64",
        baseClock: "4.0 GHz",
        boostClock: "5.3 GHz",
        socket: "sTR5",
        cache: "128 MB",
        tdp: "350W"
    },
    {
        id: 29,
        name: "AMD Ryzen Threadripper 7960X",
        brand: "AMD",
        category: "AMD Threadripper",
        price: 19800000,
        rating: 4.8,
        description: "24 yadroli Threadripper — professional studiyalar uchun mukammal kirish nuqtasi.",
        cores: "24",
        threads: "48",
        baseClock: "4.2 GHz",
        boostClock: "5.3 GHz",
        socket: "sTR5",
        cache: "128 MB",
        tdp: "350W"
    },
    {
        id: 30,
        name: "AMD Ryzen Threadripper PRO 5975WX",
        brand: "AMD",
        category: "AMD Threadripper",
        price: 27400000,
        rating: 4.8,
        description: "8 kanalli operativ xotira va 128 ta PCIe 4.0 liniyasiga ega ish stansiyasi protsessori.",
        cores: "32",
        threads: "64",
        baseClock: "3.6 GHz",
        boostClock: "4.5 GHz",
        socket: "sWRX8",
        cache: "128 MB",
        tdp: "280W"
    }
];

// 2. STATE (HOLATLAR) VA LOCALSTORAGE
let cart = JSON.parse(localStorage.getItem("processorPro_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("processorPro_wishlist")) || [];
let currentUser = localStorage.getItem("processorPro_user") || null;

let filterState = {
    brand: "all",       // 'all', 'Intel', 'AMD', 'wishlist'
    category: "all",    // 'all', 'Intel Core', 'AMD Ryzen', 'Intel Xeon', 'AMD Threadripper'
    sort: "default",    // 'default', 'price-asc', 'price-desc', 'rating-desc'
    search: ""
};

// 3. DOM ELEMENTLARI
const productsGrid = document.getElementById("productsGrid");
const visibleCountEl = document.getElementById("visibleCount");
const cartCountEl = document.getElementById("cartCount");
const wishlistCountEl = document.getElementById("wishlistCount");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotalItemsEl = document.getElementById("cartTotalItems");
const cartTotalPriceEl = document.getElementById("cartTotalPrice");

const headerSearchInput = document.getElementById("headerSearchInput");
const catalogSearchInput = document.getElementById("catalogSearchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");

// YORDAMCHI FUNKSIYA: NARXNI FORMATLASH (UZS)
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " UZS";
}

// TOAST BILDIRISHNOMA CHIQARISH
function showToast(message, icon = "fa-circle-check") {
    const toastContainer = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid ${icon} neon-accent"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
        toast.style.transition = "all 0.3s ease";
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

// 4. MAHSULOTLARNI EKRANGA CHIQARISH (RENDER)
function renderProducts() {
    let filtered = [...processorsData];

    // Brand yoki Wishlist bo'yicha filter
    if (filterState.brand === "Intel" || filterState.brand === "AMD") {
        filtered = filtered.filter(item => item.brand === filterState.brand);
    } else if (filterState.brand === "wishlist") {
        filtered = filtered.filter(item => wishlist.includes(item.id));
    }

    // Kategoriya bo'yicha filter
    if (filterState.category !== "all") {
        filtered = filtered.filter(item => item.category === filterState.category);
    }

    // Qidiruv bo'yicha filter
    if (filterState.search.trim() !== "") {
        const q = filterState.search.toLowerCase().trim();
        filtered = filtered.filter(item =>
            item.name.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.socket.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        );
    }

    // Saralash (Sort)
    if (filterState.sort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (filterState.sort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (filterState.sort === "rating-desc") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    visibleCountEl.textContent = filtered.length;
    productsGrid.innerHTML = "";

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div class="glass-card" style="grid-column: 1/-1; text-align: center; padding: 50px 20px;">
                <i class="fa-solid fa-microchip" style="font-size: 3rem; color: var(--text-dim); margin-bottom: 15px;"></i>
                <h3>Hech qanday protsessor topilmadi</h3>
                <p style="color: var(--text-muted); margin-top: 8px;">Qidiruv so'zini o'zgartirib ko'ring yoki filterni tozalang.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(cpu => {
        const isWishlisted = wishlist.includes(cpu.id);
        const isIntel = cpu.brand === "Intel";
        const shortModel = cpu.name.replace("Intel ", "").replace("AMD Ryzen ", "");

        const card = document.createElement("div");
        card.className = "product-card glass-card";
        card.innerHTML = `
            <div>
                <div class="card-top-bar">
                    <span class="brand-pill ${isIntel ? "pill-intel" : "pill-amd"}">${cpu.category}</span>
                    <button class="wishlist-card-btn ${isWishlisted ? "active" : ""}" onclick="toggleWishlist(${cpu.id})" title="Sevimlilarga qo'shish">
                        <i class="${isWishlisted ? "fa-solid" : "fa-regular"} fa-heart"></i>
                    </button>
                </div>

                <div class="product-visual" onclick="openProductModal(${cpu.id})">
                    <div class="cpu-die ${isIntel ? "die-intel" : "die-amd"}">
                        <span class="die-brand">${cpu.brand.toUpperCase()}</span>
                        <span class="die-series">${shortModel}</span>
                        <span class="die-socket">${cpu.socket}</span>
                    </div>
                </div>

                <div class="product-rating">
                    <i class="fa-solid fa-star"></i>
                    <strong>${cpu.rating.toFixed(1)}</strong>
                    <span>(${cpu.cores} Core)</span>
                </div>

                <h3 class="product-title" onclick="openProductModal(${cpu.id})">${cpu.name}</h3>
                <p class="product-desc">${cpu.description}</p>

                <div class="product-specs-mini">
                    <span>Boost: <strong>${cpu.boostClock}</strong></span>
                    <span>Cache: <strong>${cpu.cache.split(" ")[0]} MB</strong></span>
                    <span>TDP: <strong>${cpu.tdp.split(" ")[0]}</strong></span>
                </div>
            </div>

            <div>
                <div class="product-price">${formatPrice(cpu.price)}</div>
                <div class="product-actions">
                    <button class="btn btn-glass btn-sm" onclick="openProductModal(${cpu.id})">
                        <i class="fa-solid fa-circle-info"></i> Batafsil
                    </button>
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${cpu.id})">
                        <i class="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// 5. SAVATCHA (SHOPPING CART) FUNKSIYALARI
function saveCart() {
    localStorage.setItem("processorPro_cart", JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId) {
    const product = processorsData.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    showToast(`${product.name} savatchaga qo'shildi!`);
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    showToast("Mahsulot savatchadan o'chirildi", "fa-trash");
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCountEl.textContent = totalCount;
    cartTotalItemsEl.textContent = `${totalCount} dona`;
    cartTotalPriceEl.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fa-solid fa-cart-arrow-down"></i>
                <h4>Savatchangiz bo'sh</h4>
                <p>Katalogdan o'zingizga yoqqan protsessorni tanlang.</p>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = "";
    cart.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${formatPrice(item.price * item.quantity)}</div>
                <div class="cart-qty-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="O'chirish">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        cartItemsContainer.appendChild(div);
    });
}

// 6. WISHLIST (SEVIMLILAR) FUNKSIYALARI
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    const product = processorsData.find(p => p.id === productId);

    if (index === -1) {
        wishlist.push(productId);
        showToast(`${product.name} sevimlilarga qo'shildi`, "fa-heart");
    } else {
        wishlist.splice(index, 1);
        showToast(`${product.name} sevimlilardan olindi`, "fa-heart-crack");
    }

    localStorage.setItem("processorPro_wishlist", JSON.stringify(wishlist));
    wishlistCountEl.textContent = wishlist.length;
    renderProducts();
}

// 7. PRODUCT DETAILS MODAL (BATAFSIL MA'LUMOT)
function openProductModal(productId) {
    const cpu = processorsData.find(p => p.id === productId);
    if (!cpu) return;

    const isIntel = cpu.brand === "Intel";
    const shortModel = cpu.name.replace("Intel ", "").replace("AMD Ryzen ", "");
    const modalContent = document.getElementById("productModalContent");

    modalContent.innerHTML = `
        <div class="modal-product-grid">
            <div class="modal-cpu-preview">
                <div class="cpu-die ${isIntel ? "die-intel" : "die-amd"}">
                    <span class="die-brand">${cpu.brand.toUpperCase()}</span>
                    <span class="die-series" style="font-size: 1rem;">${shortModel}</span>
                    <span class="die-socket">${cpu.socket}</span>
                </div>
            </div>

            <div>
                <span class="brand-pill ${isIntel ? "pill-intel" : "pill-amd"}">${cpu.category}</span>
                <h2 style="font-family: var(--font-display); font-size: 1.5rem; margin: 10px 0;">${cpu.name}</h2>
                <div class="product-rating" style="margin-bottom: 10px;">
                    <i class="fa-solid fa-star"></i>
                    <strong>${cpu.rating.toFixed(1)}</strong>
                    <span>• Rasmiy 3 yil kafolat</span>
                </div>
                <p style="color: var(--text-muted); font-size: 0.9rem;">${cpu.description}</p>

                <div class="specs-table">
                    <div class="spec-cell">
                        <span>Core soni</span>
                        <strong>${cpu.cores}</strong>
                    </div>
                    <div class="spec-cell">
                        <span>Thread soni</span>
                        <strong>${cpu.threads} oqim</strong>
                    </div>
                    <div class="spec-cell">
                        <span>Base Clock</span>
                        <strong>${cpu.baseClock}</strong>
                    </div>
                    <div class="spec-cell">
                        <span>Boost Clock</span>
                        <strong>${cpu.boostClock}</strong>
                    </div>
                    <div class="spec-cell">
                        <span>Socket</span>
                        <strong>${cpu.socket}</strong>
                    </div>
                    <div class="spec-cell">
                        <span>Cache</span>
                        <strong>${cpu.cache}</strong>
                    </div>
                    <div class="spec-cell" style="grid-column: 1 / -1;">
                        <span>TDP (Issiqlik paketi)</span>
                        <strong>${cpu.tdp}</strong>
                    </div>
                </div>

                <div style="display: flex; align-items: center; justify-content: space-between; gap: 15px; flex-wrap: wrap;">
                    <div class="product-price" style="margin: 0; font-size: 1.35rem;">${formatPrice(cpu.price)}</div>
                    <button class="btn btn-primary" onclick="addToCart(${cpu.id}); closeModal('productModalOverlay');">
                        <i class="fa-solid fa-cart-plus"></i> Savatchaga Qo'shish
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById("productModalOverlay").classList.add("active");
}

function closeModal(overlayId) {
    document.getElementById(overlayId).classList.remove("active");
}

// 8. EVENT LISTENERS VA INTERAKTIVLIK
document.addEventListener("DOMContentLoaded", () => {
    // Dastlabki yuklash
    wishlistCountEl.textContent = wishlist.length;
    updateCartUI();
    renderProducts();

    if (currentUser) {
        document.getElementById("loginBtnText").textContent = currentUser;
    }

    // Brand Filter Tugmalari (All, Intel, AMD, Wishlist)
    document.querySelectorAll(".filter-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            filterState.brand = tab.dataset.brand;
            renderProducts();
        });
    });

    // Header Wishlist Tugmasi
    document.getElementById("wishlistBtn").addEventListener("click", () => {
        document.getElementById("products").scrollIntoView({ behavior: "smooth" });
        document.querySelectorAll(".filter-tab").forEach(t => {
            t.classList.toggle("active", t.dataset.brand === "wishlist");
        });
        filterState.brand = "wishlist";
        renderProducts();
    });

    // Kategoriya Kartochkalari
    document.querySelectorAll(".category-card").forEach(card => {
        card.addEventListener("click", () => {
            document.querySelectorAll(".category-card").forEach(c => c.classList.remove("active-cat"));
            card.classList.add("active-cat");

            const selectedCat = card.dataset.category;
            filterState.category = selectedCat;
            categorySelect.value = selectedCat;
            document.getElementById("products").scrollIntoView({ behavior: "smooth" });
            renderProducts();
        });
    });

    // Footer Kategoriya Havolalari
    document.querySelectorAll("[data-footer-cat]").forEach(link => {
        link.addEventListener("click", () => {
            const cat = link.dataset.footerCat;
            filterState.category = cat;
            categorySelect.value = cat;
            renderProducts();
        });
    });

    // Select Dropdownlar (Kategoriya & Saralash)
    categorySelect.addEventListener("change", (e) => {
        filterState.category = e.target.value;
        document.querySelectorAll(".category-card").forEach(c => {
            c.classList.toggle("active-cat", c.dataset.category === e.target.value);
        });
        renderProducts();
    });

    sortSelect.addEventListener("change", (e) => {
        filterState.sort = e.target.value;
        renderProducts();
    });

    // Qidiruv Inputlari (Header va Katalog sinxron ishlaydi)
    function handleSearch(value) {
        filterState.search = value;
        headerSearchInput.value = value;
        catalogSearchInput.value = value;
        renderProducts();
    }

    headerSearchInput.addEventListener("input", (e) => {
        handleSearch(e.target.value);
        if (window.scrollY < 450 && e.target.value.length > 1) {
            document.getElementById("products").scrollIntoView({ behavior: "smooth" });
        }
    });

    catalogSearchInput.addEventListener("input", (e) => {
        handleSearch(e.target.value);
    });

    // Filterni Tozalash
    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        filterState = { brand: "all", category: "all", sort: "default", search: "" };
        headerSearchInput.value = "";
        catalogSearchInput.value = "";
        categorySelect.value = "all";
        sortSelect.value = "default";

        document.querySelectorAll(".filter-tab").forEach(t => t.classList.toggle("active", t.dataset.brand === "all"));
        document.querySelectorAll(".category-card").forEach(c => c.classList.toggle("active-cat", c.dataset.category === "all"));

        renderProducts();
        showToast("Barcha filtrlar tozalandi", "fa-rotate-left");
    });

    // Savatchani Ochish va Yopish
    const cartDrawer = document.getElementById("cartDrawer");
    const cartOverlay = document.getElementById("cartOverlay");

    document.getElementById("cartBtn").addEventListener("click", () => {
        cartDrawer.classList.add("active");
        cartOverlay.classList.add("active");
    });

    function closeCart() {
        cartDrawer.classList.remove("active");
        cartOverlay.classList.remove("active");
    }

    document.getElementById("closeCartBtn").addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    // Savatchani Tozalash va Checkout
    document.getElementById("clearCartBtn").addEventListener("click", () => {
        if (cart.length === 0) return;
        cart = [];
        saveCart();
        showToast("Savatcha tozalandi", "fa-trash");
    });

    document.getElementById("checkoutBtn").addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Avval savatchaga mahsulot qo'shing!", "fa-circle-exclamation");
            return;
        }
        const total = cartTotalPriceEl.textContent;
        cart = [];
        saveCart();
        closeCart();
        showToast(`Buyurtmangiz qabul qilindi! Jami: ${total}`, "fa-circle-check");
    });

    // Modallarni Yopish
    document.getElementById("closeProductModal").addEventListener("click", () => closeModal("productModalOverlay"));
    document.getElementById("productModalOverlay").addEventListener("click", (e) => {
        if (e.target.id === "productModalOverlay") closeModal("productModalOverlay");
    });

    // Login Modal
    document.getElementById("loginOpenBtn").addEventListener("click", () => {
        document.getElementById("loginModalOverlay").classList.add("active");
    });

    document.getElementById("closeLoginModal").addEventListener("click", () => closeModal("loginModalOverlay"));
    document.getElementById("loginModalOverlay").addEventListener("click", (e) => {
        if (e.target.id === "loginModalOverlay") closeModal("loginModalOverlay");
    });

    document.getElementById("loginForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const emailVal = document.getElementById("loginEmail").value.trim();
        const userName = emailVal.split("@")[0];
        localStorage.setItem("processorPro_user", userName);
        document.getElementById("loginBtnText").textContent = userName;
        closeModal("loginModalOverlay");
        showToast(`Xush kelibsiz, ${userName}!`);
    });

    // Aloqa Formasi
    document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName").value;
        e.target.reset();
        showToast(`Rahmat, ${name}! Xabaringiz yuborildi.`);
    });

    // Mobil Menyu
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navbar = document.getElementById("navbar");

    mobileMenuBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            navbar.classList.remove("active");
        });
    });
});