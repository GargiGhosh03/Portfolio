
// ======================================
// LIGHT AND DARK MODE
// ======================================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");

        if (themeColor) {
            themeColor.setAttribute("content", "#171a17");
        }
    } else {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");

        if (themeColor) {
            themeColor.setAttribute("content", "#ffffff");
        }
    }

    localStorage.setItem("portfolio-theme", theme);
}

// Load saved theme or use device preference
const savedTheme = localStorage.getItem("portfolio-theme");

const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

setTheme(savedTheme || preferredTheme);

// Toggle theme when clicked
themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    setTheme(currentTheme === "dark" ? "light" : "dark");
});


// ======================================
// ROBOT SURPRISE INTERACTION
// ======================================

const robotWidget = document.getElementById("robot-widget");
const surpriseOverlay = document.getElementById("surprise-overlay");
const surpriseClose = document.getElementById("surprise-close");
const surpriseReturn = document.getElementById("surprise-return");

function openSurprise() {
    surpriseOverlay.classList.add("active");
    surpriseOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("surprise-open");

    surpriseClose.focus();
}

function closeSurprise() {
    surpriseOverlay.classList.remove("active");
    surpriseOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("surprise-open");

    robotWidget.focus();
}

robotWidget.addEventListener("click", openSurprise);

surpriseClose.addEventListener("click", closeSurprise);

surpriseReturn.addEventListener("click", closeSurprise);

// Close surprise using Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" &&
        surpriseOverlay.classList.contains("active")) {
        closeSurprise();
    }
});
