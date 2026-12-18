// Display the current year
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Get the saved cart
let cart = JSON.parse(localStorage.getItem("studyCornerCart")) || [];

// Save cart changes
function saveCart() {
    localStorage.setItem("studyCornerCart", JSON.stringify(cart));
}

// Update the cart count
function updateCartCount() {
    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        let totalItems = 0;

        for (let item of cart) {
            totalItems += item.quantity;
        }

        cartCount.textContent = totalItems;
    }
}

// Add products to the cart
const addCartButtons = document.querySelectorAll(".add-cart-btn");

addCartButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const id = button.dataset.id;
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(function(item) {
            return item.id === id;
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });
        }

        saveCart();
        updateCartCount();

        alert(name + " added to cart!");
    });
});

// Display products in the cart
function displayCart() {
    const cartItems = document.getElementById("cartItems");

    if (!cartItems) {
        return;
    }

    cartItems.innerHTML = "";

    let totalItems = 0;
    let totalAmount = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty.</h3>
                <p>Browse our products and add something you need!</p>
                <a href="products.html" class="btn">Shop Now</a>
            </div>
        `;
    }

    for (let item of cart) {
        const subtotal = item.price * item.quantity;

        totalItems += item.quantity;
        totalAmount += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>Price: ₱${item.price.toFixed(2)}</p>
                    <p>Subtotal: ₱${subtotal.toFixed(2)}</p>
                </div>

                <div class="cart-controls">
                    <button onclick="changeQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity('${item.id}', 1)">+</button>
                    <button class="remove-btn" onclick="removeItem('${item.id}')">
                        Remove
                    </button>
                </div>
            </div>
        `;
    }

    const totalItemsElement = document.getElementById("totalItems");
    const totalAmountElement = document.getElementById("totalAmount");

    if (totalItemsElement) {
        totalItemsElement.textContent = totalItems;
    }

    if (totalAmountElement) {
        totalAmountElement.textContent = "₱" + totalAmount.toFixed(2);
    }

    const checkoutBtn = document.getElementById("checkoutBtn");

    if (checkoutBtn) {
        checkoutBtn.style.display = cart.length === 0 ? "none" : "block";
    }

    updateCartCount();
}

// Change product quantity
function changeQuantity(id, amount) {
    const item = cart.find(function(product) {
        return product.id === id;
    });

    if (item) {
        item.quantity += amount;

        if (item.quantity <= 0) {
            cart = cart.filter(function(product) {
                return product.id !== id;
            });
        }
    }

    saveCart();
    displayCart();
}

// Remove a product
function removeItem(id) {
    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    saveCart();
    displayCart();
}

// Initialize the page
updateCartCount();
displayCart();

// Display the order summary on the billing page
function displayBillingSummary() {
    const billingItems = document.getElementById("billingItems");

    if (!billingItems) {
        return;
    }

    billingItems.innerHTML = "";

    let totalAmount = 0;

    for (let item of cart) {
        const subtotal = item.price * item.quantity;

        totalAmount += subtotal;

        billingItems.innerHTML += `
            <div class="billing-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₱${subtotal.toFixed(2)}</span>
            </div>
        `;
    }

    const billingTotal = document.getElementById("billingTotal");

    if (billingTotal) {
        billingTotal.textContent = "₱" + totalAmount.toFixed(2);
    }

    const billingForm = document.getElementById("billingForm");

    if (cart.length === 0 && billingForm) {
        billingForm.style.display = "none";

        billingItems.innerHTML = `
            <p>Your cart is empty. Please add products first.</p>
            <a href="products.html" class="btn">Browse Products</a>
        `;
    }
}

// Handle checkout
const billingForm = document.getElementById("billingForm");

if (billingForm) {
    billingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const customerName =
            document.getElementById("customerName").value;

        const paymentMethod =
            document.getElementById("paymentMethod").value;

        const confirmation =
            document.getElementById("orderConfirmation");

        if (!confirmation) {
            return;
        }

        confirmation.innerHTML = `
            <h3>Order Successfully Placed!</h3>
            <p id="confirmationName"></p>
            <p>Your order has been recorded.</p>
            <p id="confirmationPayment"></p>
            <a href="index.html" class="btn">Return to Home</a>
        `;

        document.getElementById("confirmationName").textContent =
            "Thank you, " + customerName + "!";

        document.getElementById("confirmationPayment").textContent =
            "Payment Method: " + paymentMethod;

        confirmation.style.display = "block";
        billingForm.style.display = "none";

        // Clear the cart after checkout
        cart = [];
        saveCart();
        updateCartCount();

        window.scrollTo(0, 0);
    });
}

// Initialize billing summary
displayBillingSummary();

// Handle contact form submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const contactName =
            document.getElementById("contactName").value;

        const confirmation =
            document.getElementById("contactConfirmation");

        confirmation.textContent =
            "Thank you, " + contactName + "! Your message has been received.";

        contactForm.reset();
    });
}

// Handle account sign in and sign out

const accountForm = document.getElementById("accountForm");
const accountStatus = document.getElementById("accountStatus");
const welcomeMessage = document.getElementById("welcomeMessage");
const logoutBtn = document.getElementById("logoutBtn");

// Display the current account
function displayAccount() {
    const savedUser = JSON.parse(
        localStorage.getItem("studyCornerUser")
    );

    if (savedUser) {
        if (accountForm) {
            accountForm.style.display = "none";
        }

        if (accountStatus) {
            accountStatus.style.display = "block";
        }

        if (welcomeMessage) {
            welcomeMessage.textContent =
                "You are signed in as " + savedUser.name +
                " (" + savedUser.email + ").";
        }

    } else {
        if (accountForm) {
            accountForm.style.display = "flex";
        }

        if (accountStatus) {
            accountStatus.style.display = "none";
        }
    }
}

// Sign in
if (accountForm) {
    accountForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name =
            document.getElementById("accountName").value;

        const email =
            document.getElementById("accountEmail").value;

        const user = {
            name: name,
            email: email
        };

        localStorage.setItem(
            "studyCornerUser",
            JSON.stringify(user)
        );

        displayAccount();
    });
}

// Sign out
if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
        localStorage.removeItem("studyCornerUser");

        displayAccount();
    });
}

// Initialize account page
displayAccount();
