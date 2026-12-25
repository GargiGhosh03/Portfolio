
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
