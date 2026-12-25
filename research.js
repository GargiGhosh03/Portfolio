
/* =========================================
   GARGI GHOSH — RESEARCH ARCHIVE
   Page Interactions
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. THEME ELEMENTS
    ===================================== */

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const themeColor = document.getElementById("theme-color");


    /* =====================================
       2. SET THEME
    ===================================== */

    function setResearchTheme(theme) {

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
                theme === "dark" ? "#171a17" : "#f8f7f3"
            );

        }

    }


    /* =====================================
       3. LOAD SAVED THEME
    ===================================== */

    const savedTheme = localStorage.getItem("portfolio-theme");

    const initialTheme = savedTheme || "light";

    setResearchTheme(initialTheme);


    /* =====================================
       4. THEME TOGGLE BUTTON
    ===================================== */

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            setResearchTheme(newTheme);

        });

    }


    /* =====================================
       5. SMOOTH SECTION NAVIGATION
    ===================================== */

    const navigationLinks = document.querySelectorAll(
        '.research-nav-links a[href^="#"]'
    );

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            const targetId = link.getAttribute("href");

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

});
