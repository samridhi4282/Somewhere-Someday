// =========================================================
// Somewhere Someday — Wishlist Page Script (Milestone 6)
// Handles:
//   1. Mobile navigation menu toggle & Escape close
//   2. Loading ONLY saved destinations from LocalStorage
//   3. Removing destinations and updating counts immediately
//   4. Calm empty state with link back to Explore
// =========================================================

const menuToggle = document.querySelector("#menuToggle");
const menuOpenIcon = document.querySelector("#menuOpenIcon");
const menuCloseIcon = document.querySelector("#menuCloseIcon");
const mainNav = document.querySelector("#mainNav");
const wishlistCount = document.querySelector("#wishlistCount");
const wishlistSrText = document.querySelector("#wishlistSrText");
const savedCountLabel = document.querySelector("#savedCountLabel");
const wishlistGrid = document.querySelector("#wishlistGrid");
const pageNotice = document.querySelector("#pageNotice");

// Trusted static SVG markup for empty state (zero user data)
const EMPTY_HEART_SVG =
  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" ' +
  'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
  'stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06' +
  'a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06' +
  'a5.5 5.5 0 0 0 0-7.78z"></path></svg>';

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

// Match saved ID slugs back to full destination objects in saved order
function getSavedDestinations(savedIds) {
  if (typeof DESTINATIONS === "undefined" || !Array.isArray(DESTINATIONS)) {
    return [];
  }

  const matchedDestinations = [];

  savedIds.forEach(function (savedId) {
    const match = DESTINATIONS.find(function (destination) {
      return destination.id === savedId;
    });

    if (match) {
      matchedDestinations.push(match);
    }
  });

  return matchedDestinations;
}

// Build calm empty state when zero destinations are saved
function createWishlistEmptyState() {
  const wrapper = document.createElement("div");
  wrapper.className = "empty-state";

  const icon = document.createElement("div");
  icon.className = "empty-state-icon";
  icon.innerHTML = EMPTY_HEART_SVG;

  const heading = document.createElement("h3");
  heading.className = "empty-state-title";
  heading.textContent = "No saved destinations yet";

  const message = document.createElement("p");
  message.className = "empty-state-text";
  message.textContent =
    "Tap the heart icon on any place you love on the Explore page, and it will wait for you right here.";

  const exploreLink = document.createElement("a");
  exploreLink.href = "explore.html";
  exploreLink.className = "empty-state-button";
  exploreLink.textContent = "Explore destinations";

  wrapper.appendChild(icon);
  wrapper.appendChild(heading);
  wrapper.appendChild(message);
  wrapper.appendChild(exploreLink);

  return wrapper;
}

function updateSavedCounts(count) {
  updateWishlistBadge(wishlistCount, wishlistSrText);

  if (savedCountLabel) {
    const noun = count === 1 ? "saved destination" : "saved destinations";
    savedCountLabel.textContent = count + " " + noun;
  }
}

function renderWishlist() {
  if (!wishlistGrid) return;

  const savedIds = getWishlistIds();
  const savedDestinations = getSavedDestinations(savedIds);

  updateSavedCounts(savedDestinations.length);

  if (savedDestinations.length === 0) {
    wishlistGrid.replaceChildren(createWishlistEmptyState());
    return;
  }

  const fragment = document.createDocumentFragment();

  savedDestinations.forEach(function (destination) {
    const cardElement = createDestinationCard(destination, savedIds);
    fragment.appendChild(cardElement);
  });

  wishlistGrid.replaceChildren(fragment);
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

// 2. Remove a destination when clicking its heart button (event delegation)
if (wishlistGrid) {
  wishlistGrid.addEventListener("click", function (event) {
    const heartButton = event.target.closest(".heart-button");
    if (!heartButton) return;

    const destinationId = heartButton.dataset.id;
    if (!destinationId) return;

    const result = toggleWishlistId(destinationId);
    if (!result.ok) {
      showPageNotice(
        "Could not update your wishlist — your browser may be blocking LocalStorage."
      );
      return;
    }

    clearPageNotice();
    renderWishlist();
  });
}

// 3. Keep Wishlist synced if the user edits saved items in another tab
window.addEventListener("storage", function (event) {
  if (event.key === WISHLIST_STORAGE_KEY || event.key === null) {
    renderWishlist();
  }
});

// --- Initial Render ---
const hasDependencies =
  typeof DESTINATIONS !== "undefined" &&
  Array.isArray(DESTINATIONS) &&
  typeof getWishlistIds === "function" &&
  typeof toggleWishlistId === "function" &&
  typeof updateWishlistBadge === "function" &&
  typeof createDestinationCard === "function";

if (hasDependencies) {
  renderWishlist();
} else {
  console.error("Wishlist page dependencies failed to load. Check script tags.");
  if (savedCountLabel) {
    savedCountLabel.textContent = "Unable to load wishlist";
  }
}
