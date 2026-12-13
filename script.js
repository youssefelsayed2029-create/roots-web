const WHATSAPP_NUMBER = "201016230203";

const MENU_ITEMS = [
  // ICED COFFEE
  { id: "iced-mocha", category: "Iced Coffee", name: "Iced Mocha", note: "Dark / White / Salted Caramel", variants: [{ label: "Standard", price: 120 }] },
  { id: "iced-americano", category: "Iced Coffee", name: "Iced Americano", note: "", variants: [{ label: "Standard", price: 90 }] },
  { id: "iced-frappuccino", category: "Iced Coffee", name: "Iced Frappuccino", note: "Caramel / Salted / Dark / White / Oreo / Lotus", variants: [{ label: "Standard", price: 110 }, { label: "Oreo / Lotus", price: 130 }] },
  { id: "iced-caramel-macchiato", category: "Iced Coffee", name: "Iced Caramel Macchiato", note: "", variants: [{ label: "Standard", price: 120 }] },
  { id: "double-shot-iced-shaken", category: "Iced Coffee", name: "Double Shot Iced Shaken", note: "White / Dark / Salted Caramel", variants: [{ label: "Standard", price: 130 }] },
  { id: "iced-spanish-latte", category: "Iced Coffee", name: "Iced Spanish Latte", note: "", variants: [{ label: "Standard", price: 120 }] },
  { id: "iced-latte", category: "Iced Coffee", name: "Iced Latte", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "iced-shake-avocado", category: "Iced Coffee", name: "Iced Shake Avocado", note: "", variants: [{ label: "Standard", price: 130 }] },

  // HOT DRINKS
  { id: "espresso", category: "Hot Drinks", name: "Espresso", note: "", variants: [{ label: "M", price: 45 }, { label: "L", price: 55 }] },
  { id: "latte", category: "Hot Drinks", name: "Latte", note: "", variants: [{ label: "M", price: 70 }, { label: "L", price: 85 }] },
  { id: "cappuccino", category: "Hot Drinks", name: "Cappuccino", note: "", variants: [{ label: "M", price: 80 }, { label: "L", price: 95 }] },
  { id: "flat-white", category: "Hot Drinks", name: "Flat White", note: "", variants: [{ label: "Standard", price: 85 }] },
  { id: "mocha", category: "Hot Drinks", name: "Mocha", note: "White / Dark / Caramel", variants: [{ label: "M", price: 85 }, { label: "L", price: 90 }] },
  { id: "spanish-latte", category: "Hot Drinks", name: "Spanish Latte", note: "", variants: [{ label: "M", price: 85 }, { label: "L", price: 90 }] },
  { id: "americano", category: "Hot Drinks", name: "Americano", note: "", variants: [{ label: "M", price: 60 }, { label: "L", price: 70 }] },
  { id: "cortado", category: "Hot Drinks", name: "Cortado", note: "", variants: [{ label: "Standard", price: 65 }] },
  { id: "macchiato", category: "Hot Drinks", name: "Macchiato", note: "", variants: [{ label: "M", price: 50 }, { label: "L", price: 60 }] },
  { id: "caramel-macchiato", category: "Hot Drinks", name: "Caramel Macchiato", note: "", variants: [{ label: "M", price: 80 }, { label: "L", price: 95 }] },

  // HOT CHOCOLATE & BOBA
  { id: "hot-chocolate", category: "Hot Chocolate & Boba", name: "Hot Chocolate", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "hot-chocolate-stick", category: "Hot Chocolate & Boba", name: "Hot Chocolate Stick", note: "", variants: [{ label: "Standard", price: 135 }] },
  { id: "hot-chocolate-marshmallow", category: "Hot Chocolate & Boba", name: "Hot Chocolate Marshmallow", note: "", variants: [{ label: "Standard", price: 115 }] },
  { id: "hot-chocolate-oreo", category: "Hot Chocolate & Boba", name: "Hot Chocolate Oreo", note: "", variants: [{ label: "Standard", price: 115 }] },
  { id: "boba-tea-latte", category: "Hot Chocolate & Boba", name: "Boba Tea Latte", note: "", variants: [{ label: "Standard", price: 90 }] },
  { id: "boba-brown-sugar", category: "Hot Chocolate & Boba", name: "Boba Brown Sugar", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "ice-tea-boba", category: "Hot Chocolate & Boba", name: "Ice Tea Boba", note: "", variants: [{ label: "Standard", price: 125 }] },
  { id: "iced-latte-boba", category: "Hot Chocolate & Boba", name: "Iced Latte Boba", note: "", variants: [{ label: "Standard", price: 120 }] },

  // MILKSHAKE & JUICE
  { id: "milkshake-oreo", category: "Milkshake & Juice", name: "Milkshake Oreo", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "milkshake-lotus", category: "Milkshake & Juice", name: "Milkshake Lotus", note: "", variants: [{ label: "Standard", price: 125 }] },
  { id: "milkshake-caramel", category: "Milkshake & Juice", name: "Milkshake Caramel", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "milkshake-salted", category: "Milkshake & Juice", name: "Milkshake Salted", note: "", variants: [{ label: "Standard", price: 120 }] },
  { id: "milkshake-vanilla", category: "Milkshake & Juice", name: "Milkshake Vanilla", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "milkshake-pistachio", category: "Milkshake & Juice", name: "Milkshake Pistachio", note: "", variants: [{ label: "Standard", price: 125 }] },
  { id: "milkshake-potato", category: "Milkshake & Juice", name: "Milkshake Potato", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "milkshake-chocolate", category: "Milkshake & Juice", name: "Milkshake Chocolate", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "milkshake-taro", category: "Milkshake & Juice", name: "Milkshake Taro", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "fresh-mango", category: "Milkshake & Juice", name: "Fresh Mango", note: "", variants: [{ label: "Standard", price: 60 }] },
  { id: "fresh-orange", category: "Milkshake & Juice", name: "Fresh Orange", note: "", variants: [{ label: "Standard", price: 70 }] },
  { id: "fresh-strawberry", category: "Milkshake & Juice", name: "Fresh Strawberry", note: "", variants: [{ label: "Standard", price: 60 }] },
  { id: "fresh-guava", category: "Milkshake & Juice", name: "Fresh Guava", note: "", variants: [{ label: "Standard", price: 60 }] },
  { id: "fresh-kiwi", category: "Milkshake & Juice", name: "Fresh Kiwi", note: "", variants: [{ label: "Standard", price: 75 }] },

  // NON COFFEE & SOFT DRINK
  { id: "smoothie", category: "Non Coffee & Soft Drink", name: "Smoothie", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "blue-passion", category: "Non Coffee & Soft Drink", name: "Blue Passion", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "ice-cider", category: "Non Coffee & Soft Drink", name: "Ice Cider", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "hot-cider", category: "Non Coffee & Soft Drink", name: "Hot Cider", note: "", variants: [{ label: "Standard", price: 80 }] },
  { id: "iced-taro", category: "Non Coffee & Soft Drink", name: "Iced Taro", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "iced-chocolate", category: "Non Coffee & Soft Drink", name: "Iced Chocolate", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "red-mint", category: "Non Coffee & Soft Drink", name: "Red Mint", note: "", variants: [{ label: "Standard", price: 80 }] },
  { id: "black-soda", category: "Non Coffee & Soft Drink", name: "Black Soda", note: "", variants: [{ label: "Standard", price: 88 }] },
  { id: "blue-hawaii", category: "Non Coffee & Soft Drink", name: "Blue Hawaii", note: "", variants: [{ label: "Standard", price: 88 }] },
  { id: "redbull", category: "Non Coffee & Soft Drink", name: "RedBull", note: "", variants: [{ label: "Standard", price: 80 }] },
  { id: "redbull-mix", category: "Non Coffee & Soft Drink", name: "RedBull Mix", note: "", variants: [{ label: "Standard", price: 130 }] },
  { id: "tropical-breeze", category: "Non Coffee & Soft Drink", name: "Tropical Breeze", note: "", variants: [{ label: "Standard", price: 90 }] },
  { id: "mojito", category: "Non Coffee & Soft Drink", name: "Mojito", note: "", variants: [{ label: "Standard", price: 90 }] },
  { id: "strawberry-honey-soda", category: "Non Coffee & Soft Drink", name: "Strawberry Honey Soda", note: "", variants: [{ label: "Standard", price: 90 }] },

  // SIGNATURE & EXTRA
  { id: "orange-slame", category: "Signature & Extra", name: "Orange Slame", note: "", variants: [{ label: "Standard", price: 90 }] },
  { id: "pretty-pink", category: "Signature & Extra", name: "Pretty Pink", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "summer-lime", category: "Signature & Extra", name: "Summer Lime", note: "", variants: [{ label: "Standard", price: 90 }] },
  { id: "hot-sweet-potato", category: "Signature & Extra", name: "Hot Sweet Potato", note: "", variants: [{ label: "Standard", price: 70 }] },
  { id: "white-doppio-frappe", category: "Signature & Extra", name: "White Doppio Frappe", note: "", variants: [{ label: "Standard", price: 130 }] },
  { id: "extra-shot-espresso", category: "Signature & Extra", name: "Extra Shot Espresso", note: "", variants: [{ label: "Standard", price: 15 }] },
  { id: "flavor-one-pump", category: "Signature & Extra", name: "Flavor One Pump", note: "", variants: [{ label: "Standard", price: 15 }] },
  { id: "sauce-one-pump", category: "Signature & Extra", name: "Sauce One Pump", note: "", variants: [{ label: "Standard", price: 20 }] },
  { id: "whipped-cream", category: "Signature & Extra", name: "Whipped Cream", note: "", variants: [{ label: "Standard", price: 30 }] },
  { id: "coconut-milk", category: "Signature & Extra", name: "Coconut Milk", note: "", variants: [{ label: "Standard", price: 40 }] },
  { id: "almond-milk", category: "Signature & Extra", name: "Almond Milk", note: "", variants: [{ label: "Standard", price: 40 }] },
  { id: "extra-boba", category: "Signature & Extra", name: "Extra Boba", note: "", variants: [{ label: "Standard", price: 30 }] },
  { id: "extra-milk", category: "Signature & Extra", name: "Extra Milk", note: "", variants: [{ label: "Standard", price: 20 }] },

  // SPECIALITY COFFEE
  { id: "cold-brew", category: "Speciality Coffee", name: "Cold Brew", note: "", variants: [{ label: "Standard", price: 130 }] },
  { id: "v60", category: "Speciality Coffee", name: "V60", note: "", variants: [{ label: "Standard", price: 140 }] },
  { id: "chemex", category: "Speciality Coffee", name: "Chemex", note: "", variants: [{ label: "Standard", price: 140 }] },
  { id: "turkish-coffee", category: "Speciality Coffee", name: "Turkish Coffee", note: "", variants: [{ label: "M", price: 40 }, { label: "L", price: 45 }] },
  { id: "hazelnut-coffee", category: "Speciality Coffee", name: "Hazelnut Coffee", note: "", variants: [{ label: "M", price: 60 }, { label: "L", price: 65 }] },
  { id: "nutella-coffee", category: "Speciality Coffee", name: "Nutella Coffee", note: "", variants: [{ label: "M", price: 65 }, { label: "L", price: 65 }] },
  { id: "crushed-hazelnut", category: "Speciality Coffee", name: "Crushed Hazelnut", note: "", variants: [{ label: "M", price: 50 }, { label: "L", price: 65 }] },
  { id: "flavored-coffee", category: "Speciality Coffee", name: "Flavored Coffee", note: "", variants: [{ label: "M", price: 55 }, { label: "L", price: 60 }] },

  // MATCHA & BAKERY
  { id: "hot-matcha", category: "Matcha & Bakery", name: "Hot Matcha", note: "", variants: [{ label: "M", price: 75 }, { label: "L", price: 85 }] },
  { id: "iced-matcha", category: "Matcha & Bakery", name: "Iced Matcha", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "matcha-coconut-strawberry", category: "Matcha & Bakery", name: "Matcha Coconut Strawberry", note: "", variants: [{ label: "Standard", price: 130 }] },
  { id: "iced-matcha-mango", category: "Matcha & Bakery", name: "Iced Matcha Mango", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "iced-honey-matcha", category: "Matcha & Bakery", name: "Iced Honey Matcha", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "croissant-plain", category: "Matcha & Bakery", name: "Croissant Plain", note: "", variants: [{ label: "Standard", price: 65 }] },
  { id: "sausage-roll", category: "Matcha & Bakery", name: "Sausage Roll", note: "", variants: [{ label: "Standard", price: 80 }] },
  { id: "cookies", category: "Matcha & Bakery", name: "Cookies", note: "", variants: [{ label: "Standard", price: 50 }, { label: "Craven", price: 60 }] },
  { id: "craven-topping", category: "Matcha & Bakery", name: "Craven", note: "Nutella / Pistachio", variants: [{ label: "Nutella", price: 60 }, { label: "Pistachio", price: 70 }] },
  { id: "danish", category: "Matcha & Bakery", name: "Danish", note: "", variants: [{ label: "Standard", price: 80 }] },
  { id: "almond-croissant", category: "Matcha & Bakery", name: "Almond Croissant", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "pistachio-croissant", category: "Matcha & Bakery", name: "Pistachio Croissant", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "nutella-croissant", category: "Matcha & Bakery", name: "Nutella Croissant", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "mille-feuille", category: "Matcha & Bakery", name: "Mille-Feuille", note: "Blueberry / Caramel", variants: [{ label: "Caramel", price: 65 }, { label: "Blueberry", price: 80 }] },

  // DESSERT
  { id: "redvelvet-cake", category: "Dessert", name: "RedVelvet Cake", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "muffin-cake", category: "Dessert", name: "Muffin Cake", note: "", variants: [{ label: "Standard", price: 85 }] },
  { id: "cookies-cake", category: "Dessert", name: "Cookies Cake", note: "", variants: [{ label: "Standard", price: 80 }] },
  { id: "honey-cake", category: "Dessert", name: "Honey Cake", note: "", variants: [{ label: "Standard", price: 90 }] },
  { id: "truffle-cake", category: "Dessert", name: "Truffle Cake", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "moss-chocolate-cake", category: "Dessert", name: "Moss Chocolate Cake", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "moss-cake-berry", category: "Dessert", name: "Moss Cake Berry", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "jar-nutella", category: "Dessert", name: "Jar Nutella", note: "", variants: [{ label: "Standard", price: 100 }] },
  { id: "donuts", category: "Dessert", name: "Donuts", note: "", variants: [{ label: "Standard", price: 55 }] },
  { id: "cinnamon-roll", category: "Dessert", name: "Cinnamon Roll", note: "", variants: [{ label: "Standard", price: 80 }] },
  { id: "tiramisu", category: "Dessert", name: "Tiramisu", note: "Blueberry / Nutella / Lotus / Pistachio", variants: [{ label: "Blueberry", price: 100 }, { label: "Nutella", price: 100 }, { label: "Lotus", price: 120 }, { label: "Pistachio", price: 130 }] },
  { id: "sansebastian-plain", category: "Dessert", name: "Sansebastian Plain", note: "", variants: [{ label: "Standard", price: 90 }] },

  // SANDWICHES & SALAD
  { id: "turkey-sandwich", category: "Sandwiches & Salad", name: "Turkey Sandwich", note: "White / Brown / Ciabatta / Tortilla", variants: [{ label: "White / Tortilla", price: 120 }, { label: "Brown / Ciabatta", price: 125 }] },
  { id: "chicken-grilled-sandwich", category: "Sandwiches & Salad", name: "Chicken Grilled Sandwich", note: "White / Brown", variants: [{ label: "White", price: 120 }, { label: "Brown", price: 125 }] },
  { id: "roast-beef-sandwich", category: "Sandwiches & Salad", name: "Roast Beef Sandwich", note: "White / Brown", variants: [{ label: "White", price: 145 }, { label: "Brown", price: 150 }] },
  { id: "beef-sandwich", category: "Sandwiches & Salad", name: "Beef Sandwich", note: "White / Brown / Ciabatta", variants: [{ label: "White", price: 120 }, { label: "Brown / Ciabatta", price: 125 }] },
  { id: "chicken-breast-sandwich", category: "Sandwiches & Salad", name: "Chicken Breast Sandwich", note: "White / Brown / Ciabatta / Tortilla", variants: [{ label: "White / Tortilla", price: 120 }, { label: "Brown / Ciabatta", price: 125 }] },
  { id: "chicken-paprika-sandwich", category: "Sandwiches & Salad", name: "Chicken Paprika", note: "White / Brown", variants: [{ label: "White", price: 135 }, { label: "Brown", price: 140 }] },
  { id: "chicken-pesto-sandwich", category: "Sandwiches & Salad", name: "Chicken Pesto", note: "White / Brown", variants: [{ label: "White", price: 135 }, { label: "Brown", price: 140 }] },
  { id: "chicken-tomato-sandwich", category: "Sandwiches & Salad", name: "Chicken Tomato", note: "", variants: [{ label: "Standard", price: 135 }] },
  { id: "chicken-ranch-sandwich", category: "Sandwiches & Salad", name: "Chicken Ranch", note: "", variants: [{ label: "Standard", price: 135 }] },
  { id: "croissant-turkey", category: "Sandwiches & Salad", name: "Croissant Turkey", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "croissant-mix-cheese", category: "Sandwiches & Salad", name: "Croissant Mix Cheese", note: "", variants: [{ label: "Standard", price: 110 }] },
  { id: "chicken-breast-salad", category: "Sandwiches & Salad", name: "Chicken Breast Salad", note: "", variants: [{ label: "Standard", price: 120 }] },
  { id: "caesar-salad", category: "Sandwiches & Salad", name: "Caesar Salad", note: "", variants: [{ label: "Standard", price: 120 }] }
];

const state = {
  activeCategory: "All",
  searchQuery: "",
  selectedVariants: {},
  cart: []
};

const categoryTabsEl = document.getElementById("categoryTabs");
const menuGridEl = document.getElementById("menuGrid");
const menuSearchInputEl = document.getElementById("menuSearchInput");
const clearSearchBtnEl = document.getElementById("clearSearchBtn");
const resetFiltersBtnEl = document.getElementById("resetFiltersBtn");
const emptyMenuStateEl = document.getElementById("emptyMenuState");
const menuResultsCountEl = document.getElementById("menuResultsCount");

const cartDrawerEl = document.getElementById("cartDrawer");
const drawerBackdropEl = document.getElementById("drawerBackdrop");
const cartItemsContainerEl = document.getElementById("cartItemsContainer");
const cartCountEl = document.getElementById("cartCount");
const cartTotalPriceEl = document.getElementById("cartTotalPrice");

function initVariants() {
  MENU_ITEMS.forEach((item) => {
    state.selectedVariants[item.id] = 0;
  });
}

function renderCategories() {
  const categories = ["All", ...new Set(MENU_ITEMS.map((item) => item.category))];
  categoryTabsEl.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-btn${state.activeCategory === cat ? " active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      state.activeCategory = cat;
      renderCategories();
      renderMenu();
    });
    categoryTabsEl.appendChild(btn);
  });
}

function getFilteredItems() {
  const q = state.searchQuery.trim().toLowerCase();

  return MENU_ITEMS.filter((item) => {
    const matchesCat = state.activeCategory === "All" || item.category === state.activeCategory;
    if (!matchesCat) return false;
    if (!q) return true;

    const haystack = [
      item.name,
      item.category,
      item.note,
      ...item.variants.map((v) => v.label)
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

function renderMenu() {
  const items = getFilteredItems();
  menuGridEl.innerHTML = "";

  if (!items.length) {
    emptyMenuStateEl.hidden = false;
    menuResultsCountEl.textContent = "0 matching items";
    return;
  }

  emptyMenuStateEl.hidden = true;
  menuResultsCountEl.textContent = `Showing ${items.length} items`;

  items.forEach((item) => {
    const selectedIdx = state.selectedVariants[item.id] || 0;
    const activeVariant = item.variants[selectedIdx] || item.variants[0];

    const card = document.createElement("article");
    card.className = "menu-card";

    const variantsHtml =
      item.variants.length > 1 || activeVariant.label !== "Standard"
        ? `<div class="variant-row">
            ${item.variants
              .map(
                (v, idx) =>
                  `<button type="button" class="variant-chip${idx === selectedIdx ? " selected" : ""}" data-item-id="${item.id}" data-variant-idx="${idx}">
                    ${v.label} (${v.price} EGP)
                  </button>`
              )
              .join("")}
          </div>`
        : "";

    card.innerHTML = `
      <div>
        <div class="menu-card-top">
          <div>
            <span class="menu-card-cat">${item.category}</span>
            <h3>${item.name}</h3>
          </div>
        </div>
        ${item.note ? `<p class="menu-card-note">${item.note}</p>` : ""}
        ${variantsHtml}
      </div>
      <div class="menu-card-bottom">
        <span class="price-tag">${activeVariant.price} EGP</span>
        <button type="button" class="btn btn-primary add-btn" data-add-id="${item.id}">Add to Order</button>
      </div>
    `;

    menuGridEl.appendChild(card);
  });
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find((i) => i.id === itemId);
  if (!item) return;

  const variantIdx = state.selectedVariants[itemId] || 0;
  const variant = item.variants[variantIdx] || item.variants[0];
  const cartKey = `${item.id}__${variant.label}`;

  const existing = state.cart.find((c) => c.key === cartKey);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key: cartKey,
      name: item.name,
      variantLabel: variant.label,
      price: variant.price,
      qty: 1
    });
  }

  renderCart();
  openCart();
}

function updateCartQty(key, delta) {
  const index = state.cart.findIndex((item) => item.key === key);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  renderCart();
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = String(totalQty);
  cartTotalPriceEl.textContent = `${totalPrice} EGP`;

  if (!state.cart.length) {
    cartItemsContainerEl.innerHTML = `<p class="empty-cart-msg">Your order bag is empty. Add items from the menu to start.</p>`;
    return;
  }

  cartItemsContainerEl.innerHTML = state.cart
    .map((item) => {
      const variantText = item.variantLabel !== "Standard" ? ` (${item.variantLabel})` : "";
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${item.name}${variantText}</strong>
            <span>${item.price} EGP × ${item.qty} = ${item.price * item.qty} EGP</span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-key="${item.key}" data-delta="-1" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-key="${item.key}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function openCart() {
  cartDrawerEl.hidden = false;
  drawerBackdropEl.hidden = false;
}

function closeCart() {
  cartDrawerEl.hidden = true;
  drawerBackdropEl.hidden = true;
}

function buildWhatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Events
menuGridEl.addEventListener("click", (e) => {
  const chip = e.target.closest(".variant-chip");
  if (chip) {
    const itemId = chip.dataset.itemId;
    const variantIdx = Number(chip.dataset.variantIdx);
    state.selectedVariants[itemId] = variantIdx;
    renderMenu();
    return;
  }

  const addBtn = e.target.closest(".add-btn");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
  }
});

menuSearchInputEl.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderMenu();
});

clearSearchBtnEl.addEventListener("click", () => {
  state.searchQuery = "";
  menuSearchInputEl.value = "";
  renderMenu();
});

resetFiltersBtnEl.addEventListener("click", () => {
  state.activeCategory = "All";
  state.searchQuery = "";
  menuSearchInputEl.value = "";
  renderCategories();
  renderMenu();
});

cartItemsContainerEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".qty-btn");
  if (!btn) return;
  updateCartQty(btn.dataset.qtyKey, Number(btn.dataset.delta));
});

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("footerCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
drawerBackdropEl.addEventListener("click", closeCart);

document.getElementById("clearCartBtn").addEventListener("click", () => {
  state.cart = [];
  renderCart();
});

document.getElementById("sendWhatsappOrderBtn").addEventListener("click", () => {
  if (!state.cart.length) {
    alert("Please add at least one item before sending your order.");
    return;
  }

  const orderType = document.getElementById("orderTypeSelect").value;
  const addressOrTable = document.getElementById("customerAddressInput").value.trim();
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const lines = [
    "Hello Roots Cafe & Roastery, I would like to place this order:",
    `Type: ${orderType}`,
    addressOrTable ? `Table / Address: ${addressOrTable}` : null,
    "---",
    ...state.cart.map((item) => {
      const v = item.variantLabel !== "Standard" ? ` [${item.variantLabel}]` : "";
      return `• ${item.name}${v} × ${item.qty} (${item.price * item.qty} EGP)`;
    }),
    "---",
    `Estimated Total: ${totalPrice} EGP`
  ].filter(Boolean);

  window.open(buildWhatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
});

document.getElementById("reservationForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("resName").value.trim();
  const guests = document.getElementById("resGuests").value;
  const date = document.getElementById("resDate").value;
  const time = document.getElementById("resTime").value;
  const notes = document.getElementById("resNotes").value.trim();

  if (!name) return;

  const lines = [
    "Hello Roots Cafe & Roastery, I would like to reserve a table:",
    `Name: ${name}`,
    `Guests: ${guests}`,
    `Date: ${date}`,
    `Time: ${time}`,
    notes ? `Notes: ${notes}` : null
  ].filter(Boolean);

  window.open(buildWhatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
});

const menuToggleBtnEl = document.getElementById("menuToggleBtn");
const mobileNavEl = document.getElementById("mobileNav");
menuToggleBtnEl.addEventListener("click", () => {
  const isExpanded = menuToggleBtnEl.getAttribute("aria-expanded") === "true";
  menuToggleBtnEl.setAttribute("aria-expanded", String(!isExpanded));
  mobileNavEl.hidden = isExpanded;
});

mobileNavEl.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNavEl.hidden = true;
    menuToggleBtnEl.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("yearSpan").textContent = String(new Date().getFullYear());

initVariants();
renderCategories();
renderMenu();
renderCart();