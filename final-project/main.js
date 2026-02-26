const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const applyBtn = document.getElementById("applyFilters");
const productsWrapper = document.getElementById("products");
const nextBtn = document.getElementById("nextPage");
const prevBtn = document.getElementById("prevPage");
const productWrapper = document.getElementById("product-detail-wrapper");

let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const limit = 12;

const burger = document.querySelector(".burger");
const dropdown = document.querySelector(".dropdown, .dropdown-menu");

if (burger && dropdown) {
    burger.addEventListener("click", () => {
        dropdown.classList.toggle("active");
        burger.classList.toggle("active");
    });
}

function loadAllProducts() {
    fetch(`https://dummyjson.com/products?limit=100`)
        .then(res => res.json())
        .then(data => {
            allProducts = data.products;
            populateCategories();
            filteredProducts = [...allProducts];
            renderProducts();
        });
}

function populateCategories() {
    if (!categorySelect) return;
    const categories = [...new Set(allProducts.map(p => p.category))];
    categories.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
        categorySelect.appendChild(option);
    });
}
function renderProducts() {
    if (!productsWrapper) return;
    productsWrapper.innerHTML = "";
    const start = (currentPage - 1) * limit;
    const pageProducts = filteredProducts.slice(start, start + limit);
    if (!pageProducts.length) {
        productsWrapper.innerHTML = "<h2>No products found</h2>";
        return;
    }
    pageProducts.forEach(el => {
        const product = document.createElement("div");
        product.classList.add("product-card");
        product.innerHTML = `
            <img src="${el.thumbnail}">
            <h3>${el.title}</h3>
            <p>$${el.price}</p>
            <div class="product-buttons">
                <button class="add-to-cart">Add to Cart</button>
                <button class="buy-btn">Buy Now</button>
            </div>
        `;
        const buyBtn = product.querySelector(".buy-btn");
        if (buyBtn) buyBtn.addEventListener("click", () => {
            window.location.href = `product-detail.html?id=${el.id}`;
        });
        const addBtn = product.querySelector(".add-to-cart");
        if (addBtn) addBtn.addEventListener("click", () => {
            addToCart(el);
        });
        productsWrapper.appendChild(product);
    });
}
if (applyBtn) {
    applyBtn.addEventListener("click", () => {
        const search = searchInput.value.toLowerCase();
        const category = categorySelect.value;
        const min = parseFloat(minPriceInput.value);
        const max = parseFloat(maxPriceInput.value);
        filteredProducts = allProducts.filter(p => {
            return (!search || p.title.toLowerCase().includes(search)) &&
                   (!category || p.category === category) &&
                   (isNaN(min) || p.price >= min) &&
                   (isNaN(max) || p.price <= max);
        });
        currentPage = 1;
        renderProducts();
    });
}

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find(p => p.id === product.id);
    if (!existing) {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert(`${product.title} added to cart`);
    } else {
        alert(`${product.title} is already in the cart`);
    }
}

if(nextBtn){
    nextBtn.addEventListener("click", () => {
        if ((currentPage * limit) < filteredProducts.length) {
            currentPage++;
            renderProducts();
        }
    });
}

if(prevBtn){
    prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderProducts();
        }
    });
}

if (productWrapper) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (id) {
        fetch(`https://dummyjson.com/products/${id}`)
            .then(res => res.json())
            .then(product => {
                productWrapper.innerHTML = `
                    <div class="product-detail-card">
                        <img src="${product.thumbnail}" alt="${product.title}">
                        <h1>${product.title}</h1>
                        <p class="price">$${product.price}</p>
                        <p class="description">${product.description}</p>
                        <p class="category"><strong>Category:</strong> ${product.category}</p>
                        <div class="product-buttons">
                            <button class="add-to-cart">Add to Cart</button>
                            <button class="buy-now">Buy Now</button>
                        </div>
                    </div>
                `;

                const addBtn = productWrapper.querySelector(".add-to-cart");
                if (addBtn) addBtn.addEventListener("click", () => {
                    addToCart(product);
                });

                const buyBtn = productWrapper.querySelector(".buy-now");
                if (buyBtn) buyBtn.addEventListener("click", () => {
                    alert(`Proceed to buy ${product.title} (demo)`);
                });
            })
            .catch(() => {
                productWrapper.innerHTML = "<h2>Product not found</h2>";
            });
    }
}
loadAllProducts();

document.addEventListener("DOMContentLoaded", () => {

    const signInForm = document.getElementById("signin");
    const signUpForm = document.getElementById("signup");

    

    if (signInForm) {
        signInForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = signInForm.querySelector('input[name="email"]').value.trim();
            const password = signInForm.querySelector('input[name="password"]').value.trim();

            if (!email || !password) {
                alert("Please enter email and password!");
                return;
            }

            const users = JSON.parse(localStorage.getItem("users")) || [];

            const user = users.find(user => 
                user.email === email && user.password === password
            );

            if (!user) {
                alert("Invalid email or password!");
                return;
            }

            sessionStorage.setItem("loggedInUser", JSON.stringify(user));

            alert("Login successful!");
            window.location.href = "main.html";
        });
    }

    

    if (signUpForm) {
        signUpForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const username = signUpForm.querySelector('input[name="username"]').value.trim();
            const email = signUpForm.querySelector('input[name="email"]').value.trim();
            const password = signUpForm.querySelector('input[name="password"]').value.trim();

            if (!username || !email || !password) {
                alert("Please fill in all fields!");
                return;
            }

            if (username.length < 3) {
                alert("Username must be at least 3 characters long!");
                return;
            }

            if (password.length < 6) {
                alert("Password must be at least 6 characters long!");
                return;
            }

            const users = JSON.parse(localStorage.getItem("users")) || [];

            const existingUser = users.find(user => user.email === email);
            if (existingUser) {
                alert("User with this email already exists!");
                return;
            }

            users.push({ username, email, password });
            localStorage.setItem("users", JSON.stringify(users));

            alert("Account created successfully!");
            window.location.href = "sign-in.html";
        });
}

});