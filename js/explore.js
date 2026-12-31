// =========================================================
// Somewhere Someday — Explore Page Script (Milestone 2)
// Handles ONLY Milestone 2 layout interactions:
//   1. Mobile navigation menu toggle
//   2. Category pill active-state toggle
//   3. Temporary notice for search submit (live search is Milestone 4)
//   4. Temporary notice for Wishlist link (wishlist.html is Milestone 6)
// =========================================================

const menuToggle = document.querySelector("#menuToggle");
const menuOpenIcon = document.querySelector("#menuOpenIcon");
const menuCloseIcon = document.querySelector("#menuCloseIcon");
const mainNav = document.querySelector("#mainNav");
const categoryButtons = document.querySelectorAll(".category-pill");
const resultsLabel = document.querySelector("#resultsLabel");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const wishlistNavLink = document.querySelector("#wishlistNavLink");
const pageNotice = document.querySelector("#pageNotice");

function showPageNotice(message) {
  if (!pageNotice) return;
  pageNotice.textContent = message;
  pageNotice.classList.add("is-visible");
}

function clearPageNotice() {
  if (!pageNotice) return;
  pageNotice.textContent = "";
  pageNotice.classList.remove("is-visible");
}

function closeMenu() {
  if (!menuToggle || !mainNav || !menuOpenIcon || !menuCloseIcon) return;
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menuOpenIcon.hidden = false;
  menuCloseIcon.hidden = true;
}

// 1. Mobile navigation toggle
if (menuToggle && mainNav && menuOpenIcon && menuCloseIcon) {
  menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("is-open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    menuOpenIcon.hidden = isOpen;
    menuCloseIcon.hidden = !isOpen;
  });

  // Close menu with Escape key and return focus to the hamburger button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

// 2. Category pill visual selection (filtering connects in Milestone 4)
categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    categoryButtons.forEach(function (otherButton) {
      otherButton.classList.remove("is-active");
      otherButton.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    if (resultsLabel) {
      const selectedCategory = button.dataset.category || "All";
      resultsLabel.textContent = "Category: " + selectedCategory;
    }

    clearPageNotice();
  });
});

// 3. Temporary search submit feedback (live filtering connects in Milestone 4)
if (searchForm && searchInput) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const query = searchInput.value.trim();

    if (query === "") {
      showPageNotice(
        "Type a destination name (like Goa, Kyoto, or Ladakh). Live search filtering connects in Milestone 4."
      );
      searchInput.focus();
      return;
    }

    showPageNotice(
      'You searched for "' +
        query +
        '". Destination data comes in Milestone 3 and live filtering connects in Milestone 4.'
    );
  });
}

// 4. Temporary Wishlist link handler until wishlist.html exists in Milestone 6
if (wishlistNavLink) {
  wishlistNavLink.addEventListener("click", function (event) {
    event.preventDefault();
    closeMenu();
    showPageNotice(
      "The Wishlist page (wishlist.html) will be built in Milestone 6, after we add destination cards and LocalStorage."
    );
  });
}
