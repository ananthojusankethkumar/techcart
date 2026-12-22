const products = [
  {
    id: "space-one",
    name: "Soundcore Space One",
    category: "Audio",
    price: 7999,
    originalPrice: 9999,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    description: "Lose yourself in your favourite things. Adaptive noise cancelling, wonderfully soft earcups, and up to 40 hours of listening for wherever the day takes you.",
  },
  {
    id: "pixel-8a",
    name: "Google Pixel 8a",
    category: "Phones",
    price: 39999,
    originalPrice: 42999,
    badge: "Good pick",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80",
    description: "A thoughtful little powerhouse with a brilliant camera, helpful Google AI, and a smooth 120 Hz display. The kind of phone that makes everyday feel easier.",
  },
  {
    id: "mx-keys-mini",
    name: "Logitech MX Keys Mini",
    category: "Accessories",
    price: 8995,
    originalPrice: 9995,
    badge: "Staff favourite",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    description: "A compact, clever keyboard with keys that feel just right. Smart illumination and easy switching make moving between devices a breeze.",
  },
  {
    id: "jbl-flip-6",
    name: "JBL Flip 6",
    category: "Audio",
    price: 9999,
    originalPrice: 11999,
    badge: "Ready to go",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",
    description: "Big, bold sound that comes along for the ride. Waterproof, dustproof, and ready to bring a little soundtrack to wherever you end up.",
  },
  {
    id: "ipad-air",
    name: "iPad Air 11-inch",
    category: "Computers",
    price: 59900,
    originalPrice: 64900,
    badge: "A little magic",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80",
    description: "Your big ideas, in a beautifully portable package. A vivid display and speedy performance make it a joy to work, create, and unwind.",
  },
  {
    id: "instax-mini-12",
    name: "Fujifilm Instax Mini 12",
    category: "Cameras",
    price: 6999,
    originalPrice: 7999,
    badge: "Make a memory",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    description: "Point, shoot, and keep the moment. This delightfully simple instant camera turns the little things into something you can hold on to.",
  },
  {
    id: "echo-dot",
    name: "Amazon Echo Dot (5th Gen)",
    category: "Smart home",
    price: 5499,
    originalPrice: 6499,
    badge: "Home helper",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=900&q=80",
    description: "A small speaker with a lot of helpful in it. Set a timer, play a song, or check the weather — all with a simple ask.",
  },
  {
    id: "buds-pro",
    name: "Nothing Ear (a)",
    category: "Audio",
    price: 7999,
    originalPrice: 9999,
    badge: "Pocket-sized joy",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=80",
    description: "Lovely sound, pocket-sized case, and noise cancelling for when you want a moment to yourself. A little pop of personality for your playlist.",
  },
];

const categories = [
  { name: "Phones", icon: "▯", description: "A smarter sidekick" },
  { name: "Audio", icon: "◖", description: "Find your frequency" },
  { name: "Computers", icon: "▱", description: "Big ideas start here" },
  { name: "Cameras", icon: "◎", description: "Keep the good bits" },
  { name: "Accessories", icon: "⌘", description: "The finishing touches" },
];

const FREE_DELIVERY_THRESHOLD = 2000;
const CART_STORAGE_KEY = "techcart-cart-v1";
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const elements = {
  categories: document.querySelector("#category-list"),
  filters: document.querySelector("#filter-row"),
  grid: document.querySelector("#product-grid"),
  results: document.querySelector("#results-count"),
  empty: document.querySelector("#empty-state"),
  search: document.querySelector("#site-search"),
  searchForm: document.querySelector("#search-form"),
  sort: document.querySelector("#sort-select"),
  cartCount: document.querySelector("#cart-count"),
  cartOverlay: document.querySelector("#cart-overlay"),
  cartItems: document.querySelector("#cart-items"),
  cartEmpty: document.querySelector("#cart-empty"),
  cartSummary: document.querySelector("#cart-summary"),
  cartSubtotal: document.querySelector("#cart-subtotal"),
  cartShipping: document.querySelector("#cart-shipping"),
  cartTotal: document.querySelector("#cart-total"),
  cartTitleCount: document.querySelector("#cart-title-count"),
  shippingNote: document.querySelector("#shipping-note"),
  productModal: document.querySelector("#product-modal"),
  checkoutModal: document.querySelector("#checkout-modal"),
  toast: document.querySelector("#toast"),
};

let activeCategory = "All";
let cart = loadCart();
let toastTimeout;

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "{}");
    if (!savedCart || typeof savedCart !== "object" || Array.isArray(savedCart)) return {};
    return Object.fromEntries(
      Object.entries(savedCart).filter(([id, quantity]) =>
        products.some((product) => product.id === id) &&
        Number.isInteger(quantity) &&
        quantity > 0 &&
        quantity <= 99,
      ),
    );
  } catch (error) {
    console.warn("Could not load the saved TechCart cart.", error);
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Could not save the TechCart cart.", error);
    showToast("Your cart couldn't be saved on this device.");
  }
}

function renderCategories() {
  elements.categories.innerHTML = categories.map((category) => {
    const count = products.filter((product) => product.category === category.name).length;
    return `<button class="category-card" type="button" data-category="${category.name}" aria-label="Shop ${category.name}">
      <span class="category-icon" aria-hidden="true">${category.icon}</span>
      <span class="category-name">${category.name}</span>
      <span class="category-count">${category.description} · ${count} ${count === 1 ? "pick" : "picks"}</span>
    </button>`;
  }).join("");
}

function renderFilters() {
  const names = ["All", ...categories.map((category) => category.name), "Smart home"];
  elements.filters.innerHTML = names.map((name) =>
    `<button class="filter-chip${activeCategory === name ? " active" : ""}" type="button" data-category="${name}" aria-pressed="${activeCategory === name}">${name}</button>`,
  ).join("");
}

function filteredProducts() {
  const query = elements.search.value.trim().toLocaleLowerCase();
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const searchable = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase();
    return matchesCategory && (!query || searchable.includes(query));
  });

  switch (elements.sort.value) {
    case "price-low":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filtered.sort((a, b) => b.price - a.price);
      break;
  }
  return filtered;
}

function renderProducts() {
  const visibleProducts = filteredProducts();
  elements.results.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "good thing" : "good things"}`;
  elements.empty.hidden = visibleProducts.length > 0;
  elements.grid.hidden = visibleProducts.length === 0;
  elements.grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <button class="product-view-button" type="button" data-product="${product.id}" aria-label="View ${product.name} details">
          <img src="${product.image}" alt="" loading="lazy" />
        </button>
        <span class="product-badge">${product.badge}</span>
        <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+</button>
      </div>
      <div class="product-meta">
        <h3 class="product-title" data-product="${product.id}">${product.name}</h3>
      </div>
      <p class="product-category">${product.category}</p>
      <div class="product-price-row"><span class="product-price">${currency.format(product.price)}</span><span class="product-original">${currency.format(product.originalPrice)}</span></div>
    </article>
  `).join("");
}

function renderCart() {
  const entries = Object.entries(cart);
  const itemCount = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const subtotal = entries.reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + (product ? product.price * quantity : 0);
  }, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 99;

  elements.cartCount.textContent = itemCount > 99 ? "99+" : String(itemCount);
  elements.cartTitleCount.textContent = `(${itemCount})`;
  elements.cartEmpty.classList.toggle("visible", itemCount === 0);
  elements.cartSummary.classList.toggle("is-empty", itemCount === 0);
  elements.cartItems.innerHTML = entries.map(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    if (!product) return "";
    return `<article class="cart-item">
      <img src="${product.image}" alt="" />
      <div class="cart-item-info">
        <strong>${product.name}</strong><small>${currency.format(product.price)} each</small>
        <div class="quantity-control" aria-label="Quantity for ${product.name}">
          <button type="button" data-quantity="${id}" data-change="-1" aria-label="Remove one ${product.name}">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${id}" data-change="1" aria-label="Add one ${product.name}">+</button>
        </div>
      </div>
      <span class="cart-item-price">${currency.format(product.price * quantity)}</span>
    </article>`;
  }).join("");

  elements.cartSubtotal.textContent = currency.format(subtotal);
  elements.cartShipping.textContent = delivery === 0 ? "Free" : currency.format(delivery);
  elements.cartTotal.textContent = currency.format(subtotal + delivery);
  if (subtotal === 0) {
    elements.shippingNote.textContent = "";
  } else if (subtotal < FREE_DELIVERY_THRESHOLD) {
    elements.shippingNote.textContent = `You're ${currency.format(FREE_DELIVERY_THRESHOLD - subtotal)} away from free delivery.`;
  } else {
    elements.shippingNote.textContent = "Nice one — delivery is on us.";
  }
}

function setCategory(category) {
  activeCategory = category;
  renderFilters();
  renderProducts();
  if (category !== "All") document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  cart[productId] = Math.min(99, (cart[productId] || 0) + 1);
  saveCart();
  renderCart();
  showToast(`${product.name} added to your cart`);
}

function changeQuantity(productId, amount) {
  if (!cart[productId]) return;
  const nextQuantity = cart[productId] + amount;
  if (nextQuantity <= 0) delete cart[productId];
  else cart[productId] = Math.min(99, nextQuantity);
  saveCart();
  renderCart();
}

function showProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const panel = elements.productModal.querySelector(".product-modal");
  panel.innerHTML = `
    <div class="product-modal-image"><img src="${product.image}" alt="${product.name}" /></div>
    <div class="product-modal-copy">
      <button class="close-button" data-close-product aria-label="Close product details">×</button>
      <span class="eyebrow">${product.category} · ${product.badge}</span>
      <h2>${product.name}</h2>
      <div class="modal-price">${currency.format(product.price)} <del>${currency.format(product.originalPrice)}</del></div>
      <p>${product.description}</p>
      <button class="button button-dark" type="button" data-add="${product.id}">Add to cart <span aria-hidden="true">+</span></button>
      <a class="enquiry-link" href="${whatsappLink(`Hi TechCart, I'm interested in the ${product.name}. Could you tell me more?`)}" target="_blank" rel="noreferrer">Have a question? Ask us on WhatsApp ↗</a>
    </div>`;
  openLayer(elements.productModal);
}

function openLayer(layer) {
  layer.hidden = false;
  document.body.classList.add("modal-open");
  const focusable = layer.querySelector("button:not(.modal-scrim), input, textarea, a");
  if (focusable) focusable.focus({ preventScroll: true });
}

function closeLayer(layer) {
  layer.hidden = true;
  if (elements.cartOverlay.hidden && elements.productModal.hidden && elements.checkoutModal.hidden) {
    document.body.classList.remove("modal-open");
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => elements.toast.classList.remove("visible"), 2600);
}

function whatsappLink(message) {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function startCheckout() {
  if (Object.keys(cart).length === 0) return;
  closeLayer(elements.cartOverlay);
  openLayer(elements.checkoutModal);
}

function submitCheckout(event) {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const formData = new FormData(event.currentTarget);
  const orderLines = Object.entries(cart).map(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return `${product.name} x ${quantity} — ${currency.format(product.price * quantity)}`;
  });
  const subtotal = Object.entries(cart).reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + product.price * quantity;
  }, 0);
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 99;
  const message = [
    "Hi TechCart! I'd like to enquire about this order:",
    "",
    ...orderLines,
    "",
    `Subtotal: ${currency.format(subtotal)}`,
    `Delivery: ${delivery === 0 ? "Free" : currency.format(delivery)}`,
    `Estimated total: ${currency.format(subtotal + delivery)}`,
    "",
    `Name: ${formData.get("name")}`,
    `Phone: ${formData.get("phone")}`,
    `Delivery address: ${formData.get("address")}`,
    "",
    "Please confirm availability and payment options.",
  ].join("\n");
  window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  closeLayer(elements.checkoutModal);
  showToast("Your order details are ready to send on WhatsApp.");
}

elements.categories.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});
elements.filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});
elements.grid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    event.stopPropagation();
    addToCart(addButton.dataset.add);
    return;
  }
  const productTarget = event.target.closest("[data-product]");
  if (productTarget) showProduct(productTarget.dataset.product);
});
elements.search.addEventListener("input", renderProducts);
elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
});
elements.sort.addEventListener("change", renderProducts);
document.querySelector("#clear-filters").addEventListener("click", () => {
  elements.search.value = "";
  elements.sort.value = "featured";
  setCategory("All");
});
document.querySelector("#cart-trigger").addEventListener("click", () => openLayer(elements.cartOverlay));
elements.cartOverlay.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-cart]")) closeLayer(elements.cartOverlay);
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) changeQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
});
elements.productModal.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-product]")) closeLayer(elements.productModal);
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add);
    closeLayer(elements.productModal);
  }
});
elements.checkoutModal.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-checkout]")) closeLayer(elements.checkoutModal);
});
document.querySelector("#checkout-button").addEventListener("click", startCheckout);
document.querySelector("#checkout-form").addEventListener("submit", submitCheckout);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLayer(elements.cartOverlay);
    closeLayer(elements.productModal);
    closeLayer(elements.checkoutModal);
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elements.search.focus();
  }
});

renderCategories();
renderFilters();
renderProducts();
renderCart();
