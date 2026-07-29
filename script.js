// ----- 1. catalogo de productos
const PRODUCTS = [
  { id: 1,  name: "Game Boy Advance SP",     unit: "unidad", price: 45.00,  image:"https://m.media-amazon.com/images/I/41ZYrAnQubL.jpg" , category: "retro",       stock: 12 },
  { id: 2,  name: "Game Boy Color",          unit: "unidad", price: 35.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPbm5KLF7qofK_eKqKPSLbBrdadznZG5K9s70NJyo1Jw&s=10", category: "retro",       stock: 15 },
  { id: 3,  name: "Cartucho Pokémon Rojo Fuego", unit: "unidad", price: 15.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-Xpar-F1Ecf19KNfMcI2CFhlpU2bzOtstZQLprGlV2w&s", category: "retro",   stock: 20 },
  { id: 4,  name: "Cargador Game Boy Advance", unit: "unidad", price: 8.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2l3o7zQ0xiJDfMEbGLJtSr3tN14wxmj80j_w_U9OkTA&s=10" , category: "retro",      stock: 30 },

  { id: 5,  name: "Nintendo Switch OLED",     unit: "unidad", price: 349.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgyaINXcEAxSpe6idP76JrIDIy_l01aTklPCDOehOSig&s", category: "nintendo",   stock: 10 },
  { id: 6,  name: "Nintendo Switch Lite",     unit: "unidad", price: 199.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHNiQqkdXsxpdf0ms9Y99mpWz0_KkOMQRU1LqU047XSA&s=10", category: "nintendo",   stock: 14 },
  { id: 7,  name: "Nintendo DS Lite",         unit: "unidad", price: 60.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrtFxw_tpx7fW_21T18OswZnJq_VAJbUnbLbS3p342Hw&s=10" , category: "nintendo",   stock: 18 },
  { id: 8,  name: "Mario Kart 8 Deluxe",      unit: "unidad", price: 59.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAnltUCShdWNz-pErBuBb2UBjiFrBXnnygA1riy8gq0w&s=10", category: "nintendo",   stock: 22 },

  { id: 9,  name: "PlayStation 5",            unit: "unidad", price: 499.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh32ASgewLHanNSnQvdxxQB-WMWDDqJ0ykRg7QOrgV6g&s=10", category: "playstation", stock: 8  },
  { id: 10, name: "PlayStation 4 Slim",       unit: "unidad", price: 249.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP-3C7-jkrRgsZGCRZ2YV-seEYXjQ8d-TGLqnGYgThFw&s=10  ", category: "playstation", stock: 12 },
  { id: 11, name: "Control DualSense",        unit: "unidad", price: 69.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ2YS23Q4thLYuN2KnzUMssmuAVOqjuJoAKzsLNlCmRA&s=10", category: "playstation", stock: 25 },
  { id: 12, name: "God of War Ragnarök",      unit: "unidad", price: 49.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb6HFhO_dtHr0x2SjVDEbrs_MuRnbkNPwCl4UovQA_EA&s=10", category: "playstation", stock: 20 },

  { id: 13, name: "Xbox Series X",            unit: "unidad", price: 499.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7DoXzbKN7Jay_EcywmqsmCcAuq1RC7TCYuVWID28jVw&s=10", category: "xbox",       stock: 9  },
  { id: 14, name: "Xbox Series S",            unit: "unidad", price: 299.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG-f2VQ2Cyrtrf0qdX006sNE57R2-KpYDRB2jb4iopog&s=10", category: "xbox",       stock: 13 },
  { id: 15, name: "Control Xbox Wireless",    unit: "unidad", price: 59.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmoyRz2QzwTcI4b4xHRsrisc6vYBKqgWlCAT1vaOi1zw&s=10", category: "xbox",       stock: 24 },
  { id: 16, name: "Halo Infinite",            unit: "unidad", price: 49.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWr-EuSAQYyrKu0eEuiXUUzNXiGCXES_BxVIUwpZFkQQ&s=10", category: "xbox",       stock: 18 },

  { id: 17, name: "Control Pro Switch",       unit: "unidad", price: 69.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW36wVLgfhiADoUMf4knKAsZgnhhIKRdrnNMr1sLmGTg&s=10", category: "controles",  stock: 20 },
  { id: 18, name: "Control PS4 DualShock",    unit: "unidad", price: 49.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdd_A6-aka8UZ9GSEK3MH9SEpPkeqmln5bnfmNyrGvDg&s=10", category: "controles",  stock: 22 },
  { id: 19, name: "Control Xbox One",         unit: "unidad", price: 39.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6AhX0uX0GSyE8ZAyxdpaNEjhDHXrMuJTnP6uGCTbNkg&s=10", category: "controles",  stock: 26 },
  { id: 20, name: "Volante para consola",     unit: "unidad", price: 89.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSE95gt-AuFiqbTRdTnpxCV8b2o9AMeOb2wygTFqI4Ng&s=10", category: "controles",  stock: 10 },

  { id: 21, name: "Memory Card 128 GB",       unit: "unidad", price: 19.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5mYOZmiYwft6ap97Q7FLwdwaSrMeknKXKsoQLT8Rj2w&s=10", category: "accesorios", stock: 40 },
  { id: 22, name: "Cable HDMI 2.1",           unit: "unidad", price: 12.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj6RD4plm4BF_SDHQ9IOGxcPwnJ5s2EeN5a-dPFDLq6g&s=10", category: "accesorios", stock: 45 },
  { id: 23, name: "Base de carga dual",       unit: "unidad", price: 25.00,  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyKQ_cXk1Gjm8GlNksomIWSx61TR-IJ9LOZVHmtoWoog&s", category: "accesorios", stock: 28 },
  { id: 24, name: "Funda protectora portátil", unit: "unidad", price: 15.00, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2wdmc8nKfLJzEpYHn1Guuy1hpXGoGcgSQAmWsl4y3sQ&s=10 ", category: "accesorios", stock: 32 },
];

const CATEGORY_LABELS = {
  retro: "Consolas Retro",
  nintendo: "Nintendo",
  playstation: "PlayStation",
  xbox: "Xbox",
  controles: "Controles",
  accesorios: "Accesorios",
};

// ----- 2. ESTADO -----
let currentCategory = "todos";
let currentSearch = "";
let cart = loadCart();

// ----- 3. REFERENCIAS AL DOM -----
const productGrid   = document.getElementById("productGrid");
const emptyState     = document.getElementById("emptyState");
const resultCount    = document.getElementById("resultCount");
const searchInput    = document.getElementById("searchInput");
const categoryRow    = document.getElementById("categoryRow");
const cartCountEl    = document.getElementById("cartCount");
const cartItemsEl    = document.getElementById("cartItems");
const cartEmptyMsg   = document.getElementById("cartEmptyMsg");
const cartSummaryEl  = document.getElementById("cartSummary");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartTotalEl    = document.getElementById("cartTotal");
const clearCartBtn   = document.getElementById("clearCartBtn");
const checkoutBtn    = document.getElementById("checkoutBtn");
const toastBody      = document.getElementById("toastBody");
const addToastEl     = document.getElementById("addToast");
const addToast       = new bootstrap.Toast(addToastEl, { delay: 1600 });

// ----- 4. RENDER DE PRODUCTOS -----
function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    const matchesCategory = currentCategory === "todos" || p.category === currentCategory;
    const matchesSearch = p.name.toLowerCase().includes(currentSearch.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();

  productGrid.innerHTML = "";
  resultCount.textContent = `${filtered.length} producto${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    emptyState.classList.remove("d-none");
  } else {
    emptyState.classList.add("d-none");
  }

  filtered.forEach((p) => {
    const col = document.createElement("div");
    col.className = "col-6 col-md-4 col-lg-3";
    col.innerHTML = `
      <div class="product-card">
        <span class="stock-badge">${p.stock} disp.</span>
        <div class="product-image"> <img src="${p.image}" alt="${p.name}"></div>
        <div class="product-name">${p.name}</div>
        <div class="product-unit">Por ${p.unit}</div>
        <div class="price-tag">${p.price.toFixed(2)}</div>
        <button class="btn add-btn" data-id="${p.id}">
          <i class="bi bi-plus-lg"></i> Agregar
        </button>
      </div>
    `;
    productGrid.appendChild(col);
  });

  // Enlazar botones "Agregar" recién creados
  productGrid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.id)));
  });
}

// ----- 5. BÚSQUEDA -----
searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderProducts();
});

// ----- 6. FILTRO POR CATEGORÍA -----
categoryRow.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;

  categoryRow.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  chip.classList.add("active");
  currentCategory = chip.dataset.category;
  renderProducts();
});

// ----- 7. CARRITO -----
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("pixelplay_cart")) || {};
  } catch {
    return {};
  }
}

function saveCart() {
  localStorage.setItem("pixelplay_cart", JSON.stringify(cart));
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  cart[productId] = (cart[productId] || 0) + 1;
  saveCart();
  renderCart();
  showToast(`${product.name} agregado al carrito`);
}

function changeQty(productId, delta) {
  if (!cart[productId]) return;
  cart[productId] += delta;
  if (cart[productId] <= 0) delete cart[productId];
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  delete cart[productId];
  saveCart();
  renderCart();
}

function renderCart() {
  const entries = Object.entries(cart);
  const totalItems = entries.reduce((sum, [, qty]) => sum + qty, 0);
  cartCountEl.textContent = totalItems;

  cartItemsEl.innerHTML = "";

  if (entries.length === 0) {
    cartEmptyMsg.classList.remove("d-none");
    cartSummaryEl.classList.add("d-none");
    return;
  }

  cartEmptyMsg.classList.add("d-none");
  cartSummaryEl.classList.remove("d-none");

  let subtotal = 0;

  entries.forEach(([id, qty]) => {
    const product = PRODUCTS.find((p) => p.id === Number(id));
    if (!product) return;
    const lineTotal = product.price * qty;
    subtotal += lineTotal;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
       <div class="cart-item-image">
          <img src="${product.image}" alt="${product.name}">
      </div>

      <div class="flex-grow-1">
        <div class="cart-item-name">${product.name}</div>
        <div class="cart-item-price">$${lineTotal.toFixed(2)}</div>
        <div class="qty-controls mt-1">
          <button data-action="dec" data-id="${product.id}">−</button>
          <span>${qty}</span>
          <button data-action="inc" data-id="${product.id}">+</button>
        </div>
      </div>
      <button class="remove-item-btn" data-action="remove" data-id="${product.id}">
        <i class="bi bi-trash3"></i>
      </button>
    `;
    cartItemsEl.appendChild(row);
  });

  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  cartTotalEl.textContent = `$${subtotal.toFixed(2)}`;
}

cartItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

  if (action === "inc") changeQty(id, 1);
  if (action === "dec") changeQty(id, -1);
  if (action === "remove") removeFromCart(id);
});

clearCartBtn.addEventListener("click", () => {
  cart = {};
  saveCart();
  renderCart();
});

checkoutBtn.addEventListener("click", () => {
  if (Object.keys(cart).length === 0) return;
  showToast("¡Gracias por tu compra! 🧺");
  cart = {};
  saveCart();
  renderCart();
  bootstrap.Offcanvas.getInstance(document.getElementById("cartPanel"))?.hide();
});

function showToast(message) {
  toastBody.textContent = message;
  addToast.show();
}

// ----- 8. INICIALIZACIÓN -----
renderProducts();
renderCart();