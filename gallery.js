
/* =========================================
   GARGI GHOSH — BEYOND THE LAB
   Gallery Interactions
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const memoryCards = document.querySelectorAll(".memory-card");


    /* =====================================
       1. CLOSE ALL OPEN CARDS
    ===================================== */

    function closeAllCards(exceptCard = null) {

        memoryCards.forEach(card => {

            if (card !== exceptCard) {

                card.classList.remove("is-flipped");

                card.setAttribute("aria-expanded", "false");

            }

        });

    }


    /* =====================================
       2. CARD CLICK / TAP INTERACTION
    ===================================== */

    memoryCards.forEach(card => {

        card.addEventListener("click", event => {

            event.preventDefault();

            const isAlreadyOpen =
                card.classList.contains("is-flipped");

            closeAllCards(card);

            if (isAlreadyOpen) {

                card.classList.remove("is-flipped");

                card.setAttribute("aria-expanded", "false");

            } else {

                card.classList.add("is-flipped");

                card.setAttribute("aria-expanded", "true");

            }

        });


        /* =================================
           3. KEYBOARD INTERACTION
        ================================= */

        card.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                card.classList.remove("is-flipped");

                card.setAttribute("aria-expanded", "false");

                card.blur();

            }

        });

    });


    /* =====================================
       4. CLICK OUTSIDE TO CLOSE
    ===================================== */

    document.addEventListener("click", event => {

        const clickedCard =
            event.target.closest(".memory-card");

        if (!clickedCard) {

            closeAllCards();

        }

    });


    /* =====================================
       5. ESCAPE KEY
    ===================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeAllCards();

        }

    });


    /* =====================================
       6. REDUCED MOTION SUPPORT
    ===================================== */

    const prefersReducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)");

    if (prefersReducedMotion.matches) {

        document.documentElement.classList.add("reduce-motion");

    }

});

/* =========================================
   7. DARK AND LIGHT MODE
========================================= */

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeColor = document.getElementById("theme-color");

function setGalleryTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("portfolio-theme", theme);

    if (theme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        if (themeColor) {
            themeColor.setAttribute("content", "#171a17");
        }

    } else {

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

        if (themeColor) {
            themeColor.setAttribute("content", "#ffffff");
        }

    }
}


/* LOAD SAVED THEME */

const savedTheme = localStorage.getItem("portfolio-theme");

const initialTheme = savedTheme || "light";

setGalleryTheme(initialTheme);


/* THEME BUTTON */

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        setGalleryTheme(newTheme);

    });

}
