const productPrices = {
    "shto-buqeta": 30,
    "shto-trendafila": 2.5,
    "shto-bime": 25,
    "shto-orkide": 35
};

const cartKey = "enanda-cart";
const cartCount = document.querySelector("#numri-porosise");
const cartList = document.querySelector("#lista-porosise");
const cartTotal = document.querySelector("#total");
const clearCartButton = document.querySelector("#zbraz-porosine");
const productNotice = document.querySelector("#njoftimi");

const customerName = document.querySelector("#order-form #name");
const customerPhone = document.querySelector("#order-form #phone");

if (customerName && customerPhone) {
    const signedInEmail = localStorage.getItem("loggedIn");
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (signedInEmail) {
        for (const user of users) {
            if (user.email === signedInEmail) {
                customerName.value = user.name || "";
                customerPhone.value = user.phone || "";
                break;
            }
        }
    }
}

function readCart() {
    try {
        const storedCart = JSON.parse(localStorage.getItem(cartKey) || "[]");
        if (!Array.isArray(storedCart)) {
            return [];
        }

        return storedCart
            .filter((item) => item
                && productPrices[item.id] !== undefined
                && typeof item.name === "string"
                && Number.isInteger(item.quantity)
                && item.quantity > 0)
            .map((item) => ({
                id: item.id,
                name: item.name,
                price: productPrices[item.id],
                quantity: item.quantity
            }));
    } catch {
        return [];
    }
}

let cart = readCart();

function saveCart() {
    try {
        localStorage.setItem(cartKey, JSON.stringify(cart));
    } catch {
    }
    renderCart();
}

function renderCart() {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartCount) {
        cartCount.textContent = itemCount;
    }

    if (!cartList || !cartTotal) {
        return;
    }

    cartList.replaceChildren();

    if (cart.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "Porosia juaj është ende bosh.";
        cartList.appendChild(emptyMessage);
    }

    cart.forEach((item) => {
        const row = document.createElement("div");
        const name = document.createElement("span");
        const price = document.createElement("strong");
        const removeButton = document.createElement("button");

        row.className = "rreshti-porosise";
        name.textContent = `${item.name} × ${item.quantity}`;
        price.textContent = `${(item.price * item.quantity).toFixed(2)} €`;
        removeButton.type = "button";
        removeButton.textContent = "Hiq";
        removeButton.setAttribute("aria-label", `Hiq ${item.name} nga porosia`);
        removeButton.addEventListener("click", () => {
            cart = cart.filter((cartItem) => cartItem.id !== item.id);
            saveCart();
        });

        row.append(name, price, removeButton);
        cartList.appendChild(row);
    });

    cartTotal.textContent = `Totali: ${total.toFixed(2)} €`;

    if (clearCartButton) {
        clearCartButton.disabled = cart.length === 0;
    }
}

document.querySelectorAll(".produktet .shto[id]").forEach((button) => {
    button.addEventListener("click", () => {
        const product = button.closest(".produktet");
        const price = productPrices[button.id];

        if (!product || price === undefined) {
            return;
        }

        const item = cart.find((cartItem) => cartItem.id === button.id);

        if (item) {
            item.quantity += 1;
        } else {
            cart.push({
                id: button.id,
                name: product.querySelector("h3").textContent.trim(),
                price,
                quantity: 1
            });
        }

        saveCart();

        if (productNotice) {
            productNotice.textContent = `${product.querySelector("h3").textContent.trim()} u shtua në porosi.`;
        }
    });
});

const categoryButtons = document.querySelectorAll(".Filtre [data-kategoria]");
const productCards = document.querySelectorAll(".lista-produkteve .produktet");

categoryButtons.forEach((categoryButton) => {
    categoryButton.addEventListener("click", () => {
        const category = categoryButton.dataset.kategoria;

        categoryButtons.forEach((button) => {
            button.classList.toggle("aktiv", button === categoryButton);
        });

        productCards.forEach((product) => {
            product.hidden = category !== "krejt" && product.dataset.kategoria !== category;
        });
    });
});

if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
        cart = [];
        saveCart();
    });
}

renderCart();

const paymentSelect = document.querySelector("#payment");
const bankInfo = document.querySelector("#bank-info");
const orderForm = document.querySelector("#order-form");
const orderMessage = document.querySelector("#message");

if (paymentSelect && bankInfo && orderForm && orderMessage) {
    bankInfo.hidden = paymentSelect.value !== "online";

    paymentSelect.addEventListener("change", () => {
        bankInfo.hidden = paymentSelect.value !== "online";
        orderMessage.textContent = "";
    });

    orderForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (cart.length === 0) {
            orderMessage.textContent = "Shtoni së paku një produkt para se të dërgoni porosinë.";
            return;
        }

        if (!orderForm.checkValidity()) {
            orderForm.reportValidity();
            return;
        }

        orderMessage.textContent = paymentSelect.value === "online"
            ? "Porosia u plotësua. Ju lutemi, ndiqni udhëzimet e pagesës."
            : "Porosia u plotësua. Pagesën e bëni kur ta merrni porosinë.";
    });
}
