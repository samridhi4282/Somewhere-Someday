// =========================================================
// Somewhere Someday — Explore Page Script (Milestone 6)
// Handles:
//   1. Mobile navigation menu toggle & Escape close
//   2. Live case-insensitive search + category filtering (combined)
//   3. Empty state with Reset Filters button
//   4. Wishlist heart toggle + live navbar badge via LocalStorage
//   5. Cross-tab sync when wishlist changes in another tab
// =========================================================

const menuToggle = document.querySelector("#menuToggle");
const menuOpenIcon = document.querySelector("#menuOpenIcon");
const menuCloseIcon = document.querySelector("#menuCloseIcon");
const mainNav = document.querySelector("#mainNav");
const categoryButtons = document.querySelectorAll(".category-pill");
const resultsLabel = document.querySelector("#resultsLabel");
const destinationsGrid = document.querySelector("#destinationsGrid");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const wishlistCount = document.querySelector("#wishlistCount");
const wishlistSrText = document.querySelector("#wishlistSrText");
const pageNotice = document.querySelector("#pageNotice");

// Trusted static SVG markup for empty state (contains zero user data)
const SEARCH_EMPTY_SVG =
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" ' +
  'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
  'stroke-linejoin="round" aria-hidden="true">' +
  '<circle cx="11" cy="11" r="8"></circle>' +
  '<line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>';

// --- Filter State (Single Source of Truth) ---
let activeCategory = "All";
let searchQuery = "";

// --- Helper Functions ---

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

function setActiveCategoryButton(categoryName) {
  categoryButtons.forEach(function (button) {
    const isMatch = (button.dataset.category || "All") === categoryName;
    button.classList.toggle("is-active", isMatch);
    button.setAttribute("aria-pressed", String(isMatch));
  });
}

// Return destinations matching BOTH activeCategory and searchQuery
function getFilteredDestinations() {
  if (typeof DESTINATIONS === "undefined" || !Array.isArray(DESTINATIONS)) {
    return [];
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return DESTINATIONS.filter(function (destination) {
    const matchesCategory =
      activeCategory === "All" || destination.category === activeCategory;

    const matchesSearch =
      normalizedQuery === "" ||
      destination.name.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });
}

// Build a calm, helpful empty state when zero destinations match
function createEmptyState() {
  const wrapper = document.createElement("div");
  wrapper.className = "empty-state";

  const icon = document.createElement("div");
  icon.className = "empty-state-icon";
  icon.innerHTML = SEARCH_EMPTY_SVG;

  const heading = document.createElement("h3");
  heading.className = "empty-state-title";
  heading.textContent = "No destinations found";

  const message = document.createElement("p");
  message.className = "empty-state-text";

  const trimmedQuery = searchQuery.trim();
  if (trimmedQuery !== "" && activeCategory !== "All") {
    message.textContent =
      'No ' +
      activeCategory +
      ' destinations match "' +
      trimmedQuery +
      '". Try another name or reset your filters.';
  } else if (trimmedQuery !== "") {
    message.textContent =
      'We could not find any destination named "' +
      trimmedQuery +
      '". Try searching for Goa, Kyoto, or Ladakh.';
  } else {
    message.textContent =
      'No destinations are available in the "' +
      activeCategory +
      '" category right now.';
  }

  const resetButton = document.createElement("button");
  resetButton.type = "button";
  resetButton.className = "empty-state-button";
  resetButton.textContent = "Reset filters";
  resetButton.addEventListener("click", resetFilters);

  wrapper.appendChild(icon);
  wrapper.appendChild(heading);
  wrapper.appendChild(message);
  wrapper.appendChild(resetButton);

  return wrapper;
}

// Update #resultsLabel with readable singular/plural & category context
function updateResultsLabel(count) {
  if (!resultsLabel) return;
  const noun = count === 1 ? "destination" : "destinations";

  if (activeCategory === "All") {
    resultsLabel.textContent = "Showing " + count + " " + noun;
  } else {
    resultsLabel.textContent =
      "Showing " + count + " " + activeCategory + " " + noun;
  }
}

// Render an array of destination objects (or empty state) into #destinationsGrid
function renderDestinations(destinationsList) {
  if (!destinationsGrid) return;

  if (destinationsList.length === 0) {
    destinationsGrid.replaceChildren(createEmptyState());
    updateResultsLabel(0);
    return;
  }

  // Read LocalStorage once per render instead of once per card
  const savedIds =
    typeof getWishlistIds === "function" ? getWishlistIds() : [];
  const fragment = document.createDocumentFragment();

  destinationsList.forEach(function (destination) {
    const cardElement = createDestinationCard(destination, savedIds);
    fragment.appendChild(cardElement);
  });

  // Replace previous content cleanly in one DOM update
  destinationsGrid.replaceChildren(fragment);
  updateResultsLabel(destinationsList.length);
}

// Single coordinator: recompute filtered list and re-render UI
function applyFiltersAndRender() {
  const filteredDestinations = getFilteredDestinations();
  renderDestinations(filteredDestinations);
}

// Reset search and category back to defaults
function resetFilters() {
  activeCategory = "All";
  searchQuery = "";

  if (searchInput) {
    searchInput.value = "";
    searchInput.focus();
  }

  setActiveCategoryButton("All");
  clearPageNotice();
  applyFiltersAndRender();
}

// --- Event Listeners ---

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

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

// 2. Category filter pills (combined with live search)
categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    activeCategory = button.dataset.category || "All";
    setActiveCategoryButton(activeCategory);
    clearPageNotice();
    applyFiltersAndRender();
  });
});

// 3. Live dynamic search (fires on every keystroke, paste, or native clear "x")
if (searchInput) {
  searchInput.addEventListener("input", function () {
    searchQuery = searchInput.value;
    clearPageNotice();
    applyFiltersAndRender();
  });
}

// Handle Enter / Search button click cleanly without reloading the page
if (searchForm && searchInput) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    searchQuery = searchInput.value;
    clearPageNotice();
    applyFiltersAndRender();
  });
}

// 4. Wishlist heart-button toggle (event delegation + LocalStorage persistence)
if (destinationsGrid) {
  destinationsGrid.addEventListener("click", function (event) {
    const heartButton = event.target.closest(".heart-button");
    if (!heartButton) return;

    const destinationId = heartButton.dataset.id;
    const destinationName = heartButton.dataset.name || "destination";
    if (!destinationId || typeof toggleWishlistId !== "function") return;

    const result = toggleWishlistId(destinationId);
    if (!result.ok) {
      showPageNotice(
        "Could not update your wishlist — your browser may be blocking LocalStorage."
      );
      return;
    }

    clearPageNotice();
    applyHeartButtonState(heartButton, destinationName, result.isSaved);
    heartButton.classList.remove("is-popping");
    if (result.isSaved) {
      heartButton.classList.add("is-popping");
    }
    updateWishlistBadge(wishlistCount, wishlistSrText);
  });
}

// 5. Keep Explore synced if the user removes a destination in another tab
window.addEventListener("storage", function (event) {
  if (
    typeof WISHLIST_STORAGE_KEY !== "undefined" &&
    (event.key === WISHLIST_STORAGE_KEY || event.key === null)
  ) {
    if (typeof updateWishlistBadge === "function") {
      updateWishlistBadge(wishlistCount, wishlistSrText);
    }
    applyFiltersAndRender();
  }
});

// --- Initial Render ---
if (typeof updateWishlistBadge === "function") {
  updateWishlistBadge(wishlistCount, wishlistSrText);
} else {
  console.error("Wishlist storage helpers failed to load. Check js/wishlist-storage.js script tag.");
}

if (
  typeof DESTINATIONS !== "undefined" &&
  Array.isArray(DESTINATIONS) &&
  typeof createDestinationCard === "function"
) {
  applyFiltersAndRender();
} else {
  console.error("Explore dependencies failed to load. Check script tags in explore.html.");
  if (resultsLabel) {
    resultsLabel.textContent = "Unable to load destinations";
  }
}
