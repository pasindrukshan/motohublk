
/* =========================================
   MOTOHUB LK - MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. HERO SLIDESHOW
    ===================================== */

    const hero = document.querySelector(".hero-slideshow");

    if (hero) {
        const slides = Array.from(
            hero.querySelectorAll(".hero-slide")
        );

        const dots = Array.from(
            hero.querySelectorAll(".hero-dot")
        );

        const previousButton = hero.querySelector(".hero-prev");
        const nextButton = hero.querySelector(".hero-next");

        let currentSlide = 0;
        let slideshowTimer = null;

        const slideInterval = 5000;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        function showSlide(index) {
            if (slides.length === 0) return;

            currentSlide = (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {
                const isActive = i === currentSlide;

                slide.classList.toggle("active", isActive);
                slide.setAttribute("aria-hidden", String(!isActive));
            });

            dots.forEach(function (dot, i) {
                const isActive = i === currentSlide;

                dot.classList.toggle("active", isActive);

                if (isActive) {
                    dot.setAttribute("aria-current", "true");
                } else {
                    dot.setAttribute("aria-current", "false");
                }
            });
        }

        function stopSlideshow() {
            if (slideshowTimer !== null) {
                clearInterval(slideshowTimer);
                slideshowTimer = null;
            }
        }

        function startSlideshow() {
            stopSlideshow();

            if (reduceMotion.matches || document.hidden) return;

            slideshowTimer = setInterval(function () {
                showSlide(currentSlide + 1);
            }, slideInterval);
        }

        function goToSlide(index) {
            showSlide(index);
            startSlideshow();
        }

        if (previousButton) {
            previousButton.addEventListener("click", function () {
                goToSlide(currentSlide - 1);
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", function () {
                goToSlide(currentSlide + 1);
            });
        }

        dots.forEach(function (dot, index) {
            dot.addEventListener("click", function () {
                goToSlide(index);
            });
        });

        

        // Pause when the page is hidden.
        document.addEventListener("visibilitychange", function () {
            if (document.hidden) {
                stopSlideshow();
            } else {
                startSlideshow();
            }
        });

        // Handle changes to the reduced-motion preference.
        reduceMotion.addEventListener("change", function () {
            if (reduceMotion.matches) {
                stopSlideshow();
            } else {
                startSlideshow();
            }
        });

        // Show the first slide immediately.
        showSlide(0);

        // Automatically change slides every 5 seconds.
        slideshowTimer = setInterval(function () {
            showSlide(currentSlide + 1);
        }, 5000);
    }


    /* =====================================
       2. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function closeMenu() {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        }

        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        // Close the mobile menu after selecting a navigation link.
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        // Close the mobile menu if the screen becomes wider.
        window.addEventListener("resize", function () {
            if (window.innerWidth > 760) {
                closeMenu();
            }
        });
    }


    /* =====================================
       3. VEHICLE FINDER
    ===================================== */

    const vehicleForm = document.getElementById("vehicleForm");
    const vehicleFeedback = document.getElementById("vehicleFeedback");

    if (vehicleForm && vehicleFeedback) {
        vehicleForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const type = document.getElementById("vehicleType").value;
            const make = document.getElementById("vehicleMake").value;
            const model = document.getElementById("vehicleModel")
                .value.trim();

            if (!type || !make || !model) {
                vehicleFeedback.textContent =
                    "Please complete all vehicle details.";
                return;
            }

            vehicleFeedback.textContent =
                "Your vehicle: " + make + " " + model + " (" + type +
                "). This demo is ready for a compatible-parts search feature.";

            // This is a frontend demonstration.
            // No real parts database is connected yet.
        });
    }


    /* =====================================
       4. PART SEARCH
    ===================================== */

    const partSearchForm = document.getElementById("partSearchForm");
    const partSearch = document.getElementById("partSearch");
    const searchFeedback = document.getElementById("searchFeedback");
    const productCards = Array.from(
        document.querySelectorAll(".product-card")
    );
    const noProductsMessage = document.getElementById("noProductsMessage");

    let selectedCategory = "all";

    function filterProducts() {
        if (!partSearch) return;

        const searchTerm = partSearch.value.trim().toLowerCase();

        let visibleCount = 0;

        productCards.forEach(function (card) {
            const productName = (
                card.dataset.name + " " + card.textContent
            ).toLowerCase();

            const productCategory = card.dataset.category;

            const matchesSearch = productName.includes(searchTerm);

            const matchesCategory =
                selectedCategory === "all" ||
                productCategory === selectedCategory;

            const shouldShow = matchesSearch && matchesCategory;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }
        });

        if (noProductsMessage) {
            noProductsMessage.hidden = visibleCount !== 0;
        }

        if (searchFeedback) {
            if (searchTerm || selectedCategory !== "all") {
                searchFeedback.textContent =
                    visibleCount + (visibleCount === 1
                        ? " demo item found."
                        : " demo items found.");
            } else {
                searchFeedback.textContent = "";
            }
        }
    }

    if (partSearchForm && partSearch) {
        partSearchForm.addEventListener("submit", function (event) {
            event.preventDefault();
            filterProducts();

            document.getElementById("products").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

        // Update results as the customer types.
        partSearch.addEventListener("input", filterProducts);
    }


    /* =====================================
       5. CATEGORY SHORTCUTS
    ===================================== */

    const categoryLinks = document.querySelectorAll(
        "[data-category-link]"
    );

    categoryLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            const category = link.dataset.categoryLink;

            selectedCategory = category || "all";

            // Reset the text search so the category is easy to see.
            if (partSearch) {
                partSearch.value = "";
            }

            filterProducts();
        });
    });


    /* =====================================
       6. REQUEST-A-PART DEMO FORM
    ===================================== */

    const requestForm = document.getElementById("requestForm");
    const requestFeedback = document.getElementById("requestFeedback");

    if (requestForm && requestFeedback) {
        requestForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("requestName")
                .value.trim();

            const vehicle = document.getElementById("requestVehicle").value;

            const part = document.getElementById("requestPart")
                .value.trim();

            if (!name || !vehicle || !part) {
                requestFeedback.textContent =
                    "Please complete all required fields.";
                return;
            }

            requestFeedback.textContent =
                "Demo request prepared for " + name + ": " + part +
                " (" + vehicle + "). No request was sent to a server.";

            // Clear the form after the demonstration submission.
            requestForm.reset();
        });
    }


    /* =====================================
       7. AUTOMATIC FOOTER YEAR
    ===================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================
       8. ACTIVE NAVIGATION LINKS
    ===================================== */

    const pageSections = document.querySelectorAll(
        "main section[id]"
    );

    const mainNavLinks = document.querySelectorAll(
        ".nav-links .nav-link"
    );

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;

                    mainNavLinks.forEach(function (link) {
                        const isCurrent =
                            link.getAttribute("href") ===
                            "#" + entry.target.id;

                        link.classList.toggle("active", isCurrent);
                    });
                });
            },
            {
                rootMargin: "-30% 0px -60% 0px",
                threshold: 0
            }
        );

        pageSections.forEach(function (section) {
            sectionObserver.observe(section);
        });
    }

});



/* =====================================
   9. SHOP PAGE FUNCTIONALITY
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const productGrid = document.getElementById("shop-product-grid");

    // Run only on the Shop page
    if (!productGrid) return;

    const products = Array.from(
        productGrid.querySelectorAll(".product-card")
    );

    const filterButtons = document.querySelectorAll(".filter-btn");

    const searchInput = document.getElementById("shop-search");

    const sortSelect = document.getElementById("sort-products");

    const productCount = document.getElementById("product-count");

    const noProducts = document.getElementById("no-products");


    // Store the original product order
    const originalProducts = [...products];


    /* =====================================
       UPDATE PRODUCT COUNT
    ===================================== */

    function updateProductCount(visibleCount) {

        if (productCount) {
            productCount.textContent =
                `${visibleCount} Products available`;
        }

    }


    /* =====================================
       FILTER PRODUCTS
    ===================================== */

    function filterProducts() {

        const activeButton = document.querySelector(
            ".filter-btn.active"
        );

        const selectedCategory = activeButton
            ? activeButton.dataset.category
            : "all";

        const searchText = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        let visibleCount = 0;


        products.forEach(product => {

            const productCategory = product.dataset.category;

            const productName = product.querySelector(
                ".product-name"
            ).textContent.toLowerCase();

            const productCategoryName = product.querySelector(
                ".product-category"
            ).textContent.toLowerCase();


            // Check selected category
            const matchesCategory =
                selectedCategory === "all" ||
                selectedCategory === productCategory;


            // Check search text
            const matchesSearch =
                productName.includes(searchText) ||
                productCategoryName.includes(searchText);


            // Display or hide product
            const shouldShow =
                matchesCategory && matchesSearch;

            product.style.display = shouldShow ? "" : "none";


            if (shouldShow) {
                visibleCount++;
            }

        });


        // Update product count
        updateProductCount(visibleCount);


        // Show or hide No Products Found message
        if (noProducts) {

            noProducts.style.display =
                visibleCount === 0 ? "block" : "none";

        }

    }


    /* =====================================
       CATEGORY FILTERING
    ===================================== */

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            // Update active category
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");


            // Apply filtering
            filterProducts();

        });

    });


    /* =====================================
       LIVE PRODUCT SEARCH
    ===================================== */

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            filterProducts();

        });

    }


    /* =====================================
       PRICE SORTING
    ===================================== */

    function getProductPrice(product) {

        return Number(
            product.querySelector(".product-price")
                .textContent.replace(/[^\d.]/g, "")
        );

    }


    if (sortSelect) {

        sortSelect.addEventListener("change", function () {

            const sortValue = this.value;

            let sortedProducts = [...originalProducts];


            if (sortValue === "low-high") {

                sortedProducts.sort((a, b) => {
                    return getProductPrice(a) - getProductPrice(b);
                });

            }

            else if (sortValue === "high-low") {

                sortedProducts.sort((a, b) => {
                    return getProductPrice(b) - getProductPrice(a);
                });

            }


            // Restore original order when Default is selected
            sortedProducts.forEach(product => {
                productGrid.appendChild(product);
            });


            // Reapply category and search filters
            filterProducts();

        });

    }


    /* =====================================
       INITIAL PRODUCT DISPLAY
    ===================================== */

    filterProducts();

});



/* =====================================
   10. PRODUCT DETAILS PAGE
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Product database for the frontend demo
    const productData = {

        "front-brake-pads": {
            name: "Front Brake Pads",
            category: "CAR PARTS",
            price: 4500,
            stock: "In Stock",
            image: "images/products/car-brake-pads.jpg",
            description: "Front brake pads designed to provide reliable braking performance and smooth stopping for compatible vehicles."
        },

        "car-oil-filter": {
            name: "Car Oil Filter",
            category: "CAR PARTS",
            price: 2200,
            stock: "In Stock",
            image: "images/products/car-oil-filter.jpg",
            description: "A replacement oil filter designed to help remove contaminants from engine oil and support engine protection."
        },

        "motorcycle-chain-kit": {
            name: "Motorcycle Chain Kit",
            category: "MOTORCYCLE PARTS",
            price: 3800,
            stock: "In Stock",
            image: "images/products/bike-chain.jpg",
            description: "A motorcycle chain kit designed to transfer power from the engine to the rear wheel."
        },

        "ngk-spark-plug": {
            name: "NGK Spark Plug",
            category: "MOTORCYCLE PARTS",
            price: 950,
            stock: "In Stock",
            image: "images/products/bike-spark-plug.jpg",
            description: "A spark plug designed to ignite the air-fuel mixture inside the engine combustion chamber."
        },

        "brake-shoe-set": {
            name: "Brake Shoe Set",
            category: "THREE-WHEELER PARTS",
            price: 1750,
            stock: "In Stock",
            image: "images/products/tuk-tuk-brake-shoe.jpg",
            description: "A replacement brake shoe set designed for braking systems used in compatible three-wheelers."
        },

        "air-filter": {
            name: "Air Filter",
            category: "THREE-WHEELER PARTS",
            price: 1200,
            stock: "In Stock",
            image: "images/products/tuk-tuk-air-filter.jpg",
            description: "An air filter designed to help prevent dust and other particles from entering the engine."
        }

    };


    /* =====================================
       CONNECT SHOP PRODUCTS
    ===================================== */

    const shopProductGrid = document.getElementById(
        "shop-product-grid"
    );

    if (shopProductGrid) {

        const shopCards = shopProductGrid.querySelectorAll(
            ".product-card"
        );

        shopCards.forEach(function (card) {

            const productName = card.querySelector(
                ".product-name"
            ).textContent.trim();

            const productId = Object.keys(productData).find(
                function (id) {
                    return productData[id].name === productName;
                }
            );

            const viewDetailsButton = card.querySelector(
                ".product-btn"
            );

            if (productId && viewDetailsButton) {

                viewDetailsButton.href =
                    "product.html?product=" + productId;

            }

        });

    }


    /* =====================================
       LOAD PRODUCT DETAILS
    ===================================== */

    const productNameElement = document.getElementById(
        "product-name"
    );

    // Run only on the Product Details page
    if (!productNameElement) return;


    // Read product ID from the URL
    const urlParams = new URLSearchParams(
        window.location.search
    );

    const productId = urlParams.get("product");

    const product = productData[productId];


    // Handle invalid product IDs
    if (!product) {

        productNameElement.textContent = "Product Not Found";

        document.getElementById("product-description")
            .textContent = "Sorry, this product could not be found.";

        document.getElementById("product-price")
            .textContent = "";

        document.getElementById("product-stock")
            .textContent = "";

        document.getElementById("product-category")
            .textContent = "";

        document.getElementById("main-product-image")
            .style.display = "none";

        document.getElementById("breadcrumb-product")
            .textContent = "Not Found";

        return;

    }


    // Display product information
    document.getElementById("main-product-image").src =
        product.image;

    document.getElementById("main-product-image").alt =
        product.name;

    document.getElementById("product-category")
        .textContent = product.category;

    productNameElement.textContent = product.name;

    document.getElementById("product-price")
        .textContent = "Rs. " + product.price.toLocaleString();

    document.getElementById("product-stock")
        .textContent = product.stock;

    document.getElementById("product-description")
        .textContent = product.description;

    document.getElementById("breadcrumb-product")
        .textContent = product.name;

    document.title = product.name + " | MotoHub LK";


    /* =====================================
       CONTINUE SHOPPING
    ===================================== */

    const backToShopButton = document.getElementById(
        "back-to-shop-btn"
    );

    if (backToShopButton) {

        backToShopButton.addEventListener("click", function () {

            window.location.href = "shop.html";

        });

    }


    
    /* =====================================
       ADD TO CART FUNCTIONALITY
    ===================================== */

    const addToCartButton = document.getElementById(
        "add-to-cart-btn"
    );

    const quantityInput = document.getElementById(
        "product-quantity"
    );

    if (addToCartButton && quantityInput) {

        addToCartButton.addEventListener("click", function () {

            const quantity = Number(quantityInput.value);

            // Validate quantity
            if (!Number.isInteger(quantity) || quantity < 1) {

                alert("Please enter a valid quantity.");

                return;

            }

            // Get existing cart from localStorage
            let cart = JSON.parse(
                localStorage.getItem("motohubCart")
            ) || [];

            // Check whether product already exists
            const existingProduct = cart.find(
                function (item) {
                    return item.id === productId;
                }
            );

            if (existingProduct) {

                // Increase existing quantity
                existingProduct.quantity += quantity;

            } else {

                // Add new product
                cart.push({

                    id: productId,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: quantity

                });

            }

            // Save updated cart
            localStorage.setItem(
                "motohubCart",
                JSON.stringify(cart)
            );

            alert(
                quantity + " x " + product.name +
                " added to your cart!"
            );

        });

    }


});


/* =====================================
   11. SHOPPING CART FUNCTIONALITY
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Run only on the Cart page
    const cartItemsContainer = document.getElementById("cart-items");

    if (!cartItemsContainer) return;


    // Get cart elements
    const emptyCartMessage = document.getElementById("empty-cart");
    const cartItemCount = document.getElementById("cart-item-count");
    const cartSubtotal = document.getElementById("cart-subtotal");
    const cartTotal = document.getElementById("cart-total");
    const checkoutButton = document.getElementById("checkout-btn");


    // Retrieve cart data from localStorage
    function getCart() {

        try {

            const savedCart = JSON.parse(
                localStorage.getItem("motohubCart")
            );

            return Array.isArray(savedCart) ? savedCart : [];

        } catch (error) {

            return [];

        }

    }


    // Save cart data
    function saveCart(cart) {

        localStorage.setItem(
            "motohubCart",
            JSON.stringify(cart)
        );

    }


    // Format prices
    function formatPrice(price) {

        return "Rs. " + Number(price).toLocaleString("en-US");

    }


    // Display cart products
    function displayCart() {

        const cart = getCart();

        cartItemsContainer.innerHTML = "";

        let subtotal = 0;
        let totalQuantity = 0;


        // Check whether cart is empty
        if (cart.length === 0) {

            emptyCartMessage.style.display = "block";

            cartItemCount.textContent = "0 Items";

            cartSubtotal.textContent = formatPrice(0);

            cartTotal.textContent = formatPrice(0);

            checkoutButton.disabled = true;

            return;

        }


        emptyCartMessage.style.display = "none";

        checkoutButton.disabled = false;


        // Display each product
        cart.forEach(function (product) {

            const quantity = Number(product.quantity);
            const price = Number(product.price);

            const itemTotal = price * quantity;

            subtotal += itemTotal;

            totalQuantity += quantity;


            // Create product row
            const cartProduct = document.createElement("div");

            cartProduct.classList.add("cart-product");


            // Product image
            const productImage = document.createElement("img");

            productImage.src = product.image;

            productImage.alt = product.name;

            productImage.classList.add("cart-product-image");


            // Product information
            const productInfo = document.createElement("div");

            productInfo.classList.add("cart-product-info");


            const productName = document.createElement("h3");

            productName.textContent = product.name;


            const productPrice = document.createElement("p");

            productPrice.textContent = formatPrice(price);

            productPrice.classList.add("cart-product-price");


            // Quantity controls
            const quantityControls = document.createElement("div");

            quantityControls.classList.add("quantity-controls");


            const decreaseButton = document.createElement("button");

            decreaseButton.textContent = "−";

            decreaseButton.classList.add("quantity-btn");

            decreaseButton.dataset.action = "decrease";

            decreaseButton.dataset.id = product.id;


            const quantityDisplay = document.createElement("span");

            quantityDisplay.textContent = quantity;

            quantityDisplay.classList.add("quantity-value");


            const increaseButton = document.createElement("button");

            increaseButton.textContent = "+";

            increaseButton.classList.add("quantity-btn");

            increaseButton.dataset.action = "increase";

            increaseButton.dataset.id = product.id;


            quantityControls.append(
                decreaseButton,
                quantityDisplay,
                increaseButton
            );


            // Remove button
            const removeButton = document.createElement("button");

            removeButton.textContent = "Remove";

            removeButton.classList.add("remove-cart-item");

            removeButton.dataset.action = "remove";

            removeButton.dataset.id = product.id;


            // Product total
            const itemTotalElement = document.createElement("p");

            itemTotalElement.textContent = formatPrice(itemTotal);

            itemTotalElement.classList.add("cart-product-total");


            // Organize product information
            productInfo.append(
                productName,
                productPrice,
                quantityControls,
                removeButton
            );


            cartProduct.append(
                productImage,
                productInfo,
                itemTotalElement
            );


            cartItemsContainer.appendChild(cartProduct);

        });


        // Update cart summary
        cartItemCount.textContent =
            totalQuantity + (totalQuantity === 1 ? " Item" : " Items");

        cartSubtotal.textContent = formatPrice(subtotal);

        cartTotal.textContent = formatPrice(subtotal);

    }


    /* =====================================
       CART BUTTON ACTIONS
    ===================================== */

    cartItemsContainer.addEventListener("click", function (event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;


        const action = button.dataset.action;

        const productId = button.dataset.id;

        let cart = getCart();


        // Find selected product
        const product = cart.find(function (item) {

            return item.id === productId;

        });


        if (!product) return;


        // Increase quantity
        if (action === "increase") {

            product.quantity++;

        }


        // Decrease quantity
        else if (action === "decrease") {

            product.quantity--;

            // Remove product if quantity reaches zero
            if (product.quantity <= 0) {

                cart = cart.filter(function (item) {

                    return item.id !== productId;

                });

            }

        }


        // Remove product completely
        else if (action === "remove") {

            cart = cart.filter(function (item) {

                return item.id !== productId;

            });

        }


        // Save and refresh cart
        saveCart(cart);

        displayCart();

    });


    /* =====================================
       CHECKOUT BUTTON
    ===================================== */

    checkoutButton.addEventListener("click", function () {

        const cart = getCart();

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;

        }

        alert("Checkout functionality is coming soon!");

    });


    // Display cart when page loads
    displayCart();

});

/* =====================================
   12. CART COUNT IN NAVBAR
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const cartCount = document.getElementById("cartCount");

    if (!cartCount) return;

    function updateCartCount() {

        let total = 0;

        try {
            const cart = JSON.parse(localStorage.getItem("motohubCart"));

            if (Array.isArray(cart)) {
                total = cart.reduce(function (sum, item) {
                    return sum + (Number(item.quantity) || 0);
                }, 0);
            }
        } catch (error) {
            total = 0;
        }

        cartCount.textContent = total;
        cartCount.classList.toggle("is-empty", total === 0);
    }

    updateCartCount();

    // Refresh after any click (add to cart, +, -, remove)
    document.addEventListener("click", function () {
        setTimeout(updateCartCount, 0);
    });

    // Refresh if the cart changes in another tab
    window.addEventListener("storage", updateCartCount);

});


/* =====================================
   13. REQUEST A PART PAGE FORM (DEMO)
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("partRequestForm");
    const feedback = document.getElementById("part-request-feedback");

    if (!form || !feedback) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const name = document.getElementById("request-name").value.trim();
        const part = document.getElementById("request-part-name").value.trim();

        feedback.textContent =
            "Thanks, " + name + "! Your request for \"" + part +
            "\" has been recorded. This is a demo, so nothing has been sent yet.";

        feedback.classList.add("show");

        form.reset();

        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });

    });

});




