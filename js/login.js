// =========================================================
// Somewhere Someday — Login Page Script (Demo Only)
// Handles:
//   1. Show / hide password toggle
//   2. Basic client-side form validation
//   3. Friendly demo status message (no real auth, no password stored)
//   4. Temporary guest-link notice until explore.html is built
// =========================================================

// This script is loaded at the bottom of <body>, so all HTML elements
// already exist when document.querySelector() runs below.

const loginForm = document.querySelector("#loginForm");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const emailError = document.querySelector("#emailError");
const passwordError = document.querySelector("#passwordError");
const togglePasswordButton = document.querySelector("#togglePassword");
const eyeOpenIcon = document.querySelector("#eyeOpenIcon");
const eyeClosedIcon = document.querySelector("#eyeClosedIcon");
const formStatus = document.querySelector("#formStatus");
const guestLink = document.querySelector("#guestLink");

const MIN_PASSWORD_LENGTH = 6;

// --- Helper Functions ---

function isValidEmail(emailValue) {
  // Simple pattern: no spaces, one @, domain with dot, at least 2-char TLD, no ".."
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailPattern.test(emailValue) && !emailValue.includes("..");
}

function showFieldError(inputElement, errorElement, message) {
  inputElement.classList.add("is-invalid");
  inputElement.setAttribute("aria-invalid", "true");
  errorElement.textContent = message;
}

function clearFieldError(inputElement, errorElement) {
  inputElement.classList.remove("is-invalid");
  inputElement.removeAttribute("aria-invalid");
  errorElement.textContent = "";
}

function showStatusMessage(message, type) {
  formStatus.textContent = message;
  formStatus.classList.remove("is-success", "is-info");
  formStatus.classList.add("is-visible", type);
}

function clearStatusMessage() {
  formStatus.textContent = "";
  formStatus.classList.remove("is-visible", "is-success", "is-info");
}

function validateForm() {
  let firstInvalidInput = null;

  const trimmedEmail = emailInput.value.trim();
  const passwordValue = passwordInput.value;

  // Validate email
  if (trimmedEmail === "") {
    showFieldError(emailInput, emailError, "Please enter your email address.");
    firstInvalidInput = emailInput;
  } else if (!isValidEmail(trimmedEmail)) {
    showFieldError(
      emailInput,
      emailError,
      "Please enter a valid email address (for example, name@example.com)."
    );
    firstInvalidInput = emailInput;
  } else {
    clearFieldError(emailInput, emailError);
  }

  // Validate password (do NOT trim passwords — spaces can be intentional)
  if (passwordValue === "") {
    showFieldError(passwordInput, passwordError, "Please enter a password.");
    if (!firstInvalidInput) {
      firstInvalidInput = passwordInput;
    }
  } else if (passwordValue.length < MIN_PASSWORD_LENGTH) {
    showFieldError(
      passwordInput,
      passwordError,
      "Password must be at least " + MIN_PASSWORD_LENGTH + " characters long."
    );
    if (!firstInvalidInput) {
      firstInvalidInput = passwordInput;
    }
  } else {
    clearFieldError(passwordInput, passwordError);
  }

  if (firstInvalidInput) {
    firstInvalidInput.focus();
    return false;
  }

  return true;
}

// --- Guard against missing HTML elements ---

const hasRequiredElements =
  loginForm &&
  emailInput &&
  passwordInput &&
  emailError &&
  passwordError &&
  togglePasswordButton &&
  eyeOpenIcon &&
  eyeClosedIcon &&
  formStatus &&
  guestLink;

if (!hasRequiredElements) {
  console.error("Login page setup failed: one or more required HTML IDs are missing.");
} else {
  // --- Event Listeners ---

  // 1. Toggle password visibility
  togglePasswordButton.addEventListener("click", function () {
    const isCurrentlyHidden = passwordInput.type === "password";

    if (isCurrentlyHidden) {
      passwordInput.type = "text";
      togglePasswordButton.setAttribute("aria-label", "Hide password");
      togglePasswordButton.setAttribute("aria-pressed", "true");
      eyeOpenIcon.hidden = true;
      eyeClosedIcon.hidden = false;
    } else {
      passwordInput.type = "password";
      togglePasswordButton.setAttribute("aria-label", "Show password");
      togglePasswordButton.setAttribute("aria-pressed", "false");
      eyeOpenIcon.hidden = false;
      eyeClosedIcon.hidden = true;
    }
  });

  // 2. Clear field errors as the user corrects their input
  emailInput.addEventListener("input", function () {
    clearFieldError(emailInput, emailError);
    clearStatusMessage();
  });

  passwordInput.addEventListener("input", function () {
    clearFieldError(passwordInput, passwordError);
    clearStatusMessage();
  });

  // 3. Handle form submission (demo only — no real authentication)
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop the browser from reloading the page

    const isValid = validateForm();

    if (!isValid) {
      clearStatusMessage();
      return;
    }

    // IMPORTANT: We never store the password anywhere (not even LocalStorage).
    const userEmail = emailInput.value.trim();
    showStatusMessage(
      "Demo validation passed for " +
        userEmail +
        ". No real login happened and no password was stored. Once we build the Explore page in the next milestone, this will take you there.",
      "is-success"
    );
  });

  // 4. Temporary guest-link handler until explore.html exists in Milestone 2
  guestLink.addEventListener("click", function (event) {
    event.preventDefault();
    showStatusMessage(
      "Guest mode selected! We haven't built explore.html yet — once you approve the Login Page, that will be our very next milestone.",
      "is-info"
    );
  });
}
