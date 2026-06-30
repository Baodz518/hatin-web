const products = [
  {
    id: "urban-curve",
    name: "Urban Curve Cap",
    price: 42,
    tag: "New",
    rating: 4.9,
    category: "Street",
    color: "Black",
    image: "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "signal-orange",
    name: "Signal Orange Cap",
    price: 46,
    tag: "Hot",
    rating: 4.8,
    category: "Statement",
    color: "Orange",
    image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "midnight-logo",
    name: "Midnight Logo Cap",
    price: 39,
    tag: "Best",
    rating: 4.7,
    category: "Minimal",
    color: "Black",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "campus-fit",
    name: "Campus Fit Cap",
    price: 35,
    tag: "Fresh",
    rating: 4.6,
    category: "Daily",
    color: "White",
    image: "https://images.unsplash.com/photo-1511556820780-d912e42b4980?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "shadow-panel",
    name: "Shadow Panel Cap",
    price: 48,
    tag: "Premium",
    rating: 5,
    category: "Luxury",
    color: "Gray",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "daily-script",
    name: "Daily Script Cap",
    price: 33,
    tag: "Value",
    rating: 4.5,
    category: "Daily",
    color: "Blue",
    image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=900&q=85",
  },
];

const orders = [
  ["#HT1024", "Urban Curve Cap", "$42.00", "Shipped", "success"],
  ["#HT1025", "Signal Orange Cap", "$46.00", "Processing", "warn"],
  ["#HT1026", "Shadow Panel Cap", "$48.00", "Delivered", "info"],
];

const state = {
  cart: JSON.parse(localStorage.getItem("hatin-cart") || "[]"),
  qty: 1,
};

const app = document.querySelector("#app");
const cartCount = document.querySelector("#cartCount");

function saveCart() {
  localStorage.setItem("hatin-cart", JSON.stringify(state.cart));
  cartCount.textContent = state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function money(value) {
  return `$${value.toFixed(2)}`;
}

function icon(name) {
  return `<i data-lucide="${name}"></i>`;
}

function productCard(product) {
  return `
    <article class="product-card">
      <a class="product-media" href="#/product/${product.id}" aria-label="${product.name}">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="tag ${product.tag === "Hot" ? "hot" : ""}">${product.tag}</span>
        <button class="icon-btn" data-wish="${product.id}" aria-label="Add ${product.name} to wishlist">${icon("heart")}</button>
      </a>
      <div class="product-body">
        <h3><a href="#/product/${product.id}">${product.name}</a></h3>
        <div class="price-row">
          <span class="price">${money(product.price)}</span>
          <span class="rating">${icon("star")} ${product.rating}</span>
        </div>
        <div class="actions">
          <button class="btn btn-dark btn-sm" data-add="${product.id}">${icon("shopping-bag")} Add</button>
          <a class="btn btn-outline btn-sm" href="#/compare">Compare</a>
        </div>
      </div>
    </article>
  `;
}

function productGrid(list = products) {
  return `<div class="grid grid-4">${list.map(productCard).join("")}</div>`;
}

function homePage() {
  return `
    <div class="page">
      <section class="hero">
        <div class="hero-content">
          <span class="eyebrow">${icon("sparkles")} New streetwear drop</span>
          <h1>HATIN</h1>
          <p>Premium baseball caps designed for students, young professionals, and streetwear lovers who wear confidence every day.</p>
          <div class="hero-actions">
            <a class="btn btn-accent" href="#/shop">${icon("shopping-bag")} Shop Collection</a>
            <a class="btn btn-light" href="#/about">Brand Story</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">Featured</span>
              <h2>Built for the daily fit check.</h2>
              <p>Minimal silhouettes, sharp details, and standout color accents for modern street fashion.</p>
            </div>
            <a class="btn btn-outline" href="#/shop">View all</a>
          </div>
          ${productGrid(products.slice(0, 4))}
        </div>
      </section>

      <section class="promo-strip">
        <div class="container">
          <strong>Mid-season promo: 20% off selected caps this week.</strong>
          <a class="btn btn-light btn-sm" href="#/promotions">See Offers</a>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">Categories</span>
              <h2>Choose your signal.</h2>
            </div>
          </div>
          <div class="grid grid-3">
            ${categoryCard("Street Icons", "https://images.unsplash.com/photo-1484516758160-465b8529d80f?auto=format&fit=crop&w=900&q=85")}
            ${categoryCard("Clean Minimal", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85")}
            ${categoryCard("Bold Accents", "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85")}
          </div>
        </div>
      </section>

      <section class="section story-band">
        <div class="container">
          <img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=85" alt="Young person wearing streetwear" />
          <div>
            <span class="eyebrow">Brand Story</span>
            <h2>Hat. In style. In yourself.</h2>
            <p>HATIN combines the product we love with the mindset behind it: staying current while expressing who you are. Every detail is made to feel easy, premium, and personal.</p>
            <a class="btn btn-accent" href="#/about">Read About HATIN</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">Social Proof</span>
              <h2>Trusted by the campus-to-city crowd.</h2>
            </div>
          </div>
          <div class="grid grid-3">
            ${testimonial("Perfect shape, premium feel, goes with almost every fit.")}
            ${testimonial("The orange detail makes it stand out without feeling loud.")}
            ${testimonial("Fast shipping and the sizing guide was actually useful.")}
          </div>
        </div>
      </section>

      <section class="section compact">
        <div class="container newsletter">
          <span class="eyebrow">Newsletter</span>
          <h2>Get first access to new drops.</h2>
          <form data-newsletter>
            <input class="field" type="email" placeholder="you@example.com" required />
            <button class="btn btn-accent" type="submit">Join</button>
          </form>
        </div>
      </section>
    </div>
  `;
}

function categoryCard(title, image) {
  return `
    <a class="category-card" href="#/shop">
      <img src="${image}" alt="${title}" loading="lazy" />
      <div>
        <h3>${title}</h3>
        <span>Explore collection</span>
      </div>
    </a>
  `;
}

function testimonial(text) {
  return `
    <article class="card content-panel">
      <div class="rating">${icon("star")}${icon("star")}${icon("star")}${icon("star")}${icon("star")}</div>
      <p>${text}</p>
      <strong>Verified HATIN buyer</strong>
    </article>
  `;
}

function shopPage() {
  return `
    <section class="section compact">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Shop</span>
            <h1 class="page-title">All Caps</h1>
            <p>Filter by style, color, and drop status. Quick add is available on every product card.</p>
          </div>
        </div>
        <div class="shop-layout">
          <aside class="filters card">
            <h3>Filters</h3>
            ${filterGroup("Category", ["Street", "Minimal", "Daily", "Luxury"])}
            ${filterGroup("Color", ["Black", "Orange", "White", "Gray", "Blue"])}
            ${filterGroup("Size", ["S-M", "M-L", "Adjustable"])}
            <button class="btn btn-dark" style="width:100%">Apply Filters</button>
          </aside>
          <div>
            <div class="toolbar">
              <div class="chip-row" style="margin-top:0">
                <span class="chip active">New Arrivals</span>
                <span class="chip">Best Sellers</span>
                <span class="chip">Under $40</span>
              </div>
              <select aria-label="Sort products">
                <option>Sort: Featured</option>
                <option>Price: Low to High</option>
                <option>Rating</option>
              </select>
            </div>
            ${productGrid(products)}
            <div class="actions" style="justify-content:center">
              <button class="btn btn-outline">1</button>
              <button class="btn btn-dark">2</button>
              <button class="btn btn-outline">Next</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function filterGroup(title, options) {
  return `
    <div class="filter-group">
      <h4>${title}</h4>
      ${options.map((option) => `<label class="check-line"><input type="checkbox" /> ${option}</label>`).join("")}
    </div>
  `;
}

function productPage(id) {
  const product = products.find((item) => item.id === id) || products[0];
  const gallery = [
    product.image,
    "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1506629905607-d9a297d7ce5a?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85",
  ];

  return `
    <section class="section compact">
      <div class="container pdp">
        <div class="gallery">
          <div class="thumbs">
            ${gallery.map((image, index) => `<img class="${index === 0 ? "active" : ""}" src="${image}" alt="${product.name} view ${index + 1}" data-thumb="${image}" />`).join("")}
          </div>
          <img class="main-photo" id="mainPhoto" src="${product.image}" alt="${product.name}" />
        </div>
        <div>
          <span class="eyebrow">${product.tag} Drop</span>
          <h1>${product.name}</h1>
          <p class="rating">${icon("star")} ${product.rating} rating · 128 reviews</p>
          <p class="price" style="font-size:30px">${money(product.price)}</p>
          <p style="color:var(--muted);line-height:1.75">A structured premium baseball cap with clean embroidery, curved brim, breathable cotton blend, and adjustable fit.</p>
          <h4>Color</h4>
          <div class="variant-row">
            <button class="swatch" style="background:#0b0b0c" aria-label="Black"></button>
            <button class="swatch" style="background:#ff6b00" aria-label="Orange"></button>
            <button class="swatch" style="background:#f4f4f4" aria-label="White"></button>
          </div>
          <h4>Size</h4>
          <div class="variant-row">
            <button class="size-btn">S-M</button>
            <button class="size-btn active">M-L</button>
            <button class="size-btn">Adjustable</button>
          </div>
          <h4>Quantity</h4>
          <div class="quantity-row">
            <div class="qty">
              <button data-qty="-1">-</button>
              <span id="qtyValue">${state.qty}</span>
              <button data-qty="1">+</button>
            </div>
            <button class="btn btn-accent" data-add="${product.id}">${icon("shopping-bag")} Add to Cart</button>
            <button class="btn btn-outline" data-wish="${product.id}">${icon("heart")} Wishlist</button>
          </div>
          <div class="tabs" style="margin-top:30px">
            <button class="tab active">Description</button>
            <button class="tab">Specs</button>
            <button class="tab">Reviews</button>
          </div>
          <p style="color:var(--muted);line-height:1.75">Includes soft inner band, reinforced stitching, adjustable strap, and premium HATIN logo finish.</p>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="section-head"><h2>Related Products</h2></div>
        ${productGrid(products.filter((item) => item.id !== product.id).slice(0, 4))}
      </div>
    </section>
  `;
}

function cartPage() {
  const items = state.cart.map((item) => ({ ...products.find((product) => product.id === item.id), qty: item.qty }));
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (!items.length) {
    return emptyPage("Your cart is empty", "Add a cap to start building your HATIN fit.", "Shop Now", "#/shop");
  }

  return `
    <section class="section compact">
      <div class="container">
        <div class="section-head"><h1 class="page-title">Shopping Cart</h1></div>
        <div class="grid" style="grid-template-columns:minmax(0,1fr) 360px">
          <div class="grid">
            ${items
              .map(
                (item) => `
                  <article class="line-item">
                    <img src="${item.image}" alt="${item.name}" />
                    <div>
                      <h3>${item.name}</h3>
                      <p>${item.color} · Adjustable · Qty ${item.qty}</p>
                      <button class="btn btn-outline btn-sm" data-remove="${item.id}">${icon("trash-2")} Remove</button>
                    </div>
                    <strong>${money(item.price * item.qty)}</strong>
                  </article>
                `,
              )
              .join("")}
          </div>
          ${summaryBlock(subtotal, true)}
        </div>
      </div>
    </section>
  `;
}

function summaryBlock(subtotal, checkoutLink) {
  const shipping = subtotal > 60 ? 0 : 8;
  const total = subtotal + shipping;
  return `
    <aside class="summary card">
      <h3>Order Summary</h3>
      <input class="field" placeholder="Coupon code" />
      <div class="summary-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
      <div class="summary-row"><span>Shipping</span><strong>${shipping === 0 ? "Free" : money(shipping)}</strong></div>
      <div class="summary-row total"><span>Total</span><strong>${money(total)}</strong></div>
      ${checkoutLink ? `<a class="btn btn-accent" style="width:100%;margin-top:14px" href="#/checkout">Checkout</a>` : ""}
    </aside>
  `;
}

function checkoutPage() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  return `
    <section class="section compact">
      <div class="container">
        <div class="section-head"><h1 class="page-title">Checkout</h1><p>Secure checkout with shipping, delivery, payment, and coupon controls.</p></div>
        <div class="grid" style="grid-template-columns:minmax(0,1fr) 360px">
          <form class="form-panel" data-checkout>
            <h3>Shipping Address</h3>
            <div class="form-grid">
              <label>First name<input class="field" required /></label>
              <label>Last name<input class="field" required /></label>
              <label>Email<input class="field" type="email" required /></label>
              <label>Phone<input class="field" required /></label>
              <label style="grid-column:1/-1">Address<input class="field" required /></label>
              <label>City<input class="field" required /></label>
              <label>Postal code<input class="field" required /></label>
            </div>
            <h3>Delivery Method</h3>
            <label class="check-line"><input type="radio" checked name="delivery" /> Standard delivery · 3-5 days</label>
            <label class="check-line"><input type="radio" name="delivery" /> Express delivery · 1-2 days</label>
            <h3>Payment Method</h3>
            <label class="check-line"><input type="radio" checked name="payment" /> Credit card</label>
            <label class="check-line"><input type="radio" name="payment" /> Cash on delivery</label>
            <button class="btn btn-accent" type="submit">${icon("lock")} Place Order</button>
          </form>
          ${summaryBlock(subtotal || 42, false)}
        </div>
      </div>
    </section>
  `;
}

function successPage() {
  state.cart = [];
  saveCart();
  return `
    <section class="section compact">
      <div class="container empty-state">
        <div>
          <span class="eyebrow">${icon("circle-check")} Order Confirmed</span>
          <h1 class="page-title">Thanks for your order.</h1>
          <p>Your HATIN order #HT2031 is confirmed. Estimated delivery: 3-5 business days.</p>
          <a class="btn btn-accent" href="#/shop">Continue Shopping</a>
        </div>
      </div>
    </section>
  `;
}

function authPage(type) {
  const titles = {
    login: "Login",
    register: "Create Account",
    forgot: "Forgot Password",
    reset: "Reset Password",
    adminLogin: "Admin Login",
  };
  return `
    <section class="section compact">
      <div class="container" style="max-width:520px">
        <form class="form-panel" data-auth>
          <span class="eyebrow">${type === "adminLogin" ? "Admin" : "Account"}</span>
          <h1 class="page-title">${titles[type]}</h1>
          ${type === "register" ? `<label>Full name<input class="field" required /></label>` : ""}
          ${type !== "reset" ? `<label>Email<input class="field" type="email" required /></label>` : ""}
          ${type !== "forgot" ? `<label>Password<input class="field" type="password" required /></label>` : ""}
          ${type === "register" || type === "reset" ? `<label>Confirm password<input class="field" type="password" required /></label>` : ""}
          <button class="btn btn-accent" type="submit">${titles[type]}</button>
          <div class="chip-row">
            <a class="chip" href="#/login">Login</a>
            <a class="chip" href="#/register">Register</a>
            <a class="chip" href="#/forgot">Forgot password</a>
          </div>
        </form>
      </div>
    </section>
  `;
}

function accountPage(view = "profile") {
  const nav = [
    ["profile", "User Profile", "user"],
    ["edit-profile", "Edit Profile", "settings"],
    ["change-password", "Change Password", "key-round"],
    ["orders", "My Orders", "package"],
    ["notifications", "Notifications", "bell"],
  ];
  return `
    <section class="section compact">
      <div class="container account-layout">
        <aside class="side-nav">
          ${nav.map(([key, label, ico]) => `<a class="${view === key ? "active" : ""}" href="#/${key}">${icon(ico)} ${label}</a>`).join("")}
        </aside>
        <div class="content-panel">
          ${accountContent(view)}
        </div>
      </div>
    </section>
  `;
}

function accountContent(view) {
  if (view === "orders") {
    return `<h1 class="page-title">My Orders</h1>${ordersTable()}`;
  }
  if (view === "edit-profile") {
    return `<h1 class="page-title">Edit Profile</h1>${profileForm("Save Changes")}`;
  }
  if (view === "change-password") {
    return `<h1 class="page-title">Change Password</h1>${passwordForm()}`;
  }
  if (view === "notifications") {
    return `<h1 class="page-title">Notifications</h1><div class="grid">${["Your order has shipped.", "Signal Orange is back in stock.", "You have a 15% birthday coupon."].map((text) => `<div class="line-item"><div>${icon("bell")}</div><strong>${text}</strong><span class="status info">New</span></div>`).join("")}</div>`;
  }
  return `<h1 class="page-title">User Profile</h1><p>Welcome back, HATIN member.</p>${profileForm("Update Profile")}`;
}

function profileForm(button) {
  return `
    <form class="form-panel" data-auth>
      <div class="form-grid">
        <label>Name<input class="field" value="Alex Nguyen" /></label>
        <label>Email<input class="field" value="alex@example.com" /></label>
        <label>Phone<input class="field" value="+84 900 000 000" /></label>
        <label>Style preference<input class="field" value="Minimal streetwear" /></label>
      </div>
      <button class="btn btn-accent" type="submit">${button}</button>
    </form>
  `;
}

function passwordForm() {
  return `
    <form class="form-panel" data-auth>
      <div class="form-grid">
        <label>Current password<input class="field" type="password" /></label>
        <label>New password<input class="field" type="password" /></label>
        <label>Confirm password<input class="field" type="password" /></label>
      </div>
      <button class="btn btn-accent" type="submit">Change Password</button>
    </form>
  `;
}

function ordersTable() {
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Order</th><th>Item</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${orders.map(([id, item, total, status, type]) => `<tr><td>${id}</td><td>${item}</td><td>${total}</td><td><span class="status ${type}">${status}</span></td><td><a href="#/order-detail">View</a></td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function adminPage(view = "dashboard") {
  const nav = [
    ["admin", "Dashboard", "layout-dashboard"],
    ["admin-products", "Products", "package"],
    ["admin-orders", "Orders", "shopping-cart"],
    ["admin-customers", "Customers", "users"],
    ["admin-inventory", "Inventory", "boxes"],
    ["admin-coupons", "Coupons", "badge-percent"],
    ["admin-blog", "Blog", "newspaper"],
    ["admin-permissions", "Permissions", "shield"],
    ["admin-settings", "Settings", "sliders-horizontal"],
  ];
  return `
    <section class="section compact">
      <div class="container admin-layout">
        <aside class="side-nav">
          ${nav.map(([key, label, ico]) => `<a class="${view === key ? "active" : ""}" href="#/${key}">${icon(ico)} ${label}</a>`).join("")}
        </aside>
        <div class="content-panel">
          ${adminContent(view)}
        </div>
      </div>
    </section>
  `;
}

function adminContent(view) {
  if (view === "admin") {
    return `
      <span class="eyebrow">Admin Dashboard</span>
      <h1 class="page-title">Sales Analytics</h1>
      <div class="admin-grid">
        ${metric("Revenue", "$18.4K", "trending-up")}
        ${metric("Orders", "428", "shopping-bag")}
        ${metric("Customers", "2.1K", "users")}
        ${metric("Products", "86", "package")}
      </div>
      <div class="chart" aria-label="Revenue chart">${[45, 76, 62, 88, 54, 96, 80, 104].map((h) => `<span class="bar" style="height:${h}%"></span>`).join("")}</div>
    `;
  }
  const title = {
    "admin-products": "Product Management",
    "admin-orders": "Order Management",
    "admin-customers": "Customer Management",
    "admin-inventory": "Inventory Management",
    "admin-coupons": "Coupon Management",
    "admin-blog": "Blog Management",
    "admin-permissions": "User Permission Management",
    "admin-settings": "Website Settings",
  }[view];
  return `
    <h1 class="page-title">${title}</h1>
    <div class="toolbar">
      <input class="field" placeholder="Search ${title.toLowerCase()}" />
      <button class="btn btn-accent">${icon("plus")} Add New</button>
    </div>
    ${adminTable(title)}
  `;
}

function metric(label, value, ico) {
  return `<article class="admin-card">${icon(ico)}<span>${label}</span><strong>${value}</strong></article>`;
}

function adminTable(title) {
  const rows = [
    ["Urban Curve", "Active", "Updated today", "$42.00"],
    ["Signal Orange", "Low Stock", "Yesterday", "$46.00"],
    ["Shadow Panel", "Draft", "Jun 24", "$48.00"],
  ];
  return `
    <div class="table-wrap">
      <table>
        <thead><tr><th>Name</th><th>Status</th><th>Updated</th><th>Value</th><th>Action</th></tr></thead>
        <tbody>
          ${rows.map((row, index) => `<tr><td>${row[0]}</td><td><span class="status ${index === 1 ? "warn" : "info"}">${row[1]}</span></td><td>${row[2]}</td><td>${row[3]}</td><td><button class="btn btn-outline btn-sm">Edit</button></td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function contentPage(type) {
  const copy = {
    about: ["About HATIN", "HATIN stands for hat, in style, and in yourself. Our mission is to help young people express confidence through premium daily accessories."],
    contact: ["Contact", "Send us a message, visit our showroom map, or browse support questions before contacting the team."],
    blog: ["Blog List", "Style guides, drop stories, product care, and streetwear inspiration from the HATIN journal."],
    "blog-detail": ["Blog Detail", "How to style a baseball cap with campus, office, and weekend outfits without losing your own identity."],
    promotions: ["Promotions", "Explore active offers, limited drops, bundles, countdown deals, and member rewards."],
    faq: ["FAQs", "Quick answers about sizing, shipping, returns, payments, and product care."],
    privacy: ["Privacy Policy", "We keep customer data secure and use it only to improve account, order, and shopping experiences."],
    terms: ["Terms and Conditions", "These terms explain orders, payments, promotions, account access, and acceptable website use."],
    shipping: ["Shipping Policy", "Standard delivery takes 3-5 business days. Express delivery is available for selected locations."],
    returns: ["Return Policy", "Returns are accepted within 14 days when items are unused, unworn, and in original packaging."],
    support: ["Customer Support Chat", "Start a conversation, select order support, product advice, returns, or agent handoff."],
    review: ["Review Submission", "Rate your product, add a comment, and upload optional photos from your fit."],
    compare: ["Compare Products", "Review fit, material, price, color options, and stock availability side by side."],
    recent: ["Recently Viewed", "Pick up where you left off with products you recently opened."],
    "order-detail": ["Order Detail", "Track fulfillment, shipping address, payment summary, invoice, and item details."],
    wishlist: ["Wishlist", "Your saved HATIN products are ready when you want to move them to cart."],
    search: ["Search Results", "Results for your query with filters, suggestions, and relevant categories."],
    "not-found": ["404 Page", "The page you are looking for is not available. Try searching or return home."],
    maintenance: ["Maintenance Page", "HATIN is temporarily offline for improvements. Please check back soon."],
  };
  const [title, text] = copy[type] || copy["not-found"];
  const showFaq = type === "faq" || type === "contact";
  return `
    <section class="section compact">
      <div class="container text-page">
        <span class="eyebrow">${type.replace("-", " ")}</span>
        <h1 class="page-title">${title}</h1>
        <p>${text}</p>
        ${type === "wishlist" ? productGrid(products.slice(0, 3)) : ""}
        ${type === "recent" || type === "search" ? productGrid(products.slice(1, 5)) : ""}
        ${type === "compare" ? compareTable() : ""}
        ${type === "support" ? supportChat() : ""}
        ${type === "review" ? reviewForm() : ""}
        ${type === "contact" ? contactForm() : ""}
        ${showFaq ? faqList() : ""}
        ${type === "blog" ? blogCards() : ""}
      </div>
    </section>
  `;
}

function compareTable() {
  return `
    <div class="table-wrap content-panel">
      <table>
        <thead><tr><th>Feature</th><th>Urban Curve</th><th>Signal Orange</th><th>Shadow Panel</th></tr></thead>
        <tbody>
          <tr><td>Price</td><td>$42</td><td>$46</td><td>$48</td></tr>
          <tr><td>Material</td><td>Cotton twill</td><td>Cotton blend</td><td>Premium canvas</td></tr>
          <tr><td>Fit</td><td>Adjustable</td><td>Curved brim</td><td>Structured</td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function supportChat() {
  return `
    <div class="content-panel">
      <div class="line-item"><div>${icon("bot")}</div><p>Hi, how can we help with your HATIN order today?</p><span></span></div>
      <div class="chip-row">
        <button class="chip">Track order</button>
        <button class="chip">Sizing help</button>
        <button class="chip">Return item</button>
        <button class="chip active">Talk to agent</button>
      </div>
      <input class="field" style="margin-top:16px" placeholder="Type your message..." />
    </div>
  `;
}

function reviewForm() {
  return `
    <form class="form-panel" data-auth>
      <label>Rating<select class="field"><option>5 stars</option><option>4 stars</option><option>3 stars</option></select></label>
      <label>Review title<input class="field" /></label>
      <label>Comment<textarea class="field" rows="5"></textarea></label>
      <button class="btn btn-accent">Submit Review</button>
    </form>
  `;
}

function contactForm() {
  return `
    <form class="form-panel" data-auth>
      <div class="form-grid">
        <label>Name<input class="field" /></label>
        <label>Email<input class="field" type="email" /></label>
        <label style="grid-column:1/-1">Message<textarea class="field" rows="5"></textarea></label>
      </div>
      <button class="btn btn-accent">Send Message</button>
    </form>
  `;
}

function faqList() {
  return `
    <div class="content-panel">
      ${["How do I choose my cap size?", "How long does shipping take?", "Can I return sale items?", "How do I clean my cap?"]
        .map((q) => `<div class="faq-item"><button>${q}${icon("chevron-down")}</button><div class="faq-answer">Use the product sizing guide, shipping details, and care notes on each product page. Our support team can help if you need extra guidance.</div></div>`)
        .join("")}
    </div>
  `;
}

function blogCards() {
  return `<div class="grid grid-3">${["How to style black caps", "The new orange accent", "Cap care basics"].map((title) => `<article class="content-panel"><span class="eyebrow">Journal</span><h3><a href="#/blog-detail">${title}</a></h3><p>3 min read</p></article>`).join("")}</div>`;
}

function emptyPage(title, text, cta, href) {
  return `
    <section class="section compact">
      <div class="container empty-state">
        <div>
          <h1 class="page-title">${title}</h1>
          <p>${text}</p>
          <a class="btn btn-accent" href="${href}">${cta}</a>
        </div>
      </div>
    </section>
  `;
}

function route() {
  const [path, param] = location.hash.replace("#/", "").split("/");
  const normalized = path || "";
  document.querySelectorAll(".desktop-nav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#/${normalized}`);
  });

  const routes = {
    "": homePage,
    home: homePage,
    shop: shopPage,
    cart: cartPage,
    checkout: checkoutPage,
    success: successPage,
    login: () => authPage("login"),
    register: () => authPage("register"),
    forgot: () => authPage("forgot"),
    reset: () => authPage("reset"),
    "admin-login": () => authPage("adminLogin"),
    profile: () => accountPage("profile"),
    account: () => accountPage("profile"),
    "edit-profile": () => accountPage("edit-profile"),
    "change-password": () => accountPage("change-password"),
    orders: () => accountPage("orders"),
    notifications: () => accountPage("notifications"),
    admin: () => adminPage("admin"),
    "admin-products": () => adminPage("admin-products"),
    "admin-orders": () => adminPage("admin-orders"),
    "admin-customers": () => adminPage("admin-customers"),
    "admin-inventory": () => adminPage("admin-inventory"),
    "admin-coupons": () => adminPage("admin-coupons"),
    "admin-blog": () => adminPage("admin-blog"),
    "admin-permissions": () => adminPage("admin-permissions"),
    "admin-settings": () => adminPage("admin-settings"),
  };

  if (normalized === "product") {
    app.innerHTML = productPage(param);
  } else {
    app.innerHTML = routes[normalized] ? routes[normalized]() : contentPage(normalized || "not-found");
  }
  window.scrollTo({ top: 0, behavior: "instant" });
  lucide.createIcons();
  bindPageEvents();
}

function addToCart(id) {
  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += state.qty;
  } else {
    state.cart.push({ id, qty: state.qty });
  }
  state.qty = 1;
  saveCart();
  toast("Added to cart");
}

function toast(message) {
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  document.body.append(node);
  setTimeout(() => node.remove(), 1800);
}

function bindPageEvents() {
  document.querySelectorAll("[data-add]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      addToCart(button.dataset.add);
    });
  });

  document.querySelectorAll("[data-wish]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      toast("Saved to wishlist");
    });
  });

  document.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      state.cart = state.cart.filter((item) => item.id !== button.dataset.remove);
      saveCart();
      route();
    });
  });

  document.querySelectorAll("[data-qty]").forEach((button) => {
    button.addEventListener("click", () => {
      state.qty = Math.max(1, state.qty + Number(button.dataset.qty));
      document.querySelector("#qtyValue").textContent = state.qty;
    });
  });

  document.querySelectorAll("[data-thumb]").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      document.querySelector("#mainPhoto").src = thumb.dataset.thumb;
      document.querySelectorAll("[data-thumb]").forEach((node) => node.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  document.querySelectorAll("[data-checkout]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      location.hash = "#/success";
    });
  });

  document.querySelectorAll("[data-auth], [data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      toast("Saved successfully");
    });
  });

  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => button.closest(".faq-item").classList.toggle("open"));
  });
}

document.querySelector("#menuToggle").addEventListener("click", () => document.querySelector("#mobileDrawer").classList.add("open"));
document.querySelector("#closeDrawer").addEventListener("click", () => document.querySelector("#mobileDrawer").classList.remove("open"));
document.querySelector("#mobileDrawer").addEventListener("click", (event) => {
  if (event.target.tagName === "A") document.querySelector("#mobileDrawer").classList.remove("open");
});

document.querySelector("#searchToggle").addEventListener("click", () => document.querySelector("#searchPanel").classList.add("open"));
document.querySelector("#closeSearch").addEventListener("click", () => document.querySelector("#searchPanel").classList.remove("open"));
document.querySelector("#globalSearch").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    location.hash = `#/search?q=${encodeURIComponent(event.target.value)}`;
    document.querySelector("#searchPanel").classList.remove("open");
  }
});

document.querySelector("#acceptCookies").addEventListener("click", () => {
  localStorage.setItem("hatin-cookies", "yes");
  document.querySelector("#cookieBanner").classList.add("hidden");
});

if (localStorage.getItem("hatin-cookies") === "yes") {
  document.querySelector("#cookieBanner").classList.add("hidden");
}

document.querySelector("#backTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", () => {
  document.querySelector("#backTop").classList.toggle("visible", window.scrollY > 600);
});

window.addEventListener("hashchange", route);
saveCart();
route();
