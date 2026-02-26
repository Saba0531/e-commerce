const cartWrapper = document.getElementById("cart-products");
const clearBtn = document.getElementById("clear-cart");

function loadCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartWrapper.innerHTML = "";

    if (!cart.length) {
        cartWrapper.innerHTML = "<p>Your cart is empty</p>";
        return;
    }

    cart.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("cart-product");
        div.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>$${product.price}</p>
            <button class="remove-btn">Remove</button>
        `;

        const removeBtn = div.querySelector(".remove-btn");
        removeBtn.addEventListener("click", () => {
            removeFromCart(product.id);
        });

        cartWrapper.appendChild(div);
    });
}

const burgerCart = document.getElementById("burger-cart");
const dropdownCart = document.getElementById("dropdown-cart");

if (burgerCart && dropdownCart) {
    burgerCart.addEventListener("click", () => {
        dropdownCart.classList.toggle("active");
        burgerCart.classList.toggle("active");
    });
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(p => p.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        localStorage.removeItem("cart");
        loadCart();
    });
}

loadCart();