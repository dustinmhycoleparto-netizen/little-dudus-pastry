
/* =====================================
   LITTLE DUDU'S PASTRY
   JavaScript Functionality
===================================== */

"use strict";

// 1. PRODUCT DATA
// Each product is stored as an object inside an array.

const products = [
    {
        id: 1,
        name: "Red Velvet Cake",
        category: "cakes",
        categoryLabel: "Signature Cake",
        description: "Soft cocoa layers with a smooth cream cheese finish.",
        price: 185,
        image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=900&q=85",
        tag: "Bestseller"
    },
    {
        id: 2,
        name: "Classic Cheesecake",
        category: "cheesecakes",
        categoryLabel: "Cheesecake",
        description: "Rich, creamy cheesecake with a buttery crumb base.",
        price: 195,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85",
        tag: "Customer Favorite"
    },
    {
        id: 3,
        name: "Strawberry Shortcake",
        category: "cakes",
        categoryLabel: "Fresh and Fruity",
        description: "Fluffy vanilla sponge, cream, and sweet strawberries.",
        price: 175,
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85",
        tag: "Fresh Pick"
    },
    {
        id: 4,
        name: "Chocolate Fudge Cake",
        category: "cakes",
        categoryLabel: "Chocolate Cake",
        description: "Moist chocolate cake finished with silky ganache.",
        price: 180,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
        tag: "Rich and Lovely"
    },
    {
        id: 5,
        name: "Blueberry Cheesecake",
        category: "cheesecakes",
        categoryLabel: "Cheesecake",
        description: "Creamy cheesecake topped with a bright berry swirl.",
        price: 205,
        image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=900&q=85",
        tag: "A Little Fruity"
    },
    {
        id: 6,
        name: "Vanilla Cupcakes",
        category: "pastries",
        categoryLabel: "Little Treats",
        description: "Tender vanilla cupcakes with a soft buttercream swirl.",
        price: 95,
        image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85",
        tag: "Perfect for Sharing"
    }
];


// 2. APPLICATION VARIABLES

let activeCategory = "all";
let cart = [];

const productGrid = document.getElementById("productGrid");
const filterList = document.getElementById("filterList");
const menuCount = document.getElementById("menuCount");

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

const toast = document.getElementById("toast");


// 3. PRICE FORMAT FUNCTION

function formatPrice(amount) {
    return new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP"
    }).format(amount);
}


// 4. DISPLAY PRODUCTS

function displayProducts() {

    let visibleProducts;

    if (activeCategory === "all") {
        visibleProducts = products;
    } else {
        visibleProducts = products.filter(product =>
            product.category === activeCategory
        );
    }

    menuCount.textContent =
        `${visibleProducts.length} lovely treats`;

    if (visibleProducts.length === 0) {
        productGrid.innerHTML =
            '<p class="no-products">No treats found in this category.</p>';
        return;
    }

    productGrid.innerHTML = visibleProducts.map(product => `
        <article class="product-card">

            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy">

                <span class="product-label">
                    ${product.tag}
                </span>
            </div>

            <div class="product-info">

                <p class="product-category">
                    ${product.categoryLabel}
                </p>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-bottom">

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button
                        class="add-button"
                        data-add="${product.id}"
                        type="button">
                        + Add to Bag
                    </button>

                </div>
            </div>
        </article>
    `).join("");
}


// 5. PRODUCT CATEGORY FILTERING

filterList.addEventListener("click", function(event) {

    const selectedButton = event.target.closest("[data-category]");

    if (!selectedButton) {
        return;
    }

    activeCategory = selectedButton.dataset.category;

    const buttons = filterList.querySelectorAll(".filter-button");

    buttons.forEach(button => {
        button.classList.toggle(
            "active",
            button === selectedButton
        );
    });

    displayProducts();
});


// 6. ADD PRODUCTS TO CART

productGrid.addEventListener("click", function(event) {

    const addButton = event.target.closest("[data-add]");

    if (!addButton) {
        return;
    }

    const productId = Number(addButton.dataset.add);

    const existingItem = cart.find(item =>
        item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    updateCart();

    showToast("A sweet treat was added to your bag!");
});


// 7. CALCULATE TOTAL CART QUANTITY

function getCartQuantity() {

    return cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

}


// 8. CALCULATE CART SUBTOTAL

function getCartSubtotal() {

    return cart.reduce((total, item) => {

        const product = products.find(productItem =>
            productItem.id === item.id
        );

        return total + (product.price * item.quantity);

    }, 0);

}


// 9. UPDATE SHOPPING CART

function updateCart() {

    cartCount.textContent = getCartQuantity();

    cartTotal.textContent =
        formatPrice(getCartSubtotal());

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="cart-empty">
                Your treat bag is waiting for something sweet. ♡
            </p>
        `;

        return;
    }

    cartItems.innerHTML = cart.map(item => {

        const product = products.find(productItem =>
            productItem.id === item.id
        );

        return `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div>
                    <h3>${product.name}</h3>

                    <span class="cart-item-price">
                        ${formatPrice(product.price * item.quantity)}
                    </span>

                    <div class="quantity-control">

                        <button
                            type="button"
                            data-quantity="${product.id}"
                            data-change="-1">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            type="button"
                            data-quantity="${product.id}"
                            data-change="1">
                            +
                        </button>

                    </div>
                </div>

                <button
                    class="remove-item"
                    type="button"
                    data-remove="${product.id}">
                    ×
                </button>

            </div>
        `;

    }).join("");

}


// 10. CHANGE QUANTITY AND REMOVE PRODUCTS

cartItems.addEventListener("click", function(event) {

    const quantityButton =
        event.target.closest("[data-quantity]");

    const removeButton =
        event.target.closest("[data-remove]");

    if (quantityButton) {

        const productId = Number(
            quantityButton.dataset.quantity
        );

        const change = Number(
            quantityButton.dataset.change
        );

        const item = cart.find(cartItem =>
            cartItem.id === productId
        );

        if (item) {

            item.quantity += change;

            if (item.quantity <= 0) {

                cart = cart.filter(cartItem =>
                    cartItem.id !== productId
                );

            }
        }
    }

    if (removeButton) {

        const productId = Number(
            removeButton.dataset.remove
        );

        cart = cart.filter(item =>
            item.id !== productId
        );

        showToast("Treat removed from your bag.");
    }

    updateCart();

});


// 11. OPEN AND CLOSE SHOPPING CART

function openCart() {

    cartDrawer.classList.add("open");
    cartOverlay.classList.add("visible");

    document.body.classList.add("drawer-open");

}

function closeCart() {

    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("visible");

    document.body.classList.remove("drawer-open");

}

document.getElementById("openCart")
    .addEventListener("click", openCart);

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);


// 12. ORDER INQUIRY MODAL

const orderModal = document.getElementById("orderModal");
const orderForm = document.getElementById("orderForm");
const orderResult = document.getElementById("orderResult");

function closeOrderModal() {

    orderModal.classList.remove("visible");

    document.body.classList.remove("modal-open");

}

document.getElementById("checkoutButton")
    .addEventListener("click", function() {

        if (cart.length === 0) {

            showToast("Add a treat to your bag first.");
            return;

        }

        closeCart();

        orderResult.classList.remove("visible");
        orderResult.innerHTML = "";

        orderForm.hidden = false;

        orderModal.classList.add("visible");

        document.body.classList.add("modal-open");

    });

document.getElementById("closeOrder")
    .addEventListener("click", closeOrderModal);

orderModal.addEventListener("click", function(event) {

    if (event.target === orderModal) {
        closeOrderModal();
    }

});


// 13. SET MINIMUM PICKUP DATE

const pickupDate = document.getElementById("pickupDate");

const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

pickupDate.min = localToday;


// 14. PREPARE ORDER SUMMARY

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!orderForm.reportValidity()) {
        return;
    }

    if (cart.length === 0) {
        showToast("Your treat bag is empty.");
        closeOrderModal();
        return;
    }

    const name =
        document.getElementById("customerName").value.trim();

    const contact =
        document.getElementById("customerContact").value.trim();

    const date = pickupDate.value;

    const notes =
        document.getElementById("orderNotes").value.trim();

    const orderLines = cart.map(item => {

        const product = products.find(productItem =>
            productItem.id === item.id
        );

        return `${item.quantity} x ${product.name} - ${
            formatPrice(product.price * item.quantity)
        }`;

    });

    const summary = [

        "LITTLE DUDU'S PASTRY - ORDER INQUIRY",
        "-----------------------------------",
        `Name: ${name}`,
        `Contact: ${contact}`,
        `Preferred Pickup Date: ${date}`,
        "",
        "ORDER DETAILS",
        ...orderLines,
        "",
        `Sample Subtotal: ${formatPrice(getCartSubtotal())}`,
        `Notes: ${notes || "None"}`,
        "",
        "This is a student website demonstration.",
        "The order has not been sent to a real bakery."

    ].join("\n");

    orderResult.textContent = summary;

    orderResult.classList.add("visible");

    orderForm.hidden = true;

    // Create a button for copying the order summary.

    const copyButton = document.createElement("button");

    copyButton.type = "button";
    copyButton.className = "copy-order";
    copyButton.textContent = "Copy Order Summary";

    copyButton.addEventListener("click", async function() {

        try {

            await navigator.clipboard.writeText(summary);

            showToast("Order summary copied!");

        } catch (error) {

            showToast("Copy is unavailable in this browser.");

        }

    });

    orderResult.appendChild(copyButton);

});


// 15. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function() {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.textContent = isOpen ? "×" : "☰";

});

mainNav.addEventListener("click", function(event) {

    if (event.target.closest("a")) {

        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


// 16. NOTIFICATION MESSAGE

let toastTimeout;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(function() {

        toast.classList.remove("show");

    }, 2400);

}


// 17. CLOSE OPEN ELEMENTS USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeCart();
        closeOrderModal();

        mainNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


// 18. INITIALIZE WEBSITE

displayProducts();
updateCart();
