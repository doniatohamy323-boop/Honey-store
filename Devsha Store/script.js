// ⚠️ غيّري الرقم ده لرقم الواتساب بتاعك بصيغة دولية من غير + (مثال: 201012345678)
const WHATSAPP_NUMBER = "01069669016";

const products = [
  {
    id: 1,
    name: "منديل كتب كتاب تطريز ورد ومودة",
    category: "handkerchiefs",
    categoryLabel: "مناديل كتب كتاب",
    price: 350,
    desc: "منديل أوف وايت بحواف دانتيل وتطريز يدوي بالورد والأسماء والتاريخ.",
    image: "images/mandil-1.jpeg"
  },
  {
    id: 2,
    name: "منديل كتب كتاب لولي وتطريز أنيق",
    category: "handkerchiefs",
    categoryLabel: "مناديل كتب كتاب",
    price: 380,
    desc: "تصميم راقٍ يجمع بين التطريز الناعم وحبات اللولي ودانتيل الأطراف.",
    image: "images/mandil-2.jpeg"
  },
  {
    id: 3,
    name: "برواز بصمة كتب الكتاب فخم",
    category: "fingerprint",
    categoryLabel: "بصمة كتب الكتاب",
    price: 450,
    desc: "لوحة بصمة تذكارية بتفاصيل بارزة وإطار مزين وتنفيذ حسب الأسماء والموعد.",
    image: "images/basma-1.jpeg"
  },
  {
    id: 4,
    name: "برواز بصمة كتب الكتاب بتصميم مميز",
    category: "fingerprint",
    categoryLabel: "بصمة كتب الكتاب",
    price: 470,
    desc: "تصميم رقيق لبصمة كتب الكتاب مع تنسيق الأسماء وتاريخ المناسبة.",
    image: "images/basma-2.jpeg"
  },
  {
    id: 5,
    name: "معلقة حائط مكرمية بوهيمي",
    category: "macrame",
    categoryLabel: "مكرميات",
    price: 420,
    desc: "معلقة مكرمية يدوية بخيوط قطنية وشراشيب وخرز خشبي تضيف لمسة دافية.",
    image: "images/macrame-1.jpeg"
  },
  {
    id: 6,
    name: "معلقة مكرمية بألوان هادئة",
    category: "macrame",
    categoryLabel: "مكرميات",
    price: 440,
    desc: "قطعة مكرمية بتدرجات ألوان ناعمة وتفاصيل متناسقة للديكور والهدايا.",
    image: "images/macrame-2.jpeg"
  },
  {
    id: 7,
    name: "صينية خطوبة مراية ولولي",
    category: "trays",
    categoryLabel: "صواني خطوبة",
    price: 550,
    desc: "صينية خطوبة أنيقة بلمسات لولي وفيونكة وكتابة الأسماء والتاريخ.",
    image: "images/tray-1.jpeg"
  },
  {
    id: 8,
    name: "صينية خطوبة بتفاصيل وردية",
    category: "trays",
    categoryLabel: "صواني خطوبة",
    price: 520,
    desc: "تصميم مميز للخطوبة وكتب الكتاب مع تنسيق ألوان وتفاصيل حسب الطلب.",
    image: "images/tray-2.jpeg"
  }
];

let cart = [];

const productsGrid = document.getElementById("productsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartCount = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function renderProducts(filter = "all") {
  const filtered = filter === "all"
    ? products
    : products.filter(p => p.category === filter);

  productsGrid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-img">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-body">
        <span class="product-tag">${product.categoryLabel}</span>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          <span class="price">${product.price} ج.م</span>
          <button class="add-btn" onclick="addToCart(${product.id})">+ أضيفي للسلة</button>
        </div>
      </div>
    </div>
  `).join("");
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  openCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalCount;
  cartTotalEl.textContent = totalPrice;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="text-align:center; color:#777; margin-top:40px;">السلة فارغة حاليًا</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <div style="font-size:0.85rem; color:#6e6259;">${item.price} ج.م × ${item.qty}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("أضيفي منتج واحد على الأقل للسلة الأول 😊");
    return;
  }

  const name = document.getElementById("customerName").value.trim() || "عميلة جديدة";
  const notes = document.getElementById("customerNotes").value.trim() || "لا يوجد";
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const itemsText = cart
    .map(i => `- ${i.name} (العدد: ${i.qty}) = ${i.price * i.qty} ج.م`)
    .join("\n");

  const message =
    `مرحبًا Honey Store 🍯\n` +
    `طلب جديد من الموقع:\n` +
    `الاسم: ${name}\n\n` +
    `المنتجات:\n${itemsText}\n\n` +
    `الإجمالي: ${total} ج.م\n` +
    `ملاحظات/تفاصيل التطريز: ${notes}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
});

document.getElementById("customOrderForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("customName").value.trim();
  const category = document.getElementById("customCategory").value;
  const couple = document.getElementById("customCouple").value.trim() || "غير محدد";
  const colors = document.getElementById("customColors").value.trim() || "غير محدد";
  const details = document.getElementById("customDetails").value.trim();

  const message =
    `مرحبًا Honey Store 🍯\n` +
    `طلب تصميم خاص (Custom Order):\n` +
    `الاسم: ${name}\n` +
    `القسم: ${category}\n` +
    `الأسماء والتاريخ: ${couple}\n` +
    `الألوان / المقاس: ${colors}\n` +
    `التفاصيل: ${details}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
});

document.getElementById("directWhatsappBtn").addEventListener("click", () => {
  const message = "مرحبًا Honey Store 🍯 حابة أستفسر عن المنتجات المتاحة.";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
});

renderProducts();
updateCartUI();