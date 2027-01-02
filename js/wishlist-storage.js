// =========================================================
// Somewhere Someday — Shared Wishlist Storage Helpers
// Saves ONLY destination ID slugs (e.g. ["palolem-goa", "kyoto-japan"])
// in LocalStorage so both Explore and Wishlist pages stay in sync.
// Handles missing, corrupted, duplicate, or invalid stored data safely.
// =========================================================

const WISHLIST_STORAGE_KEY = "somewhereSomedayWishlist";

// Remove duplicates and optionally keep only IDs present in DESTINATIONS
function sanitizeWishlistIds(rawIds) {
  if (!Array.isArray(rawIds)) {
    return [];
  }

  const hasDestinationsData =
    typeof DESTINATIONS !== "undefined" && Array.isArray(DESTINATIONS);

  const validDestinationIds = hasDestinationsData
    ? DESTINATIONS.map(function (destination) {
        return destination.id;
      })
    : null;

  const uniqueIds = [];

  rawIds.forEach(function (item) {
    if (typeof item !== "string" || item.trim() === "") {
      return;
    }

    const isKnownDestination =
      validDestinationIds === null || validDestinationIds.includes(item);

    if (isKnownDestination && !uniqueIds.includes(item)) {
      uniqueIds.push(item);
    }
  });

  return uniqueIds;
}

// Safely read and parse saved wishlist IDs from LocalStorage
function getWishlistIds() {
  try {
    const storedValue = localStorage.getItem(WISHLIST_STORAGE_KEY);

    // First visit: nothing saved yet
    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue);
    return sanitizeWishlistIds(parsedValue);
  } catch (error) {
    console.warn("Could not read wishlist from LocalStorage:", error);
    return [];
  }
}

// Safely save sanitized wishlist IDs as JSON text in LocalStorage.
// Returns true if saved successfully, false if storage write failed.
function saveWishlistIds(ids) {
  const cleanIds = sanitizeWishlistIds(ids);

  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(cleanIds));
    return true;
  } catch (error) {
    console.warn("Could not save wishlist to LocalStorage:", error);
    return false;
  }
}

// Check if a specific destination ID is currently saved
function isInWishlist(destinationId) {
  return getWishlistIds().includes(destinationId);
}

// Add destination ID if missing, remove it if already saved (no duplicates)
function toggleWishlistId(destinationId) {
  const currentIds = getWishlistIds();
  const alreadySaved = currentIds.includes(destinationId);

  let updatedIds;
  let isSaved;

  if (alreadySaved) {
    updatedIds = currentIds.filter(function (id) {
      return id !== destinationId;
    });
    isSaved = false;
  } else {
    updatedIds = currentIds.slice();
    updatedIds.push(destinationId);
    isSaved = true;
  }

  const didSave = saveWishlistIds(updatedIds);

  if (!didSave) {
    return {
      ok: false,
      ids: currentIds,
      isSaved: alreadySaved,
    };
  }

  return {
    ok: true,
    ids: updatedIds,
    isSaved: isSaved,
  };
}

// Update the navbar wishlist count badge and screen-reader wording
function updateWishlistBadge(badgeElement, srTextElement) {
  const count = getWishlistIds().length;

  if (badgeElement) {
    badgeElement.textContent = String(count);
  }

  if (srTextElement) {
    const noun = count === 1 ? "saved destination" : "saved destinations";
    srTextElement.textContent = noun;
  }
}
