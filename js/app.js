// ============================================
// 1. Auto-Update Footer Year
// ============================================
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ============================================
// 2. Mobile Navigation Menu Toggle
// ============================================
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("open");
    });
}

// ============================================
// 3. Dark Mode Toggle (Saved in localStorage)
// ============================================
const themeToggle = document.getElementById("theme-toggle");

// Apply saved theme immediately on page load
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggle) {
        themeToggle.textContent = "Light Mode";
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}

// ============================================
// 4. Gallery Page: Fetch JSON, Search & Filter
// ============================================
const galleryGrid = document.getElementById("gallery-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

if (galleryGrid && searchInput && categoryFilter) {
    let allItems = [];

    function renderItems(items) {
        if (items.length === 0) {
            galleryGrid.innerHTML = "<p>No archive items match your search.</p>";
            return;
        }

        galleryGrid.innerHTML = items
            .map(
                (item) => `
                <article class="card">
                    ${item.image ? `<img src="${item.image}" alt="${item.title}" class="card-img">` : ""}
                    <span class="badge">${item.category}</span>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </article>
            `
            )
            .join("");
    }

    function applyFilters() {
        const query = searchInput.value.trim().toLowerCase();
        const selectedCategory = categoryFilter.value;

        const filtered = allItems.filter((item) => {
            const matchesCategory =
                selectedCategory === "all" || item.category === selectedCategory;
            const matchesSearch =
                item.title.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query);

            return matchesCategory && matchesSearch;
        });

        renderItems(filtered);
    }

    fetch("data/items.json")
        .then((response) => {
            if (!response.ok) {
                throw new Error("Could not load archive data.");
            }
            return response.json();
        })
        .then((data) => {
            allItems = data;
            renderItems(allItems);
        })
        .catch((error) => {
            galleryGrid.innerHTML = `<p>Error loading archive items: ${error.message}</p>`;
        });

    searchInput.addEventListener("input", applyFilters);
    categoryFilter.addEventListener("change", applyFilters);
}

// ============================================
// 5. Contact Page: Custom Form Validation
// ============================================
const contributeForm = document.getElementById("contribute-form");
const formFeedback = document.getElementById("form-feedback");

if (contributeForm && formFeedback) {
    contributeForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("contributor-name").value.trim();
        const email = document.getElementById("contributor-email").value.trim();
        const title = document.getElementById("item-title").value.trim();
        const category = document.getElementById("item-category").value;
        const description = document.getElementById("item-description").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !title || !category || !description) {
            formFeedback.textContent = "Please fill in all fields before submitting.";
            formFeedback.className = "error";
            return;
        }

        if (!emailPattern.test(email)) {
            formFeedback.textContent = "Please enter a valid email address.";
            formFeedback.className = "error";
            return;
        }

        if (description.length < 10) {
            formFeedback.textContent = "Please write a short description (at least 10 characters).";
            formFeedback.className = "error";
            return;
        }

        formFeedback.textContent = `Thank you, ${name}! Your submission "${title}" has been recorded for the 2026 Time Capsule.`;
        formFeedback.className = "success";
        contributeForm.reset();
    });
}