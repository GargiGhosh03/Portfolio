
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


    /* =====================================
       7. SORT PHOTOS BY MONTH AND YEAR
    ===================================== */

    const sortSelect = document.getElementById("sort-photos");
    const photoGrid = document.querySelector(".photo-grid");

    if (sortSelect && photoGrid) {

        const originalEntries = Array.from(
            photoGrid.querySelectorAll(".photo-entry")
        );

        function getPhotoDate(entry) {

            const date = entry.dataset.date;

            // Expected format: YYYY-MM
            if (!date || !/^\d{4}-(0[1-9]|1[0-2])$/.test(date)) {
                return null;
            }

            const [year, month] = date.split("-").map(Number);

            return year * 12 + month;

        }


        function sortPhotos(direction) {

            const sortedEntries = [...originalEntries].sort((a, b) => {

                const dateA = getPhotoDate(a);
                const dateB = getPhotoDate(b);

                // Entries without dates remain at the bottom.
                if (dateA === null && dateB === null) return 0;
                if (dateA === null) return 1;
                if (dateB === null) return -1;

                return direction === "oldest"
                    ? dateA - dateB
                    : dateB - dateA;

            });


            sortedEntries.forEach(entry => {

                const card = entry.querySelector(".memory-card");

                if (card) {
                    card.classList.remove("is-flipped");
                    card.setAttribute("aria-expanded", "false");
                }

                photoGrid.appendChild(entry);

            });

        }


        // Newest first by default.
        sortSelect.value = "newest";
        sortPhotos("newest");


        // Change sorting when the user selects an option.
        sortSelect.addEventListener("change", () => {

            sortPhotos(sortSelect.value);

        });

    }


    /* =====================================
       8. DARK AND LIGHT MODE
    ===================================== */

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const themeColor = document.getElementById("theme-color");


    function setGalleryTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        localStorage.setItem("portfolio-theme", theme);

        if (themeIcon) {

            themeIcon.textContent =
                theme === "dark" ? "☀" : "☾";

        }

        if (themeToggle) {

            themeToggle.setAttribute(
                "aria-label",
                theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            );

        }

        if (themeColor) {

            themeColor.setAttribute(
                "content",
                theme === "dark" ? "#171a17" : "#ffffff"
            );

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

});

