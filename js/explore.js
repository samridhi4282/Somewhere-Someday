// =========================================================
// Somewhere Someday — Explore Page Script (Milestone 3)
// Handles:
//   1. Mobile navigation menu toggle & Escape close
//   2. Dynamic destination card rendering from DESTINATIONS array
//   3. Category pill active-state toggle (filtering connects in Milestone 4)
//   4. Temporary notices for search, heart button, and Wishlist link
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
const pageNotice = document.querySelector("#pageNotice");

// Trusted static SVG markup for the heart icon (contains zero user data)
const HEART_ICON_SVG =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" ' +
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

// Build one destination card safely using DOM methods (no innerHTML for data text)
function createDestinationCard(destination) {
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
  heartButton.setAttribute("aria-label", "Save " + destination.name + " to wishlist");
  heartButton.setAttribute("aria-pressed", "false");
  heartButton.innerHTML = HEART_ICON_SVG;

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

// Render an array of destination objects into #destinationsGrid
function renderDestinations(destinationsList) {
  if (!destinationsGrid) return;

  const fragment = document.createDocumentFragment();

  destinationsList.forEach(function (destination) {
    const cardElement = createDestinationCard(destination);
    fragment.appendChild(cardElement);
  });

  // Replace previous content cleanly in one DOM update
  destinationsGrid.replaceChildren(fragment);

  if (resultsLabel) {
    const count = destinationsList.length;
    const noun = count === 1 ? "destination" : "destinations";
    resultsLabel.textContent = "Showing " + count + " " + noun;
  }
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

// 2. Category pill visual selection (filtering connects in Milestone 4)
categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    categoryButtons.forEach(function (otherButton) {
      otherButton.classList.remove("is-active");
      otherButton.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    const selectedCategory = button.dataset.category || "All";
    showPageNotice(
      'Selected "' +
        selectedCategory +
        '". Live category filtering will connect in Milestone 4.'
    );
  });
});

// 3. Temporary heart-button handler (event delegation; saving connects in Milestone 5)
if (destinationsGrid) {
  destinationsGrid.addEventListener("click", function (event) {
    const heartButton = event.target.closest(".heart-button");
    if (!heartButton) return;

    const destinationName = heartButton.dataset.name || "this destination";
    showPageNotice(
      "Wishlist saving for " +
        destinationName +
        " (with LocalStorage persistence) connects in Milestone 5."
    );
  });
}

// 4. Temporary search submit feedback (live filtering connects in Milestone 4)
if (searchForm && searchInput) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const query = searchInput.value.trim();

    if (query === "") {
      showPageNotice(
        "Type a destination name (like Goa, Kyoto, or Ladakh). Live search connects in Milestone 4."
      );
      searchInput.focus();
      return;
    }

    showPageNotice(
      'You searched for "' +
        query +
        '". Live search filtering connects in Milestone 4.'
    );
  });
}

// 5. Temporary Wishlist link handler until wishlist.html exists in Milestone 6
if (wishlistNavLink) {
  wishlistNavLink.addEventListener("click", function (event) {
    event.preventDefault();
    closeMenu();
    showPageNotice(
      "The Wishlist page (wishlist.html) will be built in Milestone 6, after we add LocalStorage persistence."
    );
  });
}

// --- Initial Render ---
if (typeof DESTINATIONS !== "undefined" && Array.isArray(DESTINATIONS)) {
  renderDestinations(DESTINATIONS);
} else {
  console.error("DESTINATIONS data failed to load. Check js/destinations.js script tag.");
  if (resultsLabel) {
    resultsLabel.textContent = "Unable to load destinations";
  }
}
