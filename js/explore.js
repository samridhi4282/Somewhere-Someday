// =========================================================
// Somewhere Someday — Explore Page Script (Milestone 5)
// Handles:
//   1. Mobile navigation menu toggle & Escape close
//   2. Dynamic destination card rendering from DESTINATIONS array
//   3. Live case-insensitive search + category filtering (combined)
//   4. Empty state with Reset Filters button
//   5. Wishlist heart toggle + live navbar badge via LocalStorage
//   6. Temporary notice for Wishlist page link (Milestone 6)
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
const wishlistNavLink = document.querySelector("#wishlistNavLink");
const wishlistCount = document.querySelector("#wishlistCount");
const wishlistSrText = document.querySelector("#wishlistSrText");
const pageNotice = document.querySelector("#pageNotice");

// Trusted static SVG markup (contains zero user data)
const HEART_ICON_SVG =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" ' +
  'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
  'stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06' +
  'a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06' +
  'a5.5 5.5 0 0 0 0-7.78z"></path></svg>';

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

// Keep a heart button's visual & accessible state in sync with saved status
function applyHeartButtonState(heartButton, destinationName, isSaved) {
  heartButton.classList.toggle("is-saved", isSaved);
  heartButton.setAttribute("aria-pressed", String(isSaved));
  heartButton.setAttribute(
    "aria-label",
    isSaved
      ? "Remove " + destinationName + " from wishlist"
      : "Save " + destinationName + " to wishlist"
  );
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

// Build one destination card safely using DOM methods (no innerHTML for data text)
function createDestinationCard(destination, savedIds) {
  const card = document.createElement("article");
  card.className = "destination-card";

  // Media wrapper: image + category badge + heart button
  const media = document.createElement("div");
  media.className = "card-media";

  const image = document.createElement("img");
  image.className = "card-image";
  image.src = destination.image;
  image.alt = destination.alt;
  image.loading = "lazy";

  const categoryBadge = document.createElement("span");
  categoryBadge.className = "card-category";
  categoryBadge.textContent = destination.category;

  const heartButton = document.createElement("button");
  heartButton.type = "button";
  heartButton.className = "heart-button";
  heartButton.dataset.id = destination.id;
  heartButton.dataset.name = destination.name;
  heartButton.innerHTML = HEART_ICON_SVG;

  const isSaved = Array.isArray(savedIds) && savedIds.includes(destination.id);
  applyHeartButtonState(heartButton, destination.name, isSaved);

  media.appendChild(image);
  media.appendChild(categoryBadge);
  media.appendChild(heartButton);

  // Text body: title, country, short description
  const body = document.createElement("div");
  body.className = "card-body";

  const header = document.createElement("div");
  header.className = "card-header";

  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = destination.name;

  const country = document.createElement("p");
  country.className = "card-country";
  country.textContent = destination.country;

  header.appendChild(title);
  header.appendChild(country);

  const description = document.createElement("p");
  description.className = "card-description";
  description.textContent = destination.description;

  body.appendChild(header);
  body.appendChild(description);

  card.appendChild(media);
  card.appendChild(body);

  return card;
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

// 5. Temporary Wishlist link handler until wishlist.html exists in Milestone 6
if (wishlistNavLink) {
  wishlistNavLink.addEventListener("click", function (event) {
    event.preventDefault();
    closeMenu();
    showPageNotice(
      "The Wishlist page (wishlist.html) will be built in Milestone 6 — your saved heart IDs are already persisted in LocalStorage!"
    );
  });
}

// --- Initial Render ---
if (typeof updateWishlistBadge === "function") {
  updateWishlistBadge(wishlistCount, wishlistSrText);
} else {
  console.error("Wishlist storage helpers failed to load. Check js/wishlist-storage.js script tag.");
}

if (typeof DESTINATIONS !== "undefined" && Array.isArray(DESTINATIONS)) {
  applyFiltersAndRender();
} else {
  console.error("DESTINATIONS data failed to load. Check js/destinations.js script tag.");
  if (resultsLabel) {
    resultsLabel.textContent = "Unable to load destinations";
  }
}
