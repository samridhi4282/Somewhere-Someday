// =========================================================
// Somewhere Someday — Shared Destination Card Helpers
// Reused by both explore.html and wishlist.html so the card
// design and heart-button state stay identical everywhere.
// =========================================================

// Trusted static SVG markup for the heart icon (contains zero user data)
const HEART_ICON_SVG =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" ' +
  'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
  'stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06' +
  'a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06' +
  'a5.5 5.5 0 0 0 0-7.78z"></path></svg>';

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
